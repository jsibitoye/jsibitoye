# Josh Ibitoye

Cloud security · Identity · Engineering

[Portfolio](https://jsibitoye-portfolio.onrender.com) · [LinkedIn](https://www.linkedin.com/in/jsibitoye) · [Google Scholar](https://scholar.google.com/citations?hl=en&user=1iou2DEAAAAJ) · [ResearchGate](https://www.researchgate.net/profile/Joshua-Ibitoye-2)

I build across cloud security, identity, and dependable software, with practical experience in the systems people use every day. This repository contains my personal website and GitHub profile.

## Three flagship projects

| Project | Engineering focus | Status |
| --- | --- | --- |
| [Account-Abuse Monitor](https://jsibitoye-portfolio.onrender.com/projects/account-abuse-monitor/) | Authenticated collection, durable event delivery, searchable evidence, and role-controlled investigation. | Supervised synthetic pilot |
| [Continuity Checkpoint CLI](https://jsibitoye-portfolio.onrender.com/projects/continuity-checkpoint-cli/) | Recovery of selected files together with saved requirements, decisions, and action records. | Public Linux technical preview |
| [Mariveno](https://jsibitoye-portfolio.onrender.com/projects/mariveno/) | An event website and planning portal with distinct public, guest, and organizer workflows. | Live website and portal |

Each case study explains my contribution, an implementation decision, the evidence available, and the remaining limits. [All projects](https://jsibitoye-portfolio.onrender.com/projects/) also include LearnEhow FieldOps, iTechSVC, developer tools, identity prototypes, and applied ML research. [Research and publications](https://jsibitoye-portfolio.onrender.com/publications/) link the research questions to related engineering work.

## Current source includes

- **Recovery replay:** compare two recorded Continuity snapshots against the latest saved requirement. The interface presents published experiment results; it does not execute the CLI. Both snapshots remain readable without JavaScript.
- **FieldOps checklist:** select preparation checks for a network outage, offline printer, or POS replacement, then download or copy an unfinished Markdown plan. Selections stay in the browser for the current page session.
- **Engineering notes:** short observations from actual projects, with an [RSS feed](https://jsibitoye-portfolio.onrender.com/notes/index.xml).
- **Public résumé:** an [HTML page](https://jsibitoye-portfolio.onrender.com/resume/) and [PDF download](https://jsibitoye-portfolio.onrender.com/downloads/josh-ibitoye-resume.pdf), generated from the site's public profile records.
- **Evidence and discovery:** inspectable contribution links, project filters, publication search, real website captures, research figures, and project-specific social cards.

The live site updates only after a verified manual release; a change in this branch is not itself a deployment.

## Stack

Hugo Extended **0.150.1**, custom HTML templates, CSS, and dependency-free browser JavaScript. Fonts and visual assets are self-hosted. Render serves the generated static files; the portfolio requires no application server or database.

Development uses **Node.js 22** and **pnpm 11.25.0**, pinned in the repository. The build checks also require Python 3 with its standard library.

## Develop locally

```bash
corepack enable
pnpm install --frozen-lockfile --prod=false
pnpm dev
```

The local default is `http://127.0.0.1:1313/`. `scripts/dev.mjs` uses the pinned Hugo binary and enables full re-renders. It translates a preview manager's `--host` argument to Hugo's `--bind`, accepts `--port`, and consumes the preview-specific `--strictPort` flag. Arguments are passed without a shell.

For a different local port:

```bash
pnpm dev --host 127.0.0.1 --port 3123
```

Development pages include `noindex, nofollow` metadata.

## Build, check, and release

```bash
pnpm build
pnpm check
```

`pnpm check` runs the focused Node tests and the Python site-integrity checker. The checks cover replay evidence, checklist selection/export behavior, generated page structure, local links and fragments, social-image references, CSS assets, and legacy-content/domain guards. They do not fetch external websites or replace browser review.

The canonical URL is selected from `SITE_URL`, then `RENDER_EXTERNAL_URL`, then `http://localhost:1313/`. To verify production metadata locally:

```bash
SITE_URL=https://jsibitoye-portfolio.onrender.com/ pnpm build
pnpm check
```

Render serves **`feat/portfolio-redesign`** with **Auto-Deploy off**. `build.sh` performs a frozen dependency installation, builds, and runs the same checks. GitHub Actions builds and checks; it does not publish to GitHub Pages.

Release in this order: **push → wait for GitHub Actions to pass → Render Manual Deploy → Deploy latest commit → verify the intended commit is Live**. The service was created through the Render API and is not managed by Blueprint sync. See [deployment and domain setup](docs/deployment.md) for service settings, repository permissions, headers, and the domain-ownership guard.

## Content and asset maintenance

| Content | Source |
| --- | --- |
| Project pages and case studies | `content/projects/` |
| Publications | `content/publications/` and `data/research_briefs.json` |
| Engineering notes | `content/notes/` |
| Profile, career, credentials, and contributions | `content/experience.md`, `data/`, and `config/_default/params.yaml` |
| Recovery replay evidence | `data/recovery_replay.json` with pinned public source links |
| FieldOps preparation profiles | `data/fieldops_checklist.json` |
| Public résumé selection and metadata | `data/resume.json`; shared career, credential, bio, and project records |
| Published downloads and social images | `static/downloads/` and `static/media/social/` |

Publication updates are maintained in the current `content/publications/` schema. The obsolete Hugo Blox importer and owner-only updater are preserved in [the workflow archive](docs/archive/workflows/README.md), outside the active Actions directory.

After changing résumé source records or project social-card text, regenerate the corresponding checked-in asset:

```bash
python3 scripts/build-resume.py
python3 scripts/build-social-cards.py
```

These maintenance generators require PyYAML, ReportLab, and Open Sans Regular/Semibold TTF fonts; social-card generation also requires Poppler's `pdftoppm`. The résumé generator supports `--font-dir` and `--site-url`. Normal site builds use the checked-in PDF and images, so these generation dependencies are not needed by Render's static build.

Inspect regenerated PDFs and images, then rebuild and rerun checks. The old, inconsistent résumé remains in `docs/archive/resume-legacy.pdf`; neither that archive nor an identical PDF may be published. Keep project stages and image provenance accurate, and update the custom-domain guard only after ownership and connection are verified.
