# Check GitHub Authentication

Verify that GitHub authentication is properly configured via git, SSH, or GitHub CLI.

## Steps

1. Check GitHub CLI authentication (recommended)
```bash
gh auth status
```
   - Success: "Authenticated as [username]" - use GitHub CLI for operations
   - Failure: Proceed to step 1 for git/SSH auth check

2. Detect remote protocol
```bash
git remote -v
```
   - Parse the output to determine if origin uses SSH (git@github.com) or HTTPS (https://github.com)

3. Test SSH authentication (if SSH is detected)
```bash
ssh -T git@github.com
```
   - Success: message contains "authenticated"
   - Failure: report that SSH key is not configured

4. Test HTTPS authentication (if HTTPS is detected)
   - Check if credential helper is configured:
     ```bash
     git config --global credential.helper
     ```
   - If empty: 
     - Suggest GitHub CLI: "No credential helper found. GitHub CLI is more reliable for HTTPS. Run: `gh auth login`"
     - Or advise: "Set up a Personal Access Token (PAT) and configure credential helper"
   - If configured: proceed (assume credentials are valid)

5. Report status
   - **OK via CLI**: "GitHub authentication verified via CLI (username: [name])"
   - **OK via SSH**: "GitHub authentication verified via SSH"
   - **OK via HTTPS**: "GitHub authentication verified via HTTPS with credential helper"
   - **FAILED**: 
     - For no CLI auth: "GitHub CLI not authenticated. Run: `gh auth login`"
     - For SSH: "SSH key not configured. Run: ssh-keygen -t ed25519 && ssh-add ~/.ssh/id_ed25519"
     - For HTTPS: "No credential helper configured. Recommended: `gh auth login` or set up PAT"
     - For missing remote: "No origin remote found. Run git:remote-setup first."
