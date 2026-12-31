#!/usr/bin/env python
"""Save the Google Scholar citation counts to _data/citations.yml.

Reads the public profile page directly. If Google refuses the request (it often does for
cloud servers), the counts are read through shields.io instead, keeping the saved titles.
Exits with an error, and leaves the file alone, if neither source works.
"""

import html
import json
import re
import sys
import urllib.parse
import urllib.request
from datetime import date, datetime

import yaml

OUTPUT_FILE = "_data/citations.yml"
REFRESH_DAYS = 7  # rewrite the date at least this often, which also keeps the schedule active
ROWS = 14


def get(url: str) -> str:
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        charset = response.headers.get_content_charset() or "utf-8"
        return response.read().decode(charset, errors="replace")


def from_profile(url: str) -> dict:
    papers = {}
    for row in re.findall(r'<tr class="gsc_a_tr">.*?</tr>', get(url), re.S):
        pub_id = re.search(r"citation_for_view=([\w-]+:[\w-]+)", row)
        title = re.search(r'class="gsc_a_at">(.*?)</a>', row, re.S)
        cited = re.search(r"gsc_a_ac[^>]*>(\d*)<", row)
        year = re.search(r"gsc_a_h[^>]*>(\d{4})<", row)
        if not (pub_id and title and cited):
            continue
        papers[pub_id[1]] = {
            "title": html.unescape(re.sub(r"<[^>]+>", "", title[1])).strip(),
            "year": year[1] if year else "",
            "citations": int(cited[1] or 0),
        }
    return papers


def from_shields(url: str, user: str, known: dict) -> dict:
    row = r"citation_for_view=[^:]+:([\w-]{12}).*?gsc_a_ac[^>]*>(\d*)<"
    pattern = ""
    for _ in range(ROWS - 1):
        pattern = f"(?:.*?{row}{pattern})?"
    query = urllib.parse.urlencode(
        {
            "url": url,
            "search": f"(?s){row}{pattern}",
            "replace": ",".join(f"${2 * i + 1}:${2 * i + 2}" for i in range(ROWS)),
            "label": "scholar",
        }
    )
    reply = json.loads(get(f"https://img.shields.io/badge/dynamic/regex.json?{query}"))
    papers = {}
    for pub_id, cited in re.findall(r"([\w-]{12}):(\d*)", reply["message"]):
        key = f"{user}:{pub_id}"
        papers[key] = {**known.get(key, {"title": "", "year": ""}), "citations": int(cited or 0)}
    return papers


def main() -> None:
    with open("_data/socials.yml", encoding="utf-8") as f:
        user = yaml.safe_load(f)["scholar_userid"]
    try:
        with open(OUTPUT_FILE, encoding="utf-8") as f:
            saved = yaml.safe_load(f) or {}
    except FileNotFoundError:
        saved = {}
    known = saved.get("papers", {})

    url = f"https://scholar.google.com/citations?user={user}&hl=en&pagesize=100"
    papers = {}
    for name, read in (
        ("Google Scholar", lambda: from_profile(url)),
        ("shields.io", lambda: from_shields(url, user, known)),
    ):
        try:
            papers = read()
        except Exception as error:
            print(f"{name}: {error}")
        if sum(paper["citations"] for paper in papers.values()):
            print(f"Read {len(papers)} papers from {name}.")
            break
        papers = {}
    if not papers:
        sys.exit("No citation counts could be read. The saved file was not changed.")

    try:
        age = (date.today() - datetime.strptime(saved["metadata"]["last_updated"], "%Y-%m-%d").date()).days
    except (KeyError, ValueError):
        age = REFRESH_DAYS
    if papers == known and age < REFRESH_DAYS:
        print("No changes.")
        return

    data = {"metadata": {"last_updated": date.today().isoformat()}, "papers": papers}
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        yaml.dump(data, f, width=1000, sort_keys=True, allow_unicode=True)
    print(f"Saved. Total citations: {sum(paper['citations'] for paper in papers.values())}")


if __name__ == "__main__":
    main()
