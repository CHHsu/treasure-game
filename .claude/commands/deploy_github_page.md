# Deploy to GitHub Pages

Build and deploy the Treasure Game to GitHub Pages using the `gh-pages` package.
Serves the app at `https://<owner>.github.io/<repo>/`.

## Steps

**Step 1: Verify GitHub CLI authentication**

```bash
gh auth status
```

- **Authenticated**: continue to Step 2
- **Not authenticated**: stop and report:
  "GitHub CLI is not authenticated. Run `gh auth login` and try again."
  Do NOT proceed further.

**Step 2: Detect repository owner and name**

```bash
git remote get-url origin
```

- Parse the output to extract `OWNER` and `REPO`:
  - HTTPS format: `https://github.com/OWNER/REPO.git` → split on `/`
  - SSH format: `git@github.com:OWNER/REPO.git` → split on `:` then `/`
  - Strip any trailing `.git` suffix from `REPO`
- If no origin remote is configured: stop and report:
  "No origin remote found. Run `/git:remote-setup` first."
- Store both values for use in later steps.

**Step 3: Confirm the repository exists on GitHub (create if missing)**

```bash
gh api repos/$OWNER/$REPO
```

- **HTTP 200 — repo exists**: continue to Step 4
- **HTTP 404 — repo not found**: offer to create it:
  ```bash
  gh repo create $REPO --public --source=. --remote=origin
  ```
  - If user confirms: create it and continue to Step 4
  - If user declines: stop and report "Create the repository first, then re-run this command."
- **Other error**: stop and report the error

**Step 4: Check whether `gh-pages` is installed**

```bash
ls node_modules/.bin/gh-pages
```

- **Found**: continue to Step 5
- **Not found**: install it now:
  ```bash
  npm install --save-dev gh-pages
  ```
  Then continue to Step 5.

**Step 5: Build with the correct base path**

GitHub Pages serves the app at `/<repo>/`, so the Vite build must embed that path.
Set the base path via environment variable, build, then clear it.
Use `MSYS_NO_PATHCONV=1` to prevent Git Bash from converting the path on Windows:

```bash
export MSYS_NO_PATHCONV=1
export VITE_BASE_PATH=/$REPO/
npm run build
unset VITE_BASE_PATH
unset MSYS_NO_PATHCONV
```

- The `VITE_BASE_PATH` environment variable is read by `vite.config.ts` at build time.
- `MSYS_NO_PATHCONV=1` prevents Git Bash from converting `/treasure-game/` to a Windows absolute path.
- Default value (when unset) is `/` — used by dev server and normal production builds.
- Vite output directory is `build/` (set in `vite.config.ts`).
- **Success**: continue to Step 6
- **Build error**: report the error output and stop.

**Step 6: Deploy `build/` to the `gh-pages` branch**

```bash
npx gh-pages -d build
```

- The `gh-pages` package pushes only the contents of `build/` to a dedicated `gh-pages` branch.
  The `main` branch is never touched. The `build/` directory is never committed to `main`.
- **Success**: continue to Step 7
- **Error**: report the error output and stop.

**Step 7: Ensure GitHub Pages is enabled on the correct branch**

Check current Pages configuration:

```bash
gh api repos/$OWNER/$REPO/pages
```

- **HTTP 200 — Pages already configured**: read the `source.branch` field.
  - If `source.branch` is `gh-pages`: report "GitHub Pages is already configured correctly." and continue to Step 8.
  - If `source.branch` is something else: warn the user and continue to Step 8 without changing the setting (avoid overwriting an intentional configuration).
- **HTTP 404 — Pages not yet enabled**: enable it now:
  ```bash
  gh api --method POST repos/$OWNER/$REPO/pages \
    --field source[branch]=gh-pages \
    --field source[path]=/
  ```
  - **Success**: continue to Step 8
  - **Error**: report the error and note that the user may need to enable Pages manually at:
    `https://github.com/$OWNER/$REPO/settings/pages`

**Step 8: Report success**

Print the live URL and a readiness note:

```
✅ Deployment complete!

🔗 Live URL: https://$OWNER.github.io/$REPO/

Note: GitHub Pages can take 1–2 minutes to propagate after the first deployment
or after re-enabling Pages. If the URL returns 404, wait a moment and refresh.
```
