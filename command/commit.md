---
description: Generate conventional commits with AI - quick commit workflow
---

Quick commit for changes that don't need the full development loop ceremony.

## When to Use

| Use `/commit` | Use `/dev` |
|---------------|-----------------|
| Single-file changes | Feature development |
| Documentation updates | Multi-file changes |
| Config tweaks | Changes needing review gates |
| Quick fixes | Complex work with multiple steps |
| Typo corrections | Code requiring testing |

## Process

### Step 1: Analyze Changes

Run in parallel:
```bash
git status --short
git diff --stat
git log --oneline -5 --format='%s'
```

Understand:
- What files changed
- What type of change (feature, fix, refactor, etc.)
- Recent commit style for consistency

### Step 2: Generate Commit Message

**Conventional Commits Format:**
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
| Type | When to Use | Example |
|------|-------------|---------|
| `feat` | New feature | feat(auth): add OAuth2 login |
| `fix` | Bug fix | fix(api): handle null response |
| `docs` | Documentation only | docs(readme): update install steps |
| `style` | Formatting, no code change | style(lint): fix indentation |
| `refactor` | Code change, no feature/fix | refactor(utils): extract helper |
| `test` | Adding/modifying tests | test(auth): add login tests |
| `chore` | Build, config, dependencies | chore(deps): update packages |
| `perf` | Performance improvement | perf(query): add index |
| `ci` | CI/CD changes | ci(github): add test workflow |

**Scope (optional):**
- Module, component, or area affected
- Examples: `auth`, `api`, `ui`, `db`, `config`

**Description:**
- Imperative mood ("add" not "added")
- Lowercase, no period at end
- Max 72 characters for subject line

**Body (optional):**
- Explain WHAT and WHY, not HOW
- Separate from subject with blank line
- Wrap at 72 characters

**Footer (optional):**
- Breaking changes: `BREAKING CHANGE: description`
- Issue references: `Closes #123`, `Fixes #456`

### Step 3: Safety Checks

Before committing, verify:

**Secrets Check:**
```bash
# Check for potential secrets
rg -i "(password|secret|api_key|token|credential)\s*[:=]" --type-add 'code:*.{ts,tsx,js,jsx,py,go,rs,env}' -t code
```

**Sensitive Files:**
- [ ] No `.env` files being committed
- [ ] No credential files
- [ ] No private keys or certificates

**Code Quality (warn only):**
- [ ] No `console.log` or `print` statements (warn)
- [ ] No `TODO` or `FIXME` being committed (warn)
- [ ] No commented-out code blocks (warn)

### Step 4: Stage and Confirm

```bash
git add -A
```

Show what will be committed:
```
┌─────────────────────────────────────────────────────┐
│ STAGED CHANGES                                      │
├─────────────────────────────────────────────────────┤
│ M  src/auth/login.ts    [+15 -3]                   │
│ M  src/api/user.ts      [+8 -1]                    │
├─────────────────────────────────────────────────────┤
│ Total: 2 files changed, 23 insertions, 4 deletions │
└─────────────────────────────────────────────────────┘

Generated commit message:
────────────────────────────────────────────────────
fix(auth): handle token refresh edge case

- Add retry logic for expired tokens
- Clear cache on auth failure
────────────────────────────────────────────────────

Proceed with commit? [y/n/e=edit]
```

### Step 5: Commit

If approved:
```bash
git commit -m "[message]"
```

Show result:
```
✓ Committed: a1b2c3d
  Branch: feature/auth-refresh
  
Next steps:
  • Push to remote: git push
  • Create PR: gh pr create
  • Continue working
```

---

## Message Generation Rules

**Analyze diff to determine:**

1. **Type Detection:**
   - New function/class → `feat`
   - Bug fix comments or error handling → `fix`
   - Doc files or comments only → `docs`
   - Only formatting changes → `style`
   - Code moved/reorganized → `refactor`
   - Test files → `test`
   - Config/package files → `chore`

2. **Scope Detection:**
   - Directory of changed files
   - Module name from imports
   - Component from file naming

3. **Description Generation:**
   - Imperative verb from change
   - What the change accomplishes
   - Concise, no implementation details

---

## Examples

**Feature:**
```
feat(dashboard): add export to CSV functionality

Users can now export dashboard data to CSV format
for offline analysis.

Closes #234
```

**Bug Fix:**
```
fix(api): resolve race condition in user updates

Concurrent requests could cause partial updates.
Added mutex lock for user modification operations.
```

**Refactor:**
```
refactor(auth): extract token validation logic

Move token validation to separate module for
reuse across multiple endpoints.
```

**Breaking Change:**
```
feat(api): update user endpoint response format

BREAKING CHANGE: User endpoint now returns `userId`
instead of `id`. Update clients accordingly.
```

---

## Integration with Other Commands

After `/commit`:
- Suggest `/dev` if more changes needed
- Suggest `git push` if on feature branch
- Update todo list if task was tracked
- Offer `/handoff` if ending session

## Constraints

- NEVER commit without user approval of message
- NEVER commit secrets or credentials
- Warn about sensitive patterns but allow override
- Match existing commit style from git log
- Keep subject line under 72 characters