# Push to GitHub

Push committed changes to GitHub with error handling.

## Steps

1. Push to origin main
```bash
git push origin main
```

2. Handle push result
   - **Success**: Proceed to step 4
   - **Error - Non-fast-forward (rejected)**: 
     - Warn: "Push rejected. Remote has newer commits. Rebasing local changes..."
     - Run rebase:
       ```bash
       git pull --rebase
       ```
     - Retry push:
       ```bash
       git push origin main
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
