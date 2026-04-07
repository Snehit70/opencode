# Dev-Loop v3 Examples

Complete workflow examples demonstrating the dev-loop in action.

---

## Example 1: Fresh Start - Happy Path

A clean run from start to merge with no issues.

```
User: /dev-loop-v3

─────────────────────────────────────────────────────
[State INIT: INITIALIZATION]
─────────────────────────────────────────────────────

🔍 Development Loop v3 - State Check

**Branch**: main
**Working Tree**: clean
**Last Commit**: chore: update dependencies
**Open PRs**: 0
**Todos**: empty

---

📍 **Detected State**: Fresh Start

Ready for new work.

**Options**:
- Describe what you want to build/fix
- Type "stop" to exit

─────────────────────────────────────────────────────

User: Add a loading spinner to the dashboard

─────────────────────────────────────────────────────
[State 0: PLAN]
─────────────────────────────────────────────────────

## 📋 Plan: Dashboard Loading Spinner

### Understanding
Add visual loading feedback to dashboard while data fetches.

### Approach
1. Create Spinner component with CSS animation
2. Add loading state to dashboard data hook
3. Show spinner conditionally during fetch
4. Add aria-label for accessibility

### Files to Change
- `src/components/ui/Spinner.tsx` - new component
- `src/components/ui/Spinner.css` - spinner styles
- `src/pages/Dashboard.tsx` - integrate spinner

### Skills to Use
- creative-frontend: UI component design

### Risks
- Spinner might flash briefly on fast connections

---

🔐 To approve this plan, type: "spin it up"

─────────────────────────────────────────────────────

User: spin it up

─────────────────────────────────────────────────────
[State 1: BRANCH]
─────────────────────────────────────────────────────

✅ Branch created: feat/dashboard-spinner

Creating todos from plan...

─────────────────────────────────────────────────────
[State 2: IMPLEMENT]
─────────────────────────────────────────────────────

📋 Implementation Progress

Todo 1: Create Spinner component
→ Created src/components/ui/Spinner.tsx
→ Created src/components/ui/Spinner.css
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 2: Add loading state to dashboard
→ Modified src/pages/Dashboard.tsx
→ Added isLoading state and conditional render
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 3: Add accessibility
→ Added aria-label="Loading" to Spinner
→ lsp_diagnostics: clean ✓
→ Marked complete

All todos complete.

─────────────────────────────────────────────────────
[State 3: DOC + COMMIT]
─────────────────────────────────────────────────────

📝 Documentation check:
- [x] No architecture changes (AGENTS.md unchanged)
- [x] No setup changes (README unchanged)
- [x] Added JSDoc to Spinner component

✅ Committed: feat: add loading spinner to dashboard

Files changed:
- src/components/ui/Spinner.tsx (new)
- src/components/ui/Spinner.css (new)
- src/pages/Dashboard.tsx (modified)

---

🔐 Ready to create PR. Type: "ship the spinner"

─────────────────────────────────────────────────────

User: ship the spinner

─────────────────────────────────────────────────────
[State 4: PR]
─────────────────────────────────────────────────────

✅ PR #67 created: https://github.com/user/repo/pull/67

─────────────────────────────────────────────────────
[State 5: REVIEW]
─────────────────────────────────────────────────────

🔐 Are there review comments to address?

- If YES, type: "check comments"
- If NO comments or ready to merge, type: "no comments"

─────────────────────────────────────────────────────

User: no comments

─────────────────────────────────────────────────────

✅ No blocking review comments.

PR Status: Ready for merge

---

⚠️ IMPORTANT: Merge the PR yourself when ready.
After merging, type: "merged clean"

─────────────────────────────────────────────────────

User: *merges PR on GitHub*
User: merged clean

─────────────────────────────────────────────────────
[State 7: MERGE CHECK]
─────────────────────────────────────────────────────

✅ Confirmed: PR #67 merged at 2026-02-23T10:30:00Z

─────────────────────────────────────────────────────
[State 8: CLEAN]
─────────────────────────────────────────────────────

✅ Cleanup complete!

- Switched to: main
- Pulled latest changes
- Deleted branch: feat/dashboard-spinner

---

🔄 Ready for next task.

Describe what to build next, or "stop" to exit.

─────────────────────────────────────────────────────

User: stop

─────────────────────────────────────────────────────

✅ Development loop ended.

## Session Summary

**Work Completed**:
- Dashboard loading spinner: PR #67 merged

**Stats**:
- PRs created: 1
- PRs merged: 1
- Review iterations: 0

**Current State**:
- Branch: main
- Working tree: clean

Type /dev-loop-v3 to start again.
```

