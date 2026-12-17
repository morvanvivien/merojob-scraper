# How to Scrape Merojob: Nepal Job Vacancies (रोजगारी, रिक्त पद) with Employer, City, Salary in Rupees, Level, Categories, Skills and Full Text (Merojob API)

> **Run it now, no code: [merojob-jobs-scraper on the Apify Store](https://apify.com/bibian/merojob-jobs-scraper)** &nbsp;|&nbsp; $0.002 per job posting ($2.00 per 1,000) &nbsp;|&nbsp; no login, no browser, no proxy to set up

Merojob scraper: Nepal job vacancies (Kathmandu, Pokhara and the rest of the country) from merojob.com with employer, NPR salary, level, category, skills and the full text, रोजगारी, रिक्त पद, as JSON, CSV or Excel, with no login. [Merojob](https://merojob.com/) is one of Nepal's main job boards: according to the Actor's documentation it listed 350 live postings on 13 December 2026, many of them in Nepali. The site shows its postings as pages of a search, not as a file you can download. This guide shows how to export them as a clean dataset instead of writing a scraper: one row per posting with the employer (or the alias the site shows when it hides the name), the city, the salary range in rupees when the employer shows one, the level, the categories, the skills, the experience and education asked, the publication and closing dates, the link to the posting and its full text. It filters by keyword in English or Nepali, place, category, industry, level, contract, work mode, experience, salary and publication date, or reads any search address copied from the site. It uses a free-to-try Apify Actor, from the console or from code, with nothing to configure.

Searches this page answers: Merojob scraper, Merojob API, merojob.com scraper, Nepal jobs dataset, Nepali job vacancies data, रोजगारी, रिक्त पद, how to scrape Merojob, jobs in Kathmandu data, salaries in Nepal in rupees, IT jobs in Nepal, remote jobs in Nepal, monitor new Nepali jobs daily.

## What you get from the Merojob scraper

- **Filter like on the site, or paste a search.** Type keywords in English or Nepali (`accountant`, `sales manager`, `शिक्षक`) and a place (`Kathmandu`, `Lalitpur`, `Pokhara`, `Chitwan`, `Biratnagar`, `Remote`), pick categories (the 23 main ones of the site) or employer industries, a job level, an employment type, a work mode, a number of years of experience and salary bounds, or paste the address of any search, place, category, industry, level or skill page of merojob.com. Several keywords or places in one run are merged without duplicates. With nothing typed in, the run reads all the live postings of the site.
- **A salary in rupees where the employer shows one.** `salaryMin` and `salaryMax` are a range in `NPR` per `month` (or `year`), with `salaryOperator` set to `equals` for an exact amount and `above` for "from". Employers who choose "Not Disclosed" on Merojob never get a salary in the results, and the Actor never guesses a number from the text.
- **Employers who hide their name.** The site then shows an alias (`A Manpower Company`, `An e-commerce Company`); the Actor shows the same alias, sets `confidentialCompany` and drops the employer's page and website.
- **The full text at no extra cost.** The site's list answers 100 postings per request with their text, so **Include full text** (on by default) costs no extra request; off, the dataset is lighter.
- **A daily watch that charges only for what is new.** Tick `onlyNew`, set `publishedWithin` and schedule the Actor: each run delivers, and bills, only the postings no earlier run of that search delivered.
- **No contact data.** Phone numbers, e-mail addresses, messaging links and the contact people an employer writes in a text are removed, and no recruiter field is ever read. Only job postings are collected: never CVs or candidates.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (the first five postings of a live run on 17 December 2026, 06:42 UTC, the long texts shortened to 300 characters, no personal data) is in [`sample-output.json`](sample-output.json). It comes from the input of `examples/run.js`: sales postings in Kathmandu.

## Output fields

The unified job fields (the same names as the other job scrapers in this series, following schema.org `JobPosting`) come first; the Merojob fields come after them.

| Field | What it is |
|---|---|
| `id`, `sourceId`, `source` | Stable identifier (`merojob.com:<number of the posting>`), the number on the site, and `merojob.com`; the same from one run to the next |
| `url`, `title` | The public page of the posting and its title as the employer published it |
| `companyName`, `companyUrl`, `companyWebsite`, `confidentialCompany` | The employer as the site displays it, its Merojob page and its own website; with `confidentialCompany: true` the name is the alias the site shows and the two links are `null` |
| `locationLabel`, `city`, `country` | The address as the employer typed it (`Naxal, Kathmandu`, or Nepali), the city when the address names one of the places Merojob lists, and `NP`; `region` and `postalCode` stay empty |
| `remote` | `onsite`, `hybrid` or `remote` from the work mode the employer states; `unknown` when none is stated (about 1 posting in 9) |
| `employmentType`, `employmentTypes` | The first contract the employer ticked, as `full_time`, `part_time`, `contract`, `temporary`, `freelance` or `internship` (`unknown` when none), and all the types as the site writes them |
| `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod`, `salaryOperator` | The range the employer shows, mostly `NPR` per `month` (or `year`); `salaryOperator` is `equals` or `above`; all empty when no salary is shown |
| `datePosted`, `validThrough` | The day the employer first published the posting and the closing date, ISO 8601 (UTC) |
| `experienceLevel`, `experienceRequired`, `educationLevel` | The level (`Entry Level`, `Mid Level`, `Senior Level`, `Top Level`), the experience asked (`More than 2 years`) and the education asked |
| `industry`, `categories`, `skills` | The industry of the employer, the categories of the posting and its skills, as the site lists them |
| `vacancies`, `views` | The number of places to fill and the number of views of the posting |
| `listingType`, `publishedIn` | `Top Job`, `Hot Job` or `Newspaper Job`, and the newspaper for the last |
| `applyOnline`, `applyUrl` | Whether the site takes applications, and the employer's own application address when the posting gives one |
| `description` | The text of the posting as plain text, with its sections (`Requirements:`), only with **Include full text** |
| `searchUrl`, `scrapedAt` | The pasted address the posting came from, and the extraction time |

Five real rows from the test run (sales postings in Kathmandu, full text on):

| Title | Employer | Place | Level | Salary | Closes |
|---|---|---|---|---|---|
| Technical Sales Engineer | Nemaxnepal Industries | Kathmandu and Chitwan | Mid Level | not shown | 2026-12-24 |
| Business Development Manager | Softwarica College of IT and E-commerce | Dillibazar, Kathmandu | Senior Level | not shown | 2027-01-01 |
| Sales Executive | VIE TEC | Ganeshmansingh Path-2 Teku,Kathmandu | Entry Level | 20,000-30,000 NPR / month | 2026-12-29 |
| Client Relations Executive | Merojob | Minbhawan-31, Kathmandu | Mid Level | 25,000-28,000 NPR / month | 2026-12-29 |
| Sales Manager - HOD | The Prime Distributors | Chabahil, Kathmandu | Senior Level | not shown | 2026-12-21 |

The first row is open in two places: `city` holds one of them (`Chitwan`), `locationLabel` keeps both. Two of the five rows state a salary, which is about what the Actor's documentation says (about 3 postings in 10).

## Use cases

- **Watch who is hiring in Nepal.** The employer, its Merojob page and website, the city, the categories and the dates of every posting.
- **Benchmark salaries in rupees.** The range on the postings whose employer shows one, with the industry, the categories, the level and the experience asked. Set a salary bound, or **Only postings with a salary**, to read nothing else.
- **Feed a job alert or an aggregator.** A stable `id`, `datePosted`, `validThrough` and the posting page (`url`) on every row, and `onlyNew` so each scheduled run only pays for fresh postings.
- **Map the labour market.** `city`, `industry`, `categories`, `skills`, `experienceLevel`, `employmentType`, `remote` and `views` on every posting.
- **Copy a search from the site.** Search on merojob.com, or open the page of a place, a category or a level, copy the address bar into **Search URLs** and get exactly what the page lists.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | Search pages of Merojob: `https://merojob.com/search?q=engineer&location=kathmandu&job_level=mid_level`, or the page of a place (`https://merojob.com/location/lalitpur`), a category (`https://merojob.com/category/accounting-finance`), an industry, a level, a contract or a skill. The page number is ignored: the Actor reads every page itself. A posting page, an employer page, another site and the pages of candidates are refused with a clear message. |
| `keywords` | A job title or word in English or Nepali: `accountant`, `sales manager`, `शिक्षक`. All the words must appear. Several searches: separate them with a comma, a posting that matches any of them is kept. |
| `location` | A place as Merojob lists it: `Kathmandu`, `Lalitpur`, `Pokhara`, `Chitwan`, `Biratnagar`, `Butwal`, `Remote`... Several: separate them with a comma. A name the site does not know fails with the closest names. Empty means the whole country. |
| `categories`, `industries` | The 23 main categories of the site (`Accounting / Finance`, `IT & Telecommunication`, `Teaching / Education`...), and the employer industries it lists (`Banks`, `Software Companies`, `Hotels / Resorts / Restaurant`...). For a sub-category, open it on the site and paste the page address. |
| `jobLevels`, `employmentTypes`, `workModes` | `entry_level`, `mid_level`, `senior_level`, `top_level`; `full_time`, `part_time`, `contract`, `temporary`, `freelance`, `internship`, `traineeship`, `volunteer`; `on_site`, `hybrid`, `remote` (about one posting in nine states no work mode and is left out when you choose one). |
| `experienceYears`, `experienceComparison` | At least (`more_than`) or fewer than (`less_than`) this many years of experience. |
| `minSalary`, `maxSalary`, `onlyWithSalary` | Rupees per month (yearly salaries are divided by 12). A posting whose employer shows no salary is left out as soon as you set a bound; `onlyWithSalary` keeps only the postings that show one. |
| `publishedWithin` | `any`, `1` (today and yesterday), `3`, `7`, `14` or `30` days, counted from the day a posting was first published (Nepal time). Applies to pasted addresses too. |
| `maxItems` | The run stops once this many postings are saved (default 50, at most 2,000). Postings come in the site's order: paid "Top" and "Hot" postings first, each group newest first. |
| `onlyNew` | For scheduled runs: skip postings an earlier run of this same search already delivered. The memory is a key-value store in your own Apify account. |
| `includeDescriptions` | On by default: add the text of each posting. It costs no extra request. Off, a lighter dataset. |

The fields make a search of their own when you fill them in next to a pasted address; they do not narrow it (the salary bounds and `publishedWithin` do, whatever the search).

Ready-to-copy inputs. All three were run on the Apify cloud on 17 December 2026 (06:41 to 06:44 UTC, with `maxItems` at 10, 1 GB of memory); the first is the input of `examples/run.js` and `examples/run.py`.

Sales postings in Kathmandu, with the full text. The Node test returned 10 postings in 18 seconds and the Python test, started 65 seconds later, the same 10 in 18 seconds, each at $0.0225 at the free-plan price (one start event and 10 postings). Eight of the 10 were in Kathmandu (`city`), one in Chitwan and one in Butwal (open in several places); all `full_time` and `onsite`, 5 `Mid Level`, 3 `Senior Level` and 2 `Entry Level`, published between 15 and 17 December and closing between 21 December and 15 January. One employer was hidden (`confidentialCompany`), four stated a salary (all in rupees per month, one of them "from"), and every row had its text, its skills and its categories. The Actor peaked at 72 MB of memory.

```json
{
  "keywords": "sales",
  "location": "Kathmandu",
  "maxItems": 100
}
```

A daily alert for postings that show a salary, published in the last 3 days, charged only for what is new. The test returned 10 postings in 22 seconds ($0.0225). All 10 showed a salary: nine in rupees (eight per month, one of 3,000,000 to 3,500,000 per year) and one in US dollars (a remote PHP developer job, 2,800 to 3,500 a month), so the currency is not always `NPR`. Published on 16 or 17 December, closing between 24 December and 13 January; no hidden employer.

```json
{
  "onlyWithSalary": true,
  "publishedWithin": "3",
  "onlyNew": true
}
```

A wider export from two pages pasted from the site (the accounting and finance category, and the postings of Lalitpur), without the texts. The test returned 10 postings in 33 seconds ($0.0225), five from each address (the second address gave `city: Lalitpur` on all five). Two stated a salary, one employer was hidden, all were `full_time` and `onsite`, published between 8 and 17 December.

```json
{
  "searchUrls": [
    "https://merojob.com/category/accounting-finance",
    "https://merojob.com/location/lalitpur"
  ],
  "includeDescriptions": false,
  "maxItems": 200
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/merojob-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with the search page of the whole site (`https://merojob.com/search`) and 50 postings.
2. Add keywords, a place, categories, a level, a work mode or a salary bound, or paste a Merojob address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily watch, open **Schedules**, create a daily schedule for the Actor, and tick **Only new results** with **Published within** set in the input.

### 2. Apify API with JavaScript

Nothing to install: Node 18 or later has `fetch`.

```bash
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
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
```

The same file is [`examples/run.js`](examples/run.js). If you prefer a client library, the official `apify-client` package does the start and the wait in one call.

### 3. Apify API with Python

```bash
pip install requests
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
"""Minimal example: run the merojob-jobs-scraper Actor on the Apify API and print five job postings.

Usage: APIFY_TOKEN=... python run.py   (pip install requests)
"""
import os
import sys

import requests

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

API = "https://api.apify.com/v2"
ACTOR = "bibian~merojob-jobs-scraper"  # the API writes owner~name
HEADERS = {"Authorization": f"Bearer {token}"}

# Some postings are written in Nepali (Devanagari) that the Windows console code page may not print: write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

# Sales postings in Kathmandu, with the full text of each posting (it costs no extra request). Ten postings keep this test short and cheap: raise maxItems for a real export.
run_input = {
    "keywords": "sales",
    "location": "Kathmandu",
    "maxItems": 10,
}


def api(path, **kwargs):
    response = requests.request(headers=HEADERS, url=f"{API}{path}", timeout=90, **kwargs)
    response.raise_for_status()
    return response.json()


def pay(job):
    """The salary range in Nepali rupees when the employer shows one (about 3 postings in 10); "above" means "from X". The Actor never guesses a number."""
    low, high = job.get("salaryMin"), job.get("salaryMax")
    if low is None and high is None:
        return "salary not shown"
    amount = f"up to {high}" if low is None else (f"from {low}" if job.get("salaryOperator") == "above" else (f"{low}" if high is None or high == low else f"{low}-{high}"))
    return f"{amount} {job.get('salaryCurrency') or ''}/{job.get('salaryPeriod') or 'period not stated'}".strip()


# 1024 MB is plenty: the Actor opens no browser. Each GB of run memory is one start event.
run = api(f"/acts/{ACTOR}/runs?memory=1024", method="POST", json=run_input)["data"]
print(f"Run {run['id']} started")

# The API holds each of these requests for up to 60 seconds while the run is going.
while run["status"] not in ("SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"):
    run = api(f"/actor-runs/{run['id']}?waitForFinish=60", method="GET")["data"]
if run["status"] != "SUCCEEDED":
    sys.exit(f"Run {run['id']} ended with status {run['status']}")

jobs = api(f"/datasets/{run['defaultDatasetId']}/items?clean=true&limit=5", method="GET")
print(f"{len(jobs)} postings")
for job in jobs:
    # When the employer asked the site to hide its name (confidentialCompany), companyName is the alias the site shows ("A Manpower Company").
    employer = f"{job.get('companyName')} (name hidden by the site)" if job.get("confidentialCompany") else (job.get("companyName") or "employer not stated")
    print(f"{job['title']} | {employer} | {job.get('locationLabel') or 'place not stated'} | {job.get('experienceLevel') or 'level not stated'} | {job.get('employmentType')} | {pay(job)} | closes {(job.get('validThrough') or '')[:10] or 'date not stated'}")
```

The same file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because some postings are written in Nepali (Devanagari), which the default code page may not print.

Both files ran for real on 17 December 2026. After those runs the `pay()` helper was extended to also print an "up to X" salary (no such row was seen in the tests); the final files were replayed offline on the dataset of the real run and print the same lines.

## Pricing

Pay per result: **$0.002 per job posting** ($2.00 per 1,000 postings), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; the higher paid Apify plans get lower ones (the price list the API returned goes down to $0.0016 per posting, $1.60 per 1,000, and $0.002 per GB; the Store page shows the one for your plan). Platform usage is part of that price. A run that saves 100 postings costs about $0.20 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, and the test runs peaked at 73 MB, because the Actor opens no browser. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (17 December 2026); the [Store page](https://apify.com/bibian/merojob-jobs-scraper) is the reference.

## Limits and honest notes

- **A small site.** The Actor's documentation counts 350 live postings on 13 December 2026: the whole site is 4 requests of 100 postings, about 30 seconds with the texts. A large `maxItems` cannot return more than the site holds.
- **Most postings show no salary.** About 3 in 10 do, according to the Actor's documentation (4 of the 10 postings of the first test input, 10 of 10 with the salary filter on). Most Nepali employers write "negotiable" or show nothing, and the Actor leaves the fields empty.
- **The salary is not always in rupees, nor monthly.** The test rows included one yearly range and one pay in US dollars; read `salaryCurrency` and `salaryPeriod`, and `salaryOperator` (`above` means "from").
- **The order is not by date.** The site lists paid "Top" postings first, then "Hot" ones, then the newspaper ads, each group newest first (all 30 test rows were `Top Job`). For the latest postings use `publishedWithin`. `datePosted` is the day an employer first published the posting.
- **`city` is one place.** It is set when the address names one of the 33 places Merojob lists; an address that names several (`Kathmandu and Chitwan`) gives one of them, and addresses such as "Project Site" or a village in another district leave it empty: use `locationLabel`.
- **Hidden employers.** About 1 posting in 7 comes from an employer, often a recruitment agency, that asked Merojob to hide its name (1 of 10 in the first test input, none in the second, 1 in the third).
- **The list moves while a run reads.** Employers publish during a long run: a posting can show up twice (it is saved once) and one published after the run passed its page is missed until the next run.
- **Contacts.** A sentence holding a phone number, an e-mail address, a WhatsApp, Viber or Telegram link, or a name after "Contact person", "Regards" or "सम्पर्क व्यक्ति" is removed on a best-effort basis; a name with no contact word around it cannot be told from any other proper noun. Newspaper ads from schools and municipalities keep the bank account the ad gives for the application fee: it is the institution's, not a person's. The five rows of the sample were checked by hand and by pattern, and hold none.
- **How the site is read.** The Actor uses the same public JSON that merojob.com loads for its own pages, at most one request per second, starting with a plain request and climbing to the Apify proxies by itself if the site ever refuses it. A description longer than 30,000 characters is cut there.
- **Do not train AI models on it.** The Actor's documentation notes that Merojob's `robots.txt` asks that its content is not used to train AI models (`ai-train=no`): do not use this data for that. Check the site's terms and the laws that apply to your use of the data.
- This is an unofficial tool, not affiliated with Merojob.

## FAQ

**Do I need an account, cookies or a proxy?**
No. The Actor reads publicly visible postings through the site's own public API, with no login.

**Is the whole site in one run?**
Yes: about 350 postings on 13 December 2026, in about 30 seconds with the texts, according to the Actor's documentation. The default run reads 50.

**Can I scrape a single search I made on the site?**
Yes: paste the address of the search, place, category, industry, level, contract or skill page into `searchUrls`. The Actor reads every page itself.

**Is there a salary?**
On about 3 postings in 10, as a range. The salary fields stay empty when the employer shows none; the Actor never guesses a number from the text.

**What is a `confidentialCompany`?**
An employer that asked the site to hide its name: `companyName` is then the alias the site shows (`A Manpower Company`), and the employer's page and website are dropped.

**Why is `city` empty on some rows?**
The address names no place from the list of 33 that Merojob knows, for example `All Over Nepal` or a village. `locationLabel` keeps the text.

**How do I get only new postings every day?**
Set `publishedWithin` to a short window, tick `onlyNew` and schedule the Actor daily. Each run delivers, and charges, only what no earlier run of the same search already delivered.

**Can I contact the employer through the data?**
No recruiter name, e-mail address or phone number is collected. Open the posting `url`, or `applyUrl` when it is filled, to apply.

**Does it return candidates or CVs?**
Never. Only the public job postings are read.

**Which formats can I export?**
JSON, CSV, Excel, XML, HTML table or RSS, from the dataset page or through the API, or integrations such as Google Sheets, webhooks and Zapier.

## Related Actors

- [TopJobs Scraper: Sri Lanka Jobs, No Login](https://apify.com/bibian/topjobs-lk-jobs-scraper): job vacancies in Sri Lanka from topjobs.lk, the classic Sri Lankan job board, with employer, town, functional area, opening and closing dates, internships, part-time, overseas, NGO and government lists.
- [BDJobs Scraper: Bangladesh Jobs, No Login](https://apify.com/bibian/bdjobs-jobs-scraper): job vacancies and circulars from bdjobs.com, Bangladesh's largest job board, with employer, district, salary in taka, contract type, work from home, category and full text.
- [Rozee.pk Scraper: Pakistan Jobs, No Login](https://apify.com/bibian/rozee-jobs-scraper): jobs in Pakistan from Rozee, the country's job board, with employer, city, salary in PKR, skills, experience and full text.

## Feedback

Need another site, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.
