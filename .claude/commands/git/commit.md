# Commit Changes

Commit staged changes with a descriptive message.

## Steps

1. Determine commit message
   - If `$ARGUMENTS` is provided, use it as the commit message
   - If `$ARGUMENTS` is empty, analyze staged files:
     ```bash
     git diff --cached --stat
     ```
     Auto-generate a short descriptive message based on file changes (e.g., "Update game logic and styles" or "Fix box opening animation")

2. Run commit
```bash
git commit -m "<message>"
```

3. Confirm success
   - Show the commit hash: `git rev-parse HEAD`
   - Show the commit message: `git log -1 --pretty=format:%B`
   - Report: `Commit created: [hash] - [message]`