---

## Example 2: Resuming Work In Progress

Session interrupted mid-implementation, then resumed.

```
User: /dev-loop-v3

─────────────────────────────────────────────────────
[State INIT: INITIALIZATION]
─────────────────────────────────────────────────────

🔍 Development Loop v3 - State Check

**Branch**: feat/user-profile
**Working Tree**: 2 files changed (not committed)
**Last Commit**: feat: add user profile skeleton
**Open PRs**: 0
**Todos**: 3 pending, 2 completed

---

📍 **Detected State**: Implementation In Progress (State 2)

You're in the middle of implementing user profile feature.

**Completed**:
- [x] Create UserProfile component
- [x] Add profile route

**Pending**:
- [ ] Add profile image upload
- [ ] Implement bio editing
- [ ] Add save button handler

**Options**:
- Continue implementation (resume from next todo)
- Commit current changes now
- Abandon this work and start fresh

─────────────────────────────────────────────────────

User: continue

─────────────────────────────────────────────────────
[State 2: IMPLEMENT - Resuming]
─────────────────────────────────────────────────────

📋 Resuming implementation...

Next todo: Add profile image upload

Todo 3: Add profile image upload
→ Created ImageUpload component
→ Integrated with UserProfile
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 4: Implement bio editing
→ Added textarea with character count
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 5: Add save button handler
→ Connected to API endpoint
→ Added loading state
→ lsp_diagnostics: clean ✓
→ Marked complete

All todos complete.

─────────────────────────────────────────────────────
[State 3: DOC + COMMIT]
─────────────────────────────────────────────────────

[continues as normal...]
```

---

## Example 3: PR with Bot Comments to Fix and Contest

Handling mixed feedback from automated reviewers.

```
[State 5: REVIEW]

🔐 Are there review comments to address?

- If YES, type: "review comments"
- If NO, type: "no comments"

─────────────────────────────────────────────────────

User: review comments

─────────────────────────────────────────────────────
[Fetching and analyzing comments...]
─────────────────────────────────────────────────────

## 📋 PR Review Comments Analysis

### ✅ Valid - Will Fix
1. `src/components/UserCard.tsx:24` - Missing null check
   Severity: HIGH
   → Plan: Add optional chaining for user.avatar

2. `src/components/UserCard.tsx:31` - Missing aria-label
   Severity: HIGH
   → Plan: Add aria-label to avatar image

### ⚔️ Contesting - Bot Misunderstood
1. `src/utils/format.ts:12` - "Unused function formatDate"
   → Why wrong: This is scaffolding for analytics feature (PR #48)
   → Response: Will tag @greptile-apps with explanation

2. `src/types/user.ts:5` - "Add interface for UserProps"
   → Why wrong: Per AGENTS.md, we use type aliases for simple types
   → Response: Reference project conventions

### 🤷 Minor - User Decides
1. `src/components/UserCard.tsx:8` - "Consider using const instead of let"
   Effort: Low
   → Recommendation: Fix (quick change)

---

**Summary**:
- Fixing: 3 issues (2 HIGH, 1 minor)
- Contesting: 2 issues
- Total: 5 comments analyzed

💡 **Train Greptile**: Add 👍/👎 reactions on GitHub

---

Proceeding with fixes and contest responses...

─────────────────────────────────────────────────────
[State 6: FIX]
─────────────────────────────────────────────────────

Fixing HIGH priority issues first...

1. `UserCard.tsx:24` - Missing null check
   → Added: user?.avatar
   → lsp_diagnostics: clean ✓

2. `UserCard.tsx:31` - Missing aria-label
   → Added: aria-label={`Avatar for ${user.name}`}
   → lsp_diagnostics: clean ✓

3. `UserCard.tsx:8` - const vs let
   → Changed to const
   → lsp_diagnostics: clean ✓

Preparing contest responses...

1. `format.ts:12` - Unused function
   → Posting response tagging @greptile-apps

2. `types/user.ts:5` - Interface suggestion
   → Posting response with AGENTS.md reference

Committing and pushing...

✅ Committed: fix: address review feedback
✅ Pushed to origin

Resolving fixed threads...
→ Resolved: UserCard.tsx:24
→ Resolved: UserCard.tsx:31
→ Resolved: UserCard.tsx:8
→ Left unresolved: format.ts:12 (contested)
→ Left unresolved: types/user.ts:5 (contested)

─────────────────────────────────────────────────────

✅ Fixes pushed and PR updated.

### Changes Made
- Added null check for user.avatar
- Added aria-label to avatar image
- Changed let to const

### Conversations Resolved
- ✅ UserCard.tsx:24 - Resolved
- ✅ UserCard.tsx:31 - Resolved
- ✅ UserCard.tsx:8 - Resolved

### Responses Posted (Unresolved)
- ⚔️ format.ts:12 - Contested: scaffolding for #48
- ⚔️ types/user.ts:5 - Contested: AGENTS.md convention

---

💡 Add 👍/👎 reactions to teach Greptile

🔐 Confirm fixes complete. Type: "fixes done"

─────────────────────────────────────────────────────

User: fixes done

─────────────────────────────────────────────────────
[State 5: REVIEW - Re-checking]
─────────────────────────────────────────────────────

Checking for new comments...

No new comments found.

✅ All issues addressed.

---

⚠️ Merge the PR yourself when ready.
After merging, type: "all merged"
```

