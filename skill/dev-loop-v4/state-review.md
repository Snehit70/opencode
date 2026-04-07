# States 5+6: REVIEW & FIX - Deep Instructions

**Purpose**: Analyze PR comments, classify severity, fix ALL valid issues, contest invalid ones.

**Load**: `ghcli-pr.md` for comment fetching, resolving, and reactions.

---

## State 5: REVIEW

### Entry Conditions

- PR just created (from State 4)
- OR resuming PR review (from State INIT)

### Step 1: Ask About Comments

```
✅ PR created successfully.

---

🔐 Are there review comments to address?

- If YES, type: "[passcode]"
- If NO comments or ready to merge, type: "no comments"
```

**STOP HERE. Wait for response.**

### Step 2: Handle Response

**If "no comments"**:
```
✅ No blocking review comments.

PR Status: Ready for merge

---

⚠️ IMPORTANT: Merge the PR yourself when ready.
After merging, type: "[passcode]"
```
→ Wait for merge passcode → Transition to State 7 (MERGE CHECK)

**If passcode typed** → Proceed to fetch comments

### Step 3: Fetch ALL Comments

**Load `ghcli-pr.md` for full reference.**

Use MULTIPLE methods to ensure nothing is missed:

```bash
# Method 1: Quick overview
gh pr view [PR_NUMBER] --comments

# Method 2: ALL review comments (inline) - USE --paginate
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments \
  --paginate \
  --jq '.[] | "📍 \(.path):\(.line // .original_line) [\(.user.login)]\n\(.body)\n---"'

# Method 3: Thread status (resolved vs open)
gh api graphql -f query='
query($owner: String!, $repo: String!, $number: Int!) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $number) {
      reviewThreads(first: 100) {
        nodes {
          id
          isResolved
          path
          line
          comments(first: 10) {
            nodes {
              databaseId
              author { login }
              body
              createdAt
            }
          }
        }
      }
    }
  }
}' -F owner={owner} -F repo={repo} -F number={PR_NUMBER}
```

**Critical**: Always use `--paginate` to get ALL comments. Without it, you only get the first 30.

### Step 4: Classify Each Comment

**Load `bot-skepticism.md` for full analysis guide.**

| Category | Definition | Action |
|----------|------------|--------|
| **VALID** | Real bug, security issue, accessibility | FIX IT |
| **CONTESTED** | Bot misunderstood intent, over-engineering | Contest with reply |
| **MINOR** | Style nitpick, low effort | User decides |
| **QUESTION** | Reviewer asking why | Answer |
| **RESOLVED** | Already addressed | Skip |

### Step 5: Severity Classification

| Severity | Examples | Priority |
|----------|----------|----------|
| **CRITICAL** | SQL injection, XSS, auth bypass, data loss | Fix first |
| **HIGH** | Logic bugs, performance, accessibility | Fix second |
| **MEDIUM** | Code quality, edge cases | Fix third |
| **LOW** | Style, minor refactoring | Fix last or defer |

### Step 6: Present Analysis

```markdown
## 📋 PR Review Comments Analysis

### ✅ Valid - Will Fix ([N] total)
1. `[file:line]` - [Summary]
   Severity: [CRITICAL/HIGH/MEDIUM]
   → Fix: [How to fix]

### ⚔️ Contesting ([N] total)
1. `[file:line]` - [Summary]
   → Why wrong: [Explanation]

### 🤷 Minor - User Decides ([N] total)
1. `[file:line]` - [Summary]
   → Fix or Skip?

---

**Plan**: Fix ALL [N] valid issues, Contest [N] invalid, Skip [N] minor

Proceed with batch fixes?
```

→ **Transition to State 6 (FIX)**

---

## State 6: FIX (Batch All Fixes)

### Entry Conditions

- PR has comments needing work
- Analysis complete with categorized issues

**Approach**: Fix ALL issues in one pass, then push once. No loops.

### Step 1: Fix ALL Valid Issues (by Priority)

Work through CRITICAL → HIGH → MEDIUM → LOW:

```
Fixing CRITICAL issues...
1. [file:line] - [issue]
   → [fix applied]
   → lsp_diagnostics: clean ✓

Fixing HIGH issues...
2. [file:line] - [issue]
   → [fix applied]
   → lsp_diagnostics: clean ✓

[Continue until ALL fixed]
```

### Step 2: Contest Invalid Issues

**Load `templates.md` for contest response templates.**

