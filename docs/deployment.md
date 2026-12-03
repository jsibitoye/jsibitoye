# Personal website deployment

## Live service

The redesigned portfolio is live at **https://jsibitoye-portfolio.onrender.com**.

The following settings were verified on December 3, 2026:

| Setting | Value |
| --- | --- |
| Service | `jsibitoye-portfolio` |
| Service type | Render Static Site |
| Service ID | `srv-dc8o51nlot8c73bc6mag` |
| Workspace | iTechSVC LLC |
| Workspace ID | `tea-d8at9o1kh4rs73fklkp0` |
| Repository | `https://github.com/jsibitoye/jsibitoye` |
| Deployed branch | `feat/portfolio-redesign` |
| Automatic deploys | Off (`autoDeployTrigger: off`); release manually |
| Build command | `bash build.sh` |
| Publish directory | `public` |
| Node.js | `22` |
| Pull-request previews | Off |
| Render subdomain | Enabled |
| Custom domain | Not connected |

[Open the Render service](https://dashboard.render.com/static/srv-dc8o51nlot8c73bc6mag).

The initial live deployment used commit `48376b699af5724ce5db4adb077fe251a022d01f`. This is a release record, not a claim that subsequent deployments remain on that commit.

The service was created directly through the Render API. **It is not managed by a Blueprint sync.** `render.yaml` records equivalent settings, but editing that file alone does not update this service's configuration.

## Build and develop

The site uses Hugo Extended 0.150.1 with custom templates, CSS, and JavaScript. Content stays in `content/`. Assets are self-hosted. There is no application server, database, or client framework.

Use Node.js 22 and the pnpm version pinned in `package.json`:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Build the production output in `public/` and check it:

```bash
pnpm build
pnpm check
```

The check runs the focused Node tests for replay evidence and checklist behavior, followed by the Python 3 site-integrity checker. The Python checker uses only its standard library and verifies local links, fragments, images (including social metadata), CSS assets, page structure, and exclusions for legacy content. It does not fetch external links or run a browser.

`scripts/dev.mjs` uses the pinned Hugo binary. Its default is `127.0.0.1:1313`; it translates preview-manager `--host` to Hugo's `--bind`, forwards a validated `--port`, and consumes the preview-specific `--strictPort` flag. Development output includes `noindex, nofollow` metadata.

The build chooses its canonical base URL in this order:

1. `SITE_URL`, when explicitly configured.
2. Render's `RENDER_EXTERNAL_URL`, automatically provided for static sites.
3. `http://localhost:1313/` for local work.

To build locally with the current live canonical URL:

```bash
SITE_URL=https://jsibitoye-portfolio.onrender.com/ pnpm build
pnpm check
```

The build validates the URL and adds a trailing slash. No environment files or credentials are required. `build.sh` performs the frozen dependency installation, builds the site, and runs `pnpm check` before Render can publish. GitHub Actions runs the same build and checks; it does not publish to GitHub Pages.

## Release workflow

1. Make and verify changes on `feat/portfolio-redesign`.
2. Run `pnpm build` and `pnpm check`, then inspect the affected pages in a browser.
3. Commit and push to that branch, then wait for its GitHub Actions build and integrity check to pass.
4. Open the Render service and choose **Manual Deploy → Deploy latest commit**.
5. Confirm the deployment uses the intended commit and reaches **Live**.
6. Check the live homepage, a project, a publication, navigation, project filtering, research search, mobile layout, reduced-motion behavior, and browser response headers.

**Auto-Deploy is off.** A push does not update the live site, and an accepted manual deploy request does not prove the new version is live.

If a future change merges this branch into `main`, deliberately change the Render service's linked branch in its settings and verify the next deployment. Merging alone does not switch Render away from `feat/portfolio-redesign`.

### Enable automatic deploys later

The Render GitHub integration currently has access to six selected repositories and excludes `jsibitoye/jsibitoye`. A push to this repository did not trigger a deploy, so the live service was explicitly set to Auto-Deploy **Off**.

To enable automatic releases:

1. The account owner must reauthenticate with GitHub to edit Render installation `135841800`.
2. Add **only `jsibitoye/jsibitoye`** to its selected repositories, preserving the six existing selections.
3. Confirm the repository appears in Render's Git Provider list and connect this service to that authorized repository and the intended branch.
4. Enable the desired automatic-deploy mode in Render and update `autoDeployTrigger` in `render.yaml` to match. Verify that a subsequent push actually triggers a successful deployment before relying on automatic releases.

The current manual release workflow remains usable without changing GitHub installation permissions.

## Response headers

These four rules were added in the live service's Render Dashboard Headers settings and saved:

| Path | Header | Value |
| --- | --- | --- |
| `/*` | `X-Content-Type-Options` | `nosniff` |
| `/*` | `X-Frame-Options` | `DENY` |
| `/*` | `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `/*` | `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

The same rules are recorded in `render.yaml`. Because this service is not Blueprint-managed, change its Dashboard headers when changing those rules. A `static/_headers` file does not configure Render's response headers.

## Resume publication

The old résumé is retained at `docs/archive/resume-legacy.pdf` for reconciliation. It contains conflicting details and is intentionally excluded from the built site. `scripts/check-site.py` checks that neither the archive path nor an identical PDF is published.

The current public résumé is available in the source at `/resume/`, with a PDF at `/downloads/josh-ibitoye-resume.pdf`. The HTML and `scripts/build-resume.py` use the site's public career, credential, bio, and project records, with selection settings in `data/resume.json`.

After a source-record change, regenerate the PDF, visually inspect it, and rerun the build and checks before release. The generator requires PyYAML, ReportLab, and Open Sans TTF fonts; see its `--help` for `--font-dir` and `--site-url`. Render consumes the checked-in PDF rather than generating it during deployment. The archived legacy résumé remains excluded.

## Connect a domain later

Keep using the Render address until domain ownership is confirmed. The redesign does not depend on obtaining any particular domain.

Once the domain is owned and accessible in the registrar account:

1. Add the custom domain to **this existing Render service** and use the exact DNS records Render provides. Preserve mail-related DNS records.
2. Wait for Render domain verification and the HTTPS certificate. Verify that the apex and `www` addresses reach this site with the intended redirects.
3. Update `UNOWNED_DOMAINS` in `scripts/check-site.py`. Remove only the hostname entries that have been verified as owned and connected. The current guard contains `jsibitoye.com` and `www.jsibitoye.com`; leaving the newly owned canonical hostname in that set will make the integrity check fail. Keep guards for any hostname that remains unowned.
4. Build locally with `SITE_URL` set to the final HTTPS URL, run `pnpm check`, and inspect canonical links, social metadata, RSS, and the sitemap.
5. Commit and push the reconciled guard change, wait for GitHub Actions to pass, and set `SITE_URL` to the final HTTPS URL in this Render service's environment settings. Use **Manual Deploy → Deploy latest commit**, confirm the intended revision, and wait for **Live**.
6. Verify the custom domain, HTTPS, redirects, and generated metadata on the live service. Then update the portfolio links in `README.md` and other profiles.

The guard must be updated only after ownership and connection have been verified. Do not remove it merely to silence a failed check while the domain is still unavailable.

## References

- [Render static sites](https://render.com/docs/static-sites)
- [Render Blueprint specification](https://render.com/docs/blueprint-spec)
- [Render default environment variables](https://render.com/docs/environment-variables)
- [Render static site headers](https://render.com/docs/static-site-headers)
- [Hugo command reference](https://gohugo.io/commands/hugo/)
