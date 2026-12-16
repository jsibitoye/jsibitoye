"""Render the GitHub profile as one validated change, with no third-party dependencies."""
import argparse
import json
import re
from pathlib import Path

from counters import render
from source import collect, validate

ROOT = Path(__file__).resolve().parents[2]
CARDS = ("merges", "reviews", "citations")
HOME = "README.md"
MERGES, REVIEWS, WORK = ("profile/" + f + ".md" for f in ("contributions", "reviews", "work"))
FILES = (HOME, MERGES, REVIEWS, WORK) + tuple(
    f"profile/{name}{variant}.svg" for name in CARDS for variant in ("", "-compact")
)
PR = r"https://github\.com/([\w.-]+/[\w.-]+)/pull/([1-9]\d*)"
ROW = re.compile(r"^- \[#[^]]+\]\((" + PR + r")#pullrequestreview-\d+\)", re.M)


def require(test, message):
    if not test:
        raise ValueError(message)


def change(text, pattern, new):
    result, n = re.subn(pattern, lambda _: str(new), text)
    require(n == 1, f"Expected one match for {pattern}, got {n}")
    return result


def section(text, heading, end):
    require(text.count(heading) == 1, f"Missing or repeated section {heading}")
    body = text.split(heading, 1)[1]
    require(end in body, f"Missing section boundary {end}")
    return body.split(end, 1)[0]


def items(text):
    urls = re.findall(r"^- (?:\*\*)?\[[^]]+\]\((https://[^)]+)\)", text, re.M)
    require(urls and len(urls) == len(set(urls)), "Missing or duplicate source links")
    return len(urls)


def projects(ids):
    return len({s.split("#")[0].lower() for s in ids})


def listed(text):
    return {f"{repo}#{n}".lower() for repo, n in re.findall(PR + r"(?=[)#])", text)}


def index(text, key, ids, documented, heading):
    """A link-only fallback for new work. Never interpolate issue titles, bodies or usernames."""
    body = []
    for short in sorted(ids.keys() - documented):
        url = ids[short]
        repo, number = re.fullmatch(PR, url).groups()
        body.append(f"- [{repo} #{number}]({url})")
    start, end = f"<!-- {key} -->", f"<!-- /{key} -->"
    content = "\n\n" + heading + "\n\n" + "\n".join(body) + "\n" if body else ""
    return change(text, "(?s)" + start + ".*?" + end, start + content + "\n" + end)


def links(rows):
    result = {}
    for row in rows:
        url = row["html_url"]
        repo, n = re.fullmatch(PR, url).groups()
        result[f"{repo}#{n}".lower()] = url
    require(len(result) == len(rows), "Duplicate canonical pull request")
    return result


def produce(files, data, evidence):
    validate(data)
    merged, reviews, ms = (links(data[k]) for k in ("merged", "reviewed", "microsoft"))
    home, contributions, catalog, work = (files[k] for k in (HOME, MERGES, REVIEWS, WORK))
    m, v, repos = len(merged), len(reviews), projects(reviews)
    own = sum(k.startswith("jsibitoye/") for k in merged)
    outside = m - own

    # Do not erase historical work during a search outage, index lag or permissions change.
    before = re.search(r'(\d+) public pull requests merged, (\d+) in external repositories and (\d+) in my own', home)
    require(before and all(a >= int(b) for a, b in zip((m, outside, own), before.groups())),
            "Merged history shrank. Verify repository visibility and indexing.")
    require(v >= int(re.search(r"(\d+) pull requests reviewed across", home)[1]),
            "Review history shrank. Check the search before changing the profile.")
    require(not merged.keys() & ms.keys(), "Conflicting open and merged status")

    rows = [line for line in catalog.splitlines() if ROW.match(line)]
    indexed = {f"{ROW.match(line)[2]}#{ROW.match(line)[3]}".lower() for line in rows}
    require(len(rows) == len(indexed) and indexed <= reviews.keys(),
            "An indexed review is duplicated or missing from the current search")
    verified = sum(bool(re.search(r"\[Author update\]\(https://github\.com/[^)]+\)", line)) for line in rows)
    require(verified == catalog.count("[Author update]("), "Unmatched author attribution")
    catalog = index(catalog, "recent-reviews", reviews, indexed, "## Additional reviews")

    security, shared = (set(k.lower() for k in evidence[name]) for name in ("security", "coauthored"))
    require(security <= merged.keys() and not shared & merged.keys(), "Authorship mismatch")
    require(all(not k.startswith("jsibitoye/") for k in security | shared), "Own project in security total")
    require((security | shared) <= listed(section(contributions, "## Security tools", "## CISA")),
            "A security count lacks a public link in the contribution index")
    require(len(security) + len(shared) == len(evidence["security"]) + len(evidence["coauthored"]),
            "Duplicate security record")
    changes, projects_count = len(security | shared), projects(security | shared)
    own_index = listed(section(contributions, "## My repositories", "<!-- recent-merges -->"))
    early = listed(contributions.split("## Early collaborations", 1)[1])
    require(own_index | early <= merged.keys(), "A listed merger is missing from public search")
    contributions = index(contributions, "recent-merges", merged, security | own_index | early,
                          "## Additional merged pull requests")
    ms_examples = listed(section(contributions, "## Microsoft", "<!-- recent-microsoft -->"))
    contributions = index(contributions, "recent-microsoft", ms, ms_examples,
                          "### Additional open submissions")
    credits = section(contributions, "## CISA", "## Microsoft")
    targets = re.findall(r"\[CSAF #\d+\]\(https://github\.com/cisagov/CSAF/pull/(\d+)\)", credits)
    cisa = len(set(targets))
    require(cisa and cisa == len(re.findall(r"^- ", credits, re.M)), "Check credited CSAF links")
    papers = items(section(work, "## Papers", "## Public service"))
    credentials = items(section(work, "### Certifications", "[Experience]"))
    icann = section(work, "### Internet governance", "### Editorial work")
    comments = len(re.findall(r"^\*\*[^*]+\*\*", icann, re.M)) + items(icann)
    citations = evidence["researchgate_citations"]
    require(type(citations) is int and citations > 0 and evidence["researchgate_profile"] in work,
            "Missing ResearchGate source")

    home = change(home, r"\d+ public pull requests merged, \d+ in external repositories and \d+ in my own",
                  f"{m} public pull requests merged, {outside} in external repositories and {own} in my own")
    home = change(home, r"\d+ pull requests reviewed across \d+ repositories",
                  f"{v} pull requests reviewed across {repos} repositories")
    home = change(home, r"\d+ merged changes across \d+ security projects",
                  f"{changes} merged changes across {projects_count} security projects")
    home = change(home, r"\d+(?= reviews that prompted changes)", verified)
    home = change(home, r"(?:two|\d+)(?= CSAF fixes)", cisa)
    home = change(home, r"\d+(?= papers and preprints)", papers)
    home = change(home, r"\d+(?= ICANN consultations)", comments)
    home = change(home, r"\d+(?= certifications</a>)", credentials)
    home = change(home, r"\d+(?=\+ citations on ResearchGate)", citations)

    review_phrase = f"{v} pull requests across {repos} public repositories"
    ms_phrase = (f"{len(ms)} open PR{'s' if len(ms) != 1 else ''} across {projects(ms)} Microsoft "
                 f"project{'s' if projects(ms) != 1 else ''}" if ms else "no open Microsoft PRs")
    ms_pattern = r"(?:\d+ open PRs? across \d+ Microsoft projects?|no open Microsoft PRs)"
    home = change(home, ms_pattern, ms_phrase)
    contributions = change(contributions, ms_pattern, ms_phrase)
    contributions = change(contributions, r"\d+(?= merged public pull requests)", m)
    contributions = change(contributions, r"\d+ were merged by external projects and \d+ in my own repositories",
                           f"{outside} were merged by external projects and {own} in my own repositories")
    contributions = change(contributions, r"\d+ changes merged across \d+ projects",
                           f"{changes} changes merged across {projects_count} projects")
    contributions = change(contributions, r"I authored \d+ of these changes and co-authored \d+",
                           f"I authored {len(security)} of these changes and co-authored {len(shared)}")
    contributions = change(contributions, r"(?:two|\d+)(?= fixes they merged)", cisa)
    contributions = change(contributions, r"\d+ pull requests across \d+ public repositories", review_phrase)
    contributions = change(contributions, r"\d+(?= of those PRs)", verified)
    catalog = change(catalog, r"\d+ pull requests across \d+ public repositories", review_phrase)
    catalog = change(catalog, r"\d+(?= of those reviews)", verified)
    work = change(work, r"\d+(?= works below)", papers)
    work = change(work, r"\d+(?= public consultations)", comments)
    work = change(work, r"\d+(?=\+ citations\])", citations)

    result = {HOME: home, MERGES: contributions, REVIEWS: catalog, WORK: work}
    for name, value in zip(CARDS, (m, v, citations)):
        for suffix in ("", "-compact"):
            path = f"profile/{name}{suffix}.svg"
            result[path] = render(files[path], value)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot", type=Path, help="Use complete local GitHub query results")
    parser.add_argument("--check", action="store_true", help="Fail on drift without modifying files")
    args = parser.parse_args()
    paths = {key: ROOT / key for key in FILES}
    require(not any(p.is_symlink() or p.parent.is_symlink() for p in paths.values()), "Unexpected symlink")
    files = {key: p.read_text(encoding="utf-8") for key, p in paths.items()}
    evidence = json.loads(Path(__file__).with_name("evidence.json").read_text(encoding="utf-8"))
    data = json.loads(args.snapshot.read_text(encoding="utf-8")) if args.snapshot else collect()
    result = produce(files, data, evidence)
    require(result == produce(result, data, evidence), "Unstable rendering")
    changes = [name for name in FILES if files[name] != result[name]]
    print("Profile files changed:", ", ".join(changes) or "none")
    if args.check and changes:
        raise SystemExit(1)
    for name in changes:
        paths[name].write_text(result[name], encoding="utf-8")


if __name__ == "__main__":
    main()