For each CONTESTED comment:

1. Reply directly to the thread
2. Tag the bot: `@greptile-apps` or `@coderabbitai`
3. Leave thread UNRESOLVED

**Reply command**:
```bash
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments \
  -X POST \
  -f body="@greptile-apps This is intentional. [explanation]" \
  -f in_reply_to="[COMMENT_ID]"
```

### Step 3: Single Commit, Single Push

**Use `gt modify` to commit AND push in one command:**

```bash
git add -A
git commit -m "fix: address review feedback

- [fix 1]
- [fix 2]
- [fix 3]"

# Push using gt modify (handles Graphite stack)
source ~/.zshrc && gt modify
```

**If gt modify doesn't push**, force push:
```bash
git push -f
```

**Mark PR as ready** (triggers Greptile/CodeRabbit on draft PRs):
```bash
gh pr ready [NUMBER]
```

**Verify push** - check PR shows new commits:
```bash
gh pr view [NUMBER] --json commits --jq '.commits | length'
```

### Step 4: Resolve Fixed Threads

**Load `ghcli-pr.md` for resolve commands.**

For each FIXED comment, resolve the thread:

```bash
# Get thread ID from earlier query
gh api graphql -f query='
mutation($threadId: ID!) {
  resolveReviewThread(input: {threadId: $threadId}) {
    thread { id isResolved }
  }
}' -F threadId="[THREAD_ID]"
```

**Resolution Rules**:
- ✅ Resolve threads for FIXED issues
- ❌ Leave CONTESTED threads open
- ❌ Leave MINOR threads for user decision

### Step 5: Add Reactions (Train Bots)

**Load `ghcli-pr.md` for reaction commands.**

Add 👍 to helpful comments, 👎 to wrong suggestions:

```bash
# Add thumbs up (teaches bot this was helpful)
gh api graphql -f query='
mutation($commentId: ID!, $content: ReactionContent!) {
  addReaction(input: {subjectId: $commentId, content: $content}) {
    reaction { content }
  }
}' -F commentId="[COMMENT_DATABASE_ID]" -F content="THUMBS_UP"

# Add thumbs down (teaches bot to avoid this pattern)
gh api graphql -f query='
mutation($commentId: ID!, $content: ReactionContent!) {
  addReaction(input: {subjectId: $commentId, content: $content}) {
    reaction { content }
  }
}' -F commentId="[COMMENT_DATABASE_ID]" -F content="THUMBS_DOWN"
```

### Step 6: Post Summary Comment

```bash
gh pr comment [PR_NUMBER] --body "## Review Feedback Addressed

### ✅ Fixed ([N] issues)
- [Comment 1]: Fixed
- [Comment 2]: Fixed

### ⚔️ Contested ([N] issues)
- [Comment 3]: Intentional - [reason]

### ⏭️ Deferred ([N] issues)
- [Comment 4]: Minor, will address later

All fixes pushed. Ready for merge."
```

### Step 7: Present Results

```
✅ All fixes complete.

### Fixed
- [N] CRITICAL
- [N] HIGH  
- [N] MEDIUM

### Contested
- [N] issues (threads left open)

### Resolved Threads
- ✅ [N] threads resolved

### Bot Training
- 👍 Added to [N] helpful comments
- 👎 Added to [N] wrong suggestions

---

⚠️ Merge the PR yourself when ready.
After merging, type: "[passcode]"
```

**STOP. Wait for merge passcode.**

→ On passcode → **Transition to State 7 (MERGE CHECK)**

---

## Decision Tree

```
Is this comment about a real bug/security/accessibility issue?
├── YES → Fix it (don't contest)
└── NO → Does it align with project patterns (AGENTS.md)?
    ├── YES → Consider fixing (low effort = fix)
    └── NO → Contest it
        └── Does the bot understand our intent?
            ├── YES → Maybe reconsider
            └── NO → Definitely contest
```

---

## Quick Reference: ghcli Commands

| Action | Command Reference |
|--------|-------------------|
| Fetch all comments | `gh api .../comments --paginate` |
| Get thread status | GraphQL `reviewThreads` query |
| Resolve thread | `resolveReviewThread` mutation |
| Add 👍 | `addReaction` with `THUMBS_UP` |
| Add 👎 | `addReaction` with `THUMBS_DOWN` |
| Reply to comment | `in_reply_to` parameter |

**See `ghcli-pr.md` for full command details.**
