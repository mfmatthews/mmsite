# Web Site Project Standards

These standards apply to every Angular web site project under Projects/DEV/web:
cabinetanswers, ccphoto, conway-recipes, mmproductions, mmsite, nuttall-plumbing, wtsite.
The reference implementation is wtsite; when these projects drift, restore parity with it.

## Responsive / mobile consistency
- Define breakpoint tokens once at the top of the global stylesheet (src/styles.scss or src/styles.css):
  mobile max 600px, tablet range 601-900px, desktop above. Never introduce a new hardcoded pixel breakpoint.
- Use shared mobile/tablet media blocks (or mixins in SCSS projects) for header height, nav switching,
  title and content font sizes. Include a tablet step so nothing jumps straight from mobile to desktop sizing.
- index.html must keep the viewport meta with width=device-width, initial-scale=1, viewport-fit=cover.
- Navigation: a single navItems model in app.component.ts drives BOTH the desktop bar and the mobile drawer.
  Never duplicate nav link lists in markup. The mobile drawer closes on click and via a
  window.matchMedia('(max-width: 600px)') listener kept in sync with the CSS breakpoint token.
- Page content markup uses proper lists (<ul>/<li>) rather than raw bullet characters so mobile wrapping
  is identical across pages.

## VS Code debug/serve configuration
- .vscode/tasks.json must define: free-port-4200 (shell task killing stale listeners on 4200),
  npm: start and npm: test tasks (exact labels with spaces) marked isBackground with readiness matcher
  endsPattern covering: bundle generation complete, Compiled successfully, Compilation complete,
  Watching for file changes, Local:.
  Write endsPattern as ONE regex alternation string
  (e.g. "bundle generation complete|Compiled successfully|Compilation complete|Watching for file changes|Local:"),
  never as an array of strings; beginsPattern must be the plain string ".*".
  Pin npm tasks with "options": { "cwd": "${workspaceFolder}" } so multi-root workspaces run serve in the owning folder.
- The start task depends on free-port-4200 with dependsOrder sequence.
- .vscode/launch.json preLaunchTask values must be exactly "npm: start" and "npm: test" (with spaces),
  url http://localhost:4200/ for serve, http://localhost:9876/debug.html for tests.

## Asset hygiene
- Only files referenced by code/templates belong under src/assets. Never commit or ship
  .psd, .design, Thumbs.db, .DS_Store, documents, or archive imagery; keep them outside src (a repo
  root or the shared _attic folder), not inside the deployed asset tree.
- Legacy theme files (old .aspx/.ascx pages, MMStyles/DDay1/menu stylesheets) are dead code: delete them
  after confirming no references, and stage the deletions in git.

## Build, test, deploy
- Verify before finishing any change: npx ng build and
  npx ng test --watch=false --browsers=ChromeHeadless must both pass.
- Deploy flow: npx ng build && npm run aws-deploy from the repo root.
- The aws-deploy script must run: aws s3 sync dist/<app>/ s3://<bucket> followed by
  aws cloudfront create-invalidation --distribution-id <DIST> --paths "/index.html".
- After deploy, confirm the live index.html references the freshly built hashed bundles.

## Site specifics
- Domain: www.michaelfmatthews.com
- CloudFront distribution: ELPXX7X9A7YPN
- Dev server port: 4200 (free-port-4200 task clears it before serve).
