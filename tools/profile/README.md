# Profile counts

The profile uses GitHub's public PR search and the linked records in the profile itself. The renderer builds the Markdown, accessible labels and both sizes of each numeric card in one pass.

## How the totals work

- Merges count distinct public pull requests authored by jsibitoye with a merge timestamp. The owner of each repository determines the split between personal and external projects.
- Reviews count other authors’ PRs reviewed by jsibitoye outside his repositories, once per PR. A project is a distinct repository. Only an indexed review with a verified **Author update** link counts as a documented outcome.
- Microsoft counts open PRs across the Microsoft and AzureAD organizations. Closures and merges reduce this count. The Microsoft examples also include past work.
- The security list in [evidence.json](evidence.json) identifies the documented security subset. Each entry needs a link in the security section. Co-authored changes are counted separately from authored PRs.
- The citation figure is a recorded ResearchGate lower bound. Change it only after checking the linked author profile. The paper, consultation, certification and credited CSAF counts follow the distinct entries in the corresponding sections.

GitHub supplies identifiers for new links. Titles, comments and PR descriptions never become executable content. Move additional entries into the appropriate editorial section when adding a description. Keep the generated blocks and their paired comment markers intact.

## Verification

From the repository root, use Python 3.11 or later. No package installation is required.

```sh
python3 -B -m unittest discover -s tools/profile
python3 -B tools/profile/update.py --check
```

The second command expects a GitHub token in the environment variable `GH_TOKEN`. Omit `--check` to write the results. For offline verification pass `--snapshot path/to/results.json` with three arrays named `merged`, `reviewed` and `microsoft`. Supply the complete, paginated REST search results defined by [source.py](source.py). Keep raw API results out of the repository.

The updater rejects partial results, inconsistent records, missing historical entries and template drift. Investigate a real deletion, transfer or visibility change before reconciling the historical records. When no displayed value or linked submission changes, no update is necessary.
