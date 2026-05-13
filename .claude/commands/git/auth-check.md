# Check GitHub Authentication

Verify that GitHub authentication is properly configured.

## Steps

1. Detect remote protocol
```bash
git remote -v
```
   - Parse the output to determine if origin uses SSH (git@github.com) or HTTPS (https://github.com)

2. Test SSH authentication (if SSH is detected)
```bash
ssh -T git@github.com
```
   - Success: message contains "authenticated"
   - Failure: report that SSH key is not configured

3. Test HTTPS authentication (if HTTPS is detected)
   - Check if credential helper is configured:
     ```bash
     git config --global credential.helper
     ```
   - If empty, advise user to set up a Personal Access Token (PAT) or configure a credential helper
   - If configured, proceed (assume credentials are valid)

4. Report status
   - **OK**: "GitHub authentication verified via [SSH/HTTPS]"
   - **FAILED**: 
     - For SSH: "SSH key not configured. Run: ssh-keygen -t ed25519 && ssh-add ~/.ssh/id_ed25519"
     - For HTTPS: "No credential helper configured. Set up a PAT or configure: git config --global credential.helper <helper>"
     - For missing remote: "No origin remote found. Run git:remote-setup first."
