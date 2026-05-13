# Full GitHub Sync Workflow

Complete end-to-end GitHub push workflow: initialize git, stage, commit, verify auth, setup remote, and push.

## Steps

**Step 0: Pre-flight Checks**
- Check if git repository exists: `git rev-parse --git-dir`
  - If missing: initialize with `git init`
  - If exists: continue
- Verify GitHub CLI authentication: `gh auth status`
  - If not authenticated: suggest `gh auth login`
- Check for unpushed commits: `git log --oneline origin/master..HEAD`
  - If unpushed commits exist: note them and continue to push
  - If no unpushed commits: continue anyway (may be syncing after remote updates)

**Step 1: Stage changes (if there are changes)**
- Execute `git:stage` command only if there are unstaged changes
- Show summary of staged files if any

**Step 2: Commit changes (if there are staged changes)**
- Execute `git:commit` command only if there are staged changes
- Use `$ARGUMENTS` as commit message if provided
- Auto-generate message if not provided
- Confirm commit created, or skip if nothing to commit

**Step 3: Verify GitHub authentication**
- Execute `git:auth-check` command
- If auth check FAILS: 
  - Report failure reason
  - Stop workflow and provide fix instructions
  - Do NOT proceed to next steps
- If auth check PASSES: continue to step 4

**Step 4: Setup remote origin**
- Execute `git:remote-setup` command
- Confirm remote is configured with correct URL

**Step 5: Create GitHub repository (if needed)**
- Check if repository exists on GitHub: `gh api repos/$OWNER/$REPO`
  - If exists: continue to step 6
  - If not found: offer to create with `gh repo create $REPO --public --source=. --remote=origin`

**Step 6: Push to GitHub (always)**
- Execute `git:push` command regardless of whether new commits were created
- Push any unpushed commits from earlier sessions or other sources
- Handle any non-fast-forward errors
- Confirm push succeeded or note if nothing to push

**Step 7: Confirm success**
```bash
git log --oneline -3
git log --oneline -3 origin/master
git remote -v
```
   - Report: "✅ GitHub sync complete!"
   - Show 3 most recent local commits
   - Show 3 most recent remote commits (verify they match)
   - Display remote URL
   - Verify local and remote are in sync (no unpushed commits)

## Usage

- Run with default auto-generated commit message:
  ```
  /git:sync
  ```

- Run with custom commit message:
  ```
  /git:sync Update game features and fix bugs
  ```
