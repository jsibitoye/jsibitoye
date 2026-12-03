# Retired Hugo Blox workflows

These files are retained for history, outside `.github/workflows/`, so they are not active workflow definitions in this revision.

- `import-publications.yml` installed the Academic converter, wrote the obsolete `content/publication/` directory, and opened write-enabled Hugo Blox pull requests against `main`. The custom site maintains reviewed publication bundles in `content/publications/`; its templates and evidence fields are not the old importer schema.
- `updater-wip.yml` was explicitly limited to the `HugoBlox` repository owner and updated that project's news feed. It has no role in this portfolio.

Do not restore either file merely to update content. Edit the current publication or profile sources and run `pnpm build` and `pnpm check` instead. The active `deploy.yml` workflow performs read-only build and validation work.

This retirement applies to branches containing the removal. If the default branch still has an older workflow definition, merge the retirement there before considering its default-branch triggers retired.
