# Setup Remote Origin

Check if a remote origin exists, and create it if missing.

## Steps

1. Check existing remote
```bash
git remote -v
```

2. Remote exists? 
   - **YES**: Show the remote URL and confirm it's correct:
     - Report: "Remote origin already configured: [url]"
     - No further action needed
   
   - **NO**: Ask user for their GitHub repository URL
     - Prompt: "Enter your GitHub repository URL (e.g., https://github.com/username/repo.git or git@github.com:username/repo.git):"
     - Wait for `$ARGUMENTS` to provide the URL

3. Add remote (if needed)
```bash
git remote add origin <url>
```

4. Verify setup
```bash
git remote -v
```
   - Report: "Remote origin added successfully: [url]"
