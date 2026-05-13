# Full GitHub Sync Workflow

Complete end-to-end GitHub push workflow: stage, commit, verify auth, setup remote, and push.

## Steps

**Step 1: Stage changes**
- Execute `git:stage` command
- Show summary of staged files

**Step 2: Commit changes**
- Execute `git:commit` command
- Use `$ARGUMENTS` as commit message if provided
- Auto-generate message if not provided
- Confirm commit created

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

**Step 5: Push to GitHub**
- Execute `git:push` command
- Handle any non-fast-forward errors
- Confirm push succeeded

**Step 6: Confirm success**
```bash
git log --oneline -3
git remote -v
```
   - Report: "✅ GitHub sync complete!"
   - Show 3 most recent commits
   - Display remote URL
   - Show final status

## Usage

- Run with default auto-generated commit message:
  ```
  /git:sync
  ```

- Run with custom commit message:
  ```
  /git:sync Update game features and fix bugs
  ```
