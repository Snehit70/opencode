# States 7+8: MERGE & CLEAN - Deep Instructions

**Purpose**: Verify PR merged successfully and clean up branches.

---

## State 7: MERGE CHECK

### Entry Conditions

- User typed passcode indicating PR is merged (from State 5)
- OR resuming after PR was merged (from State INIT)

### Step 1: Verify PR Status

```bash
gh pr view [PR_NUMBER] --json state,mergedAt
```

### Step 2: Handle Status

| PR State | Response | Next Action |
|----------|----------|-------------|
| `MERGED` | Confirm and proceed | → State 8 (CLEAN) |
| `OPEN` | PR still open | Wait for user to merge |
| `CLOSED` (not merged) | PR closed without merge | Ask: start fresh? |

**If MERGED**:
```
✅ Confirmed: PR #[number] merged at [timestamp]

Proceeding to cleanup...
```
→ **Transition to State 8 (CLEAN)**

**If OPEN**:
```
⚠️ PR #[number] is still OPEN.

Please merge the PR yourself on GitHub, then type the passcode again: "[same-passcode]"
```
**STOP. Wait.**

**If CLOSED (not merged)**:
```
⚠️ PR #[number] was CLOSED without merging.

Options:
1. Reopen the PR
2. Abandon this work and start fresh
3. Create a new PR with the same changes

What would you like to do?
```

---

## State 8: CLEAN

### Entry Conditions

- PR confirmed merged (from State 7)
- OR user requests cleanup (from State INIT when PR merged but branch exists)

### Step 1: Switch to Main

```bash
git checkout main
```

### Step 2: Pull Latest

```bash
git pull origin main
```

This ensures local main has the merged changes.

### Step 3: Delete Local Feature Branch

```bash
git branch -d [feature-branch-name]
```

**Note**: Use `-d` (safe delete) not `-D` (force delete). If the branch wasn't merged, git will warn you.

### Step 4: Delete Remote Branch (if needed)

Some repositories auto-delete branches on merge. Check first:

```bash
git branch -r | grep [feature-branch-name]
```

If still exists:
```bash
git push origin --delete [feature-branch-name]
```

### Step 5: Verify Clean State

```bash
git branch -a
git status
```

Expected output:
- Only `main` branch locally
- Clean working tree
- No stale remote branches

### Step 6: Present Summary

```
✅ Cleanup complete!

- Switched to: main
- Pulled latest changes
- Deleted branch: [feature-branch-name]

---

🔄 Ready for next task.

Describe what you want to build/fix next, or type "stop" to end the loop.
```

### Step 7: Wait for Next Task

**If user describes new work** → **Transition to State 0 (PLAN)**
**If user says "stop"** → Exit loop with summary

---

## Session Summary (on exit)

When user ends the loop:

```
✅ Development loop ended.

## Session Summary

**Work Completed**:
- [Feature/fix 1]: PR #[number] merged
- [Feature/fix 2]: PR #[number] merged

**Stats**:
- PRs created: [count]
- PRs merged: [count]
- Review iterations: [total]

**Current State**:
- Branch: main
- Working tree: clean

---

Type /dev-loop-v3 to start again (will check state first).
```

---

## Cleanup Troubleshooting

### Branch Delete Fails

**Error**: "branch not fully merged"
```bash
# Check if branch changes are in main
git log main..[branch-name]

# If truly merged, force delete
git branch -D [branch-name]
```

### Remote Branch Already Gone

If `git push origin --delete` fails because branch doesn't exist:
```
Remote branch already deleted (likely auto-deleted on merge). ✓
```

### Uncommitted Changes on Main

If `git checkout main` fails due to uncommitted changes:
```
⚠️ Cannot switch to main - uncommitted changes exist.

Options:
1. Stash changes: git stash
2. Commit current changes first
3. Discard changes: git checkout -- .

What would you like to do?
```

### Merge Conflicts on Pull

If `git pull origin main` has conflicts:
```
⚠️ Merge conflict detected when pulling main.

This usually means another change was made to main after your PR.

Options:
1. Resolve conflicts manually
2. Reset to remote: git reset --hard origin/main

What would you like to do?
```

---

## Loop Continuation

After cleanup, the loop continues:

```
User: "Add user profile avatars"

[State INIT runs to detect current state]

🔍 Development Loop v3 - State Check

**Branch**: main
**Working Tree**: clean
**Last Commit**: feat: add dark mode toggle (#42)
**Open PRs**: 0

📍 **Detected State**: Fresh Start

Previous work (dark mode) complete and merged.
Ready for new task: "Add user profile avatars"

Proceeding to plan...

[State 0: PLAN begins]
```

**Important**: Even when continuing, ALWAYS run State INIT to verify state before planning.
