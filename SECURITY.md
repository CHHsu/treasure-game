# Security Guide

## Overview

This document details security findings, risks, and remediation steps for the Treasure Box Game project.

**Current Status**: ✅ Safe for demo/local play | ❌ Not suitable for production

---

## Security Findings

### 🔴 Critical Issues

#### 1. Plaintext Password Storage
**Location**: `src/contexts/AuthContext.tsx:64-68`

**Problem**:
```typescript
const newUser: Member = {
  username,
  password,  // ← stored as plain text in localStorage
  scores: [],
};
```

**Risk**:
- Accessible via browser DevTools
- Visible in localStorage inspection
- Exposed in browser backups
- User accounts completely compromised if localStorage is accessed

**Fix**:
```bash
npm install bcryptjs
```

```typescript
import bcryptjs from 'bcryptjs';

const register = async (username: string, password: string) => {
  const hashedPassword = await bcryptjs.hash(password, 10);
  const newUser: Member = {
    username,
    password: hashedPassword,  // ← hashed
    scores: [],
  };
  // ... save to backend
};
```

---

#### 2. No Password Hashing
**Location**: `src/contexts/AuthContext.tsx:48`

**Problem**:
```typescript
if (user.password !== password) {  // ← plain text comparison
  return { success: false, error: 'Incorrect password' };
}
```

**Risk**:
- Data breaches expose plaintext passwords
- Users may reuse passwords on other services
- Credential stuffing attacks
- No protection if localStorage is compromised

**Fix**:
```typescript
import bcryptjs from 'bcryptjs';

const login = async (username: string, password: string) => {
  const user = members.find(m => m.username === username);
  if (!user) return { success: false, error: 'Username not found' };
  
  const isValid = await bcryptjs.compare(password, user.password);
  if (!isValid) return { success: false, error: 'Incorrect password' };
  
  return { success: true };
};
```

---

#### 3. No Password Validation
**Location**: `src/components/AuthModal.tsx:19-54`

**Problem**:
```typescript
const handleRegister = () => {
  if (!username || !password || !confirmPassword) {
    setError('Please fill in all fields');
    return;
  }
  // ← No further validation
};
```

**Risk**:
- Users set trivial passwords like "a", "123", "password"
- Vulnerable to brute force attacks
- No complexity requirements

**Fix**:
```typescript
const validatePassword = (password: string): { valid: boolean; error?: string } => {
  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must contain uppercase letter' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must contain number' };
  }
  if (!/[!@#$%^&*]/.test(password)) {
    return { valid: false, error: 'Password must contain special character (!@#$%^&*)' };
  }
  return { valid: true };
};

const handleRegister = () => {
  const validation = validatePassword(password);
  if (!validation.valid) {
    setError(validation.error || 'Invalid password');
    return;
  }
  // ... proceed with registration
};
```

---

### 🟠 High Issues

#### 4. Client-Side Only Authentication
**Issue**: All auth logic is browser-based with no backend

**Risk**:
- localStorage can be modified by JavaScript
- Users can forge sessions by editing localStorage
- Can access other users' accounts by changing session key
- No server validation of credentials

**Fix - Migrate to Backend**:
```typescript
// Frontend - send credentials to backend
const login = async (username: string, password: string) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
    credentials: 'include', // for HTTP-only cookies
  });
  
  return await response.json();
};

// Backend (Node.js/Express example)
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  
  if (!user || !await bcryptjs.compare(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Set HTTP-only cookie (secure, not accessible to JS)
  res.cookie('sessionToken', generateToken(user.id), {
    httpOnly: true,
    secure: true,  // HTTPS only
    sameSite: 'strict',
    maxAge: 3600000, // 1 hour
  });
  
  res.json({ success: true });
});
```

---

### 🟡 Medium Issues

#### 5. localStorage Session Management
**Location**: `src/contexts/AuthContext.tsx:14-15, 52, 72`

**Problem**:
```typescript
const SESSION_KEY = 'treasureGame_session';
localStorage.setItem(SESSION_KEY, username);  // ← accessible to all scripts
```

**Risk**:
- XSS attacks can steal session data
- localStorage accessible to any injected JavaScript
- No token expiration
- No encryption

