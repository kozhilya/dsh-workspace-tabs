# Repository workflow

- After every code or documentation change, commit the finished work and push it to `origin/main` immediately. Do not leave changes uncommitted or ask for separate permission to commit and push.
- Before committing, rebuild `client.js` when `src/` changed (`npm run build`) and run `npm run check` and `npm test`.
- Commit only the plugin's source, generated bundle, tests, and documentation. Do not commit local tooling artifacts such as `.playwright-mcp/` or `.local-bundles/`.