---

## Example 4: Dangerous State Recovery

Uncommitted changes on main branch.

```
User: /dev-loop-v3

─────────────────────────────────────────────────────
[State INIT: INITIALIZATION]
─────────────────────────────────────────────────────

🔍 Development Loop v3 - State Check

**Branch**: main
**Working Tree**: 3 files changed (not committed)
**Last Commit**: fix: resolve auth bug
**Open PRs**: 0
**Todos**: empty

---

⚠️ **Detected State**: DANGEROUS - Uncommitted changes on main

You have uncommitted changes directly on main branch.
This violates our workflow.

**Changed files**:
- src/config.ts
- src/utils/api.ts
- package.json

**Options**:
1. Create feature branch and move changes there (recommended)
2. Stash changes and start fresh
3. Review changes and decide

─────────────────────────────────────────────────────

User: 1

─────────────────────────────────────────────────────

Creating branch from current state...

✅ Created branch: feat/wip-changes
✅ Switched to: feat/wip-changes

Your changes are now on a feature branch.

**Options**:
- Continue with these changes → Describe the feature
- Review what's changed: git diff
- Start planning → Describe what you're building

─────────────────────────────────────────────────────

User: I was adding API retry logic

─────────────────────────────────────────────────────
[State 0: PLAN]
─────────────────────────────────────────────────────

## 📋 Plan: API Retry Logic

### Understanding
Add retry logic to API calls for resilience.

### Existing Changes Detected
You already have changes in:
- src/config.ts
- src/utils/api.ts
- package.json

### Approach (incorporating existing work)
1. Review current changes
2. Complete retry implementation
3. Add exponential backoff
4. Add tests

[continues normally...]
```

---

## Example 5: Using Sub-Commands

Quick status check without full re-initialization.

```
User: /dev-loop-status

─────────────────────────────────────────────────────

📍 **Dev-Loop Status**

**Branch**: feat/auth-improvements
**State**: REVIEW (waiting for merge confirmation)
**Pending Passcode**: "merge ready"
**PR**: #72 - https://github.com/user/repo/pull/72
**Todos**: All complete

**Last Action**: Fixes pushed, waiting for user to merge

**Quick Actions**:
- Type "merge ready" to confirm PR merged
- Type /dev-loop-comments to re-check comments
- Type /dev-loop-abort to exit cleanly
```
