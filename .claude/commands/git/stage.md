# Stage Changes

Stage all changes and show a summary of what will be committed.

## Steps

1. Show current state
```bash
git status
```

2. Stage all changes
```bash
git add .
```

3. Confirm staged files
```bash
git status
```

4. Summary of changes
- Use `git diff --cached --stat` to show file change summary
- Count total files changed, insertions, and deletions
