# Personal website deployment

## Build and develop

The site uses Hugo Extended 0.150.1 with custom templates, CSS, and JavaScript. Content stays in `content/`. There is no application server, database, or client framework.

Use Node.js 22 and the pnpm version pinned in `package.json`:

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Build the production output in `public/`:

```bash
pnpm build
```

The build chooses its canonical base URL in this order:

1. `SITE_URL`, when explicitly configured.
2. Render's `RENDER_EXTERNAL_URL`, automatically provided for static sites.
3. `http://localhost:1313/` for local work.

For a local production-equivalent build, set `SITE_URL` to the intended site's URL. The build validates it and adds a trailing slash. No environment files or credentials are required.

## Render

Create a **Static Site** from `https://github.com/jsibitoye/jsibitoye` and select the branch containing the redesign.

| Setting | Value |
| --- | --- |
| Build command | `bash build.sh` |
| Publish directory | `public` |
| Node.js | `22` |
| Custom domain | Omitted until ownership is confirmed |

`render.yaml` contains the equivalent configuration. Static sites do not specify a compute plan, region, server start command, or health-check path. Render serves the built files through its CDN.

The security headers in `render.yaml` apply when the service is managed by that Blueprint. If it is created directly through the Dashboard or MCP, add the same four header rules in the service's Headers settings. A `static/_headers` file does not configure Render's response headers.

Render's connected Git provider can deploy new commits automatically. A service created from only a public Git URL may require manual deploys; confirm the service's actual automatic-deploy setting after creation. GitHub Actions only builds the site; it does not publish to GitHub Pages.

After each release, confirm the Render deploy is **Live**, then check the homepage, a project, a publication, navigation, project filtering, research search, mobile layout, reduced-motion behavior, and browser response headers.

## Connect a domain later

Only proceed after the domain is owned and accessible in the registrar account:

1. Add the custom domain in this Render service and use the exact DNS records Render provides.
2. Preserve any mail-related DNS records.
3. Wait for domain verification and the HTTPS certificate; check both apex and `www` behavior.
4. Set `SITE_URL` to the final HTTPS URL and deploy again so canonical links, social metadata, RSS, and the sitemap use it.
5. Verify the custom domain and redirects before promoting its URL elsewhere.

The redesign does not depend on recovering or registering any particular domain. Its Render address remains usable.

## References

- [Render static sites](https://render.com/docs/static-sites)
- [Render Blueprint specification](https://render.com/docs/blueprint-spec)
- [Render default environment variables](https://render.com/docs/environment-variables)
- [Render static site headers](https://render.com/docs/static-site-headers)
- [Hugo command reference](https://gohugo.io/commands/hugo/)
