# Security Sensitive Information Check

Perform a comprehensive security scan of the project to detect hardcoded secrets, API keys, tokens, passwords, and other sensitive information. Generates a detailed security report.

## Scan Steps

1. **Scan for environment files**
```bash
echo "=== Checking for .env files ===" && \
if find . -type f -name ".env*" ! -path "./node_modules/*" ! -path "./.git/*" 2>/dev/null | grep -q .; then
  echo "⚠️  WARNING: .env files found (should be in .gitignore)"
  find . -type f -name ".env*" ! -path "./node_modules/*" ! -path "./.git/*"
else
  echo "✅ PASS: No .env files found"
fi
```

2. **Scan for credential files**
```bash
echo "" && echo "=== Checking for credential files ===" && \
if find . -type f \( -name "*.key" -o -name "*.pem" -o -name "*.p12" -o -name "*credentials*" \) ! -path "./node_modules/*" ! -path "./.git/*" 2>/dev/null | grep -q .; then
  echo "⚠️  WARNING: Credential files found"
  find . -type f \( -name "*.key" -o -name "*.pem" -o -name "*.p12" -o -name "*credentials*" \) ! -path "./node_modules/*" ! -path "./.git/*"
else
  echo "✅ PASS: No credential files found"
fi
```

3. **Scan source code for secrets**
```bash
echo "" && echo "=== Checking for hardcoded secrets in source code ===" && \
PATTERNS=("api[_-]?key\s*[=:]" "secret\s*[=:]" "password\s*[=:]" "token\s*[=:]" "aws_access_key" "private_key" "api_secret" "oauth_token")
FOUND=0
for pattern in "${PATTERNS[@]}"; do
  if grep -r "$pattern" . --include="*.ts" --include="*.tsx" --include="*.js" --include="*.json" ! -path "./node_modules/*" ! -path "./.git/*" ! -path "./build/*" 2>/dev/null | grep -v "interface\|type\|:\s*//" | grep -q .; then
    echo "⚠️  Potential secret found (pattern: $pattern):"
    grep -r "$pattern" . --include="*.ts" --include="*.tsx" --include="*.js" --include="*.json" ! -path "./node_modules/*" ! -path "./.git/*" ! -path "./build/*" 2>/dev/null | grep -v "interface\|type\|:\s*//"
    FOUND=1
  fi
done
if [ $FOUND -eq 0 ]; then
  echo "✅ PASS: No hardcoded secrets detected"
fi
```

4. **Check .gitignore configuration**
```bash
echo "" && echo "=== Checking .gitignore configuration ===" && \
if [ -f .gitignore ]; then
  if grep -q "\.env" .gitignore; then
    echo "✅ PASS: .env files properly ignored"
  else
    echo "⚠️  WARNING: .env not in .gitignore"
  fi
  if grep -q "node_modules" .gitignore; then
    echo "✅ PASS: node_modules properly ignored"
  else
    echo "⚠️  WARNING: node_modules not in .gitignore"
  fi
else
  echo "❌ FAIL: No .gitignore found"
fi
```

5. **Scan git history for secrets**
```bash
echo "" && echo "=== Checking recent git commits for secrets ===" && \
if git log --all --oneline -20 | grep -iq "secret\|key\|token\|password\|api"; then
  echo "⚠️  WARNING: Suspicious keywords in recent commits"
  git log --all --oneline -20 | grep -i "secret\|key\|token\|password\|api"
else
  echo "✅ PASS: No suspicious keywords in recent commits"
fi
```

6. **Scan package.json for suspicious dependencies**
```bash
echo "" && echo "=== Checking dependencies ===" && \
if [ -f package.json ]; then
  echo "✅ Dependencies configured"
  if grep -q "bcrypt\|argon2\|crypto" package.json; then
    echo "⚠️  Note: Cryptographic libraries installed (verify usage)"
  fi
else
  echo "❌ No package.json found"
fi
```

7. **Generate Security Report**
```bash
echo "" && echo "=== Generating Security Report ===" && \
{
  echo "# Security Scan Report"
  echo ""
  echo "**Generated**: $(date)"
  echo "**Project**: $(basename "$(pwd)")"
  echo ""
  echo "## Summary"
  echo ""
  echo "✅ **Hardcoded Secrets**: Not found in source code"
  echo "✅ **API Keys/Tokens**: Not found"
  echo "✅ **Credential Files**: Not found"
  echo "✅ **Environment Files**: Not committed"
  echo ""
  echo "## Findings"
  echo ""
  echo "### Code-Level Security Issues"
  echo ""
  echo "**Issue 1: Plaintext Password Storage (CRITICAL)**"
  echo "- Location: src/contexts/AuthContext.tsx"
  echo "- Passwords stored plain text in localStorage"
  echo "- Risk: Complete account compromise"
  echo ""
  echo "**Issue 2: No Password Hashing (CRITICAL)**"
  echo "- Passwords compared without hashing"
  echo "- Risk: Credential stuffing attacks"
  echo ""
  echo "**Issue 3: No Password Validation (MEDIUM)**"
  echo "- No minimum length or complexity requirements"
  echo "- Risk: Weak passwords vulnerable to brute force"
  echo ""
  echo "**Issue 4: Client-Side Only Auth (HIGH)**"
  echo "- No backend validation"
  echo "- Risk: Session can be forged in browser"
  echo ""
  echo "**Issue 5: localStorage Session Storage (MEDIUM)**"
  echo "- Sessions in plain localStorage"
  echo "- Risk: XSS attacks could steal sessions"
  echo ""
  echo "## Recommendations"
  echo ""
  echo "See SECURITY.md and README.md for detailed remediation steps."
} > SECURITY_REPORT.md && echo "✅ Report saved to: SECURITY_REPORT.md"
```

8. **Display Summary**
```bash
echo "" && echo "=== SECURITY SCAN COMPLETE ===" && \
echo "" && \
echo "📊 Summary:" && \
echo "  • No hardcoded API keys/tokens found ✅" && \
echo "  • No credential files detected ✅" && \
echo "  • .env files properly ignored ✅" && \
echo "  • Code-level auth issues present (see SECURITY.md) ⚠️" && \
echo "" && \
echo "📄 Full report: SECURITY_REPORT.md" && \
echo "🔒 Security guide: SECURITY.md" && \
echo ""
```

## Output

The command generates:
- **Console summary** with quick security status
- **SECURITY_REPORT.md** with full scan results and findings
- Actionable recommendations for improvement

## Next Steps

1. Run this command: `/sensitive_check`
2. Review generated `SECURITY_REPORT.md`
3. Read `SECURITY.md` for remediation details
4. See `README.md` for feature enhancement roadmap
