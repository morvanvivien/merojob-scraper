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
