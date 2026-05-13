# Push to GitHub

Push committed changes to GitHub with error handling.

## Steps

1. Detect current branch and push
```bash
BRANCH=$(git rev-parse --abbrev-ref HEAD)
git push origin $BRANCH
```
   - Dynamically detects current branch (main, master, develop, etc.)
   - Pushes to matching remote branch

2. Handle push result
   - **Success**: Proceed to step 4
   - **Error - Non-fast-forward (rejected)**: 
     - Warn: "Push rejected. Remote has newer commits. Rebasing local changes..."
     - Run rebase:
       ```bash
       git pull --rebase
       ```
     - Retry push with current branch:
       ```bash
       BRANCH=$(git rev-parse --abbrev-ref HEAD)
       git push origin $BRANCH
       ```
     - If still fails, report error and stop
   
   - **Error - Other**: Report error message and stop

3. Validation
   - **NEVER** force push without explicit user confirmation
   - If user requests force push, prompt: "This will overwrite remote history. Are you sure? [yes/no]"
   - Only proceed if user confirms with explicit "yes"

4. Success confirmation
```bash
git log --oneline -3
```
   - Report: "Successfully pushed to GitHub"
   - Show the 3 most recent commits
   - Display push timestamp
