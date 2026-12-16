# Injury Attorney Agency — website source

React / TypeScript / Vite static website. Prepared for the repository
`jeraldo-cruz/injury-attorney-agency`.

## Local development

Install Node.js 22.12 or newer (Node 22 LTS recommended), then run:

```sh
npm ci
npm run dev
```

For a static build and local preview:

```sh
npm run build
npm run verify:build
npm run preview
```

The build writes all deployable files into `dist/`. The root HTML, six route
directories, and 404 fallback all boot the existing React app. Do not edit
`dist/` directly; edit the source and rebuild.

## Upload to GitHub (no publishing yet)

1. Extract the ZIP. Upload its contents at the repository root, not the ZIP
   itself and not a surrounding folder.
2. Include the hidden `.github/workflows/deploy.yml` and `.gitignore`.
   GitHub Desktop or Git CLI is recommended to preserve folders and hidden files.
3. Check that `package.json`, `package-lock.json`, `index.html`, `src/`, and
   `.github/workflows/deploy.yml` appear at the appropriate paths.
4. Commit to the main branch. The included deployment workflow is manual-only,
   so the commit does not itself trigger deployment.

## Optional Pages preview (only when approved)

Confirm GitHub Pages is appropriate for the intended use. GitHub Pages has
restrictions on using free hosting to run online businesses, commercial
transactions, or SaaS. For the production marketing agency site, use a
commercial-friendly static hosting provider connected to this repository if
necessary. The site builds for either host without a source rewrite.

- Repository Settings > Pages > Build and deployment > Source: GitHub Actions.
- Actions > Deploy website to GitHub Pages > Run workflow, choosing main.
- Preview URL: https://jeraldo-cruz.github.io/injury-attorney-agency/
- Review every navigation link, direct page URL, mobile layout and email/phone
  contact link before approving the launch.
- To enable automatic future releases, add a push trigger for main to the
  workflow only after launch approval.

The workflow reads the Pages base path from GitHub. For a project site the
path is /injury-attorney-agency/; for a custom domain it is /. Re-run the
workflow after changing a Pages custom domain so all assets and routing use
the new path. Do not edit DNS until the intended hosting provider and exact
domain are confirmed. The package intentionally contains no CNAME.

For other static hosts (including an existing compatible GoDaddy host),
run the regular root build and upload the contents of dist/ or configure
the provider to build with npm ci && npm run build and publish dist/.

## Before public launch

- Verify the displayed email, phone, and business address are correct and
  authorized for public display.
- The supplied version uses email links rather than a form, backend, live chat,
  or consultation calendar. It does not submit leads, send automatic emails
  or write to a CRM. Mailbox delivery is not guaranteed by a mailto link.
- Confirm the external hero video and fonts load and are approved for use.
- Confirm the marketing content and legal policies are approved.
- Do not add private keys, CRM credentials, or other secrets to client-side
  variables or repository files; the repository and built code are public.
- SEO metadata is updated client-side. The static route entries support direct
  navigation but are not server-rendered or individually pre-rendered content.

The original archived Git history, preview metadata, internal handoff notes,
and preview-only Vibe configuration are intentionally excluded. The website
layout, text, and features otherwise follow the supplied source.

## Preparation checks (December 16, 2026)

- Fresh dependency installation and lockfile-based npm ci succeeded.
- Vite production builds passed for / and /injury-attorney-agency/.
- Automated file and asset checks passed for all seven routes and the 404 file.
- Local static HTTP checks passed for the route entries and generated JS/CSS.
- A source scan found no common hardcoded secret/key/token patterns in the
  included files. This is not a comprehensive security audit.
- The installed local browser executable could not launch, so visual checks,
  actual browser navigation, contact-link behavior, external media and live
  GitHub deployment have not been validated.
- Vite reports a non-blocking bundle-size warning (~505 kB minified).
  npm also reported deprecation warnings for dependencies (Recharts and ESLint).
  Consider addressing these separately after confirming the site.