**Fix - Use HTTP-Only Cookies**:
```typescript
// Backend sets HTTP-only cookie
res.cookie('auth', token, {
  httpOnly: true,    // Not accessible to JavaScript
  secure: true,      // HTTPS only
  sameSite: 'strict',
  maxAge: 3600000,
});

// Frontend doesn't store session, browser handles cookies automatically
// All authenticated requests automatically include the cookie
const response = await fetch('/api/user/scores', {
  credentials: 'include',  // Include cookies
});
```

---

## Security Score

| Category | Status | Severity | Fix Priority |
|----------|--------|----------|--------------|
| Hardcoded Secrets | ✅ None | PASS | - |
| API Keys/Tokens | ✅ None | PASS | - |
| Environment Files | ✅ Secure | PASS | - |
| Password Storage | ❌ Plain Text | CRITICAL | 1 |
| Password Hashing | ❌ Missing | CRITICAL | 1 |
| Password Validation | ❌ Missing | MEDIUM | 2 |
| Backend Auth | ❌ Missing | HIGH | 1 |
| Session Security | ❌ localStorage | MEDIUM | 3 |

---

## Remediation Roadmap

### Phase 1: Immediate (Critical - Before Any Production)
- [ ] Implement bcryptjs password hashing
- [ ] Add password validation (min 8 chars, complexity)
- [ ] Build backend authentication service
- [ ] Implement HTTP-only cookie sessions
- [ ] Add HTTPS enforcement

### Phase 2: Short-term (High Priority)
- [ ] Implement rate limiting on login (prevent brute force)
- [ ] Add CSRF protection
- [ ] Implement password reset flow
- [ ] Add audit logging for auth events
- [ ] Implement proper error handling (don't expose user existence)

### Phase 3: Medium-term (Nice to Have)
- [ ] Two-factor authentication (2FA)
- [ ] OAuth integration (Google/GitHub)
- [ ] Session timeout and refresh tokens
- [ ] Password expiration policy
- [ ] Account lockout after failed attempts

### Phase 4: Long-term (Best Practices)
- [ ] Regular security audits
- [ ] Penetration testing
- [ ] Data encryption at rest
- [ ] Zero-knowledge proof authentication
- [ ] Compliance (GDPR, CCPA)

---

## Best Practices

### ✅ Do
- Hash all passwords with bcryptjs (10 rounds minimum)
- Store sessions in HTTP-only cookies, not localStorage
- Validate passwords on both frontend AND backend
- Use HTTPS for all connections
- Implement rate limiting on authentication endpoints
- Log authentication attempts and failures
- Use parameterized queries if database is added
- Implement CORS properly
- Add Content Security Policy (CSP) headers

### ❌ Don't
- Store passwords in localStorage
- Compare plaintext passwords
- Trust client-side validation alone
- Use weak password requirements
- Store sensitive data in sessionStorage
- Expose user existence in error messages
- Use GET for login/password change
- Allow password reset without email verification
- Store API keys in code

---

## Deployment Checklist

Before deploying to production:

- [ ] All passwords are hashed (bcryptjs, minimum 10 rounds)
- [ ] Backend authentication implemented
- [ ] HTTP-only cookies configured
- [ ] HTTPS enforced
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS protection (input sanitization, CSP headers)
- [ ] CSRF protection implemented
- [ ] Security headers configured (HSTS, X-Frame-Options, etc.)
- [ ] Audit logging enabled
- [ ] Error handling doesn't expose sensitive info
- [ ] Dependencies scanned for vulnerabilities
- [ ] Security audit completed
- [ ] Penetration testing passed

---

## Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [bcryptjs Documentation](https://github.com/dcodeIO/bcrypt.js)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express.js Security](https://expressjs.com/en/advanced/best-practice-security.html)
- [NIST Password Guidelines](https://pages.nist.gov/800-63-3/sp800-63b.html)

---

## Questions?

For security concerns or vulnerabilities, please:
1. Review this document thoroughly
2. Check the README.md for enhancement roadmap
3. Run `/sensitive_check` command to scan the project
4. Consult OWASP resources for detailed guidance
