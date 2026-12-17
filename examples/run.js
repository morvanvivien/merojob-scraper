// Minimal example: run the merojob-jobs-scraper Actor on the Apify API and print five job postings.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, no dependency: it uses the built-in fetch)
const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const API = 'https://api.apify.com/v2';
const ACTOR = 'bibian~merojob-jobs-scraper'; // the API writes owner~name
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// Sales postings in Kathmandu, with the full text of each posting (it costs no extra request). Ten postings keep this test short and cheap: raise maxItems for a real export.
const input = {
    keywords: 'sales',
    location: 'Kathmandu',
    maxItems: 10,
};

async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, { headers, ...options });
    if (!response.ok) {
        throw new Error(`Apify API answered ${response.status} for ${path}: ${(await response.text()).slice(0, 200)}`);
    }
    return response.json();
}

// The salary range in Nepali rupees when the employer shows one (about 3 postings in 10); "above" means "from X". The Actor never guesses a number.
function pay(job) {
    const { salaryMin: low, salaryMax: high } = job;
    if (low == null && high == null) {
        return 'salary not shown';
    }
    const amount = low == null ? `up to ${high}` : job.salaryOperator === 'above' ? `from ${low}` : high == null || high === low ? `${low}` : `${low}-${high}`;
    return `${amount} ${job.salaryCurrency ?? ''}/${job.salaryPeriod ?? 'period not stated'}`.trim();
}

async function main() {
    // 1024 MB is plenty: the Actor opens no browser. Each GB of run memory is one start event.
    let { data: run } = await api(`/acts/${ACTOR}/runs?memory=1024`, { method: 'POST', body: JSON.stringify(input) });
    console.log(`Run ${run.id} started`);

    // The API holds each of these requests for up to 60 seconds while the run is going.
    const finished = ['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'];
    while (!finished.includes(run.status)) {
        ({ data: run } = await api(`/actor-runs/${run.id}?waitForFinish=60`));
    }
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status ${run.status}`);
    }

    const jobs = await api(`/datasets/${run.defaultDatasetId}/items?clean=true&limit=5`);
    console.log(`${jobs.length} postings`);
    for (const job of jobs) {
        // When the employer asked the site to hide its name (confidentialCompany), companyName is the alias the site shows ("A Manpower Company").
        const employer = job.confidentialCompany ? `${job.companyName} (name hidden by the site)` : job.companyName ?? 'employer not stated';
        console.log(`${job.title} | ${employer} | ${job.locationLabel ?? 'place not stated'} | ${job.experienceLevel ?? 'level not stated'} | ${job.employmentType} | ${pay(job)} | closes ${job.validThrough?.slice(0, 10) ?? 'date not stated'}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
