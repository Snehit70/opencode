# States 7+8: MERGE & CLEAN - Deep Instructions (Graphite)

**Purpose**: Verify PR merged successfully and clean up using Graphite.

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

Proceeding to cleanup with Graphite...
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

## State 8: CLEAN (with Graphite)

### Entry Conditions

- PR confirmed merged (from State 7)
- OR user requests cleanup (from State INIT when PR merged but branch exists)

### Using gt sync

Graphite handles the entire cleanup in one command:

```bash
gt sync
```

**What gt sync does**:
1. Fetches latest from all remotes
2. Rebases your stack onto updated main
3. Removes merged branches
4. Cleans up stale remote branches

### If gt sync Has Conflicts

```
⚠️ Conflicts during gt sync.

Conflict in: [file-path]

Options:
1. Resolve conflicts, then: git add [file] && gt sync --continue
2. Abort: git rebase --abort && gt sync --abort
3. Skip this PR: gt sync --no-update-stacks

What would you like to do?
```

### Manual Fallback (if gt sync fails)

```bash
# Switch to main
git checkout main
git pull origin main

# Remove the branch manually
git branch -d [feature-branch-name]
git push origin --delete [feature-branch-name]  # if not auto-deleted
```

### Verify Clean State

```bash
gt log
git status
```

Expected output:
- Stack shows remaining PRs (if any)
- Clean working tree

### Present Summary

```
✅ Cleanup complete!

- Stack synced with main
- Merged branches removed

---

📊 Current Stack:
[gt log output]

🔄 Ready for next task.

Describe what you want to build/fix next, or type "stop" to end the loop.
```

### Wait for Next Task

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
- Branch: main (or current in stack)
- Stack: [gt log summary]

---

Type /dev-loop-v4 to start again.
Type /dev-loop-v3 to switch to traditional workflow.
```

---

## Cleanup Troubleshooting

### gt sync Fails

**Error**: "No upstream configured"
```bash
# Check if branch exists
gt log

# Manual: push first
git push -u origin HEAD
gt sync
```

### Branch Delete Fails in Manual Mode

**Error**: "branch not fully merged"
```bash
# Check if branch changes are in main
git log main..[branch-name]

# If truly merged, force delete
git branch -D [branch-name]
```

### Uncommitted Changes

If `gt sync` fails due to uncommitted changes:
```
⚠️ Cannot sync - uncommitted changes exist.

Options:
1. Stash: git stash
2. Commit: git add -A && git commit -m "wip"
3. Discard: git checkout -- .

What would you like to do?
```

### Merge Conflicts During Sync

If `gt sync` has conflicts:
```
⚠️ Merge conflict detected.

This means another change was made to main that conflicts with your stack.

Options:
1. Resolve manually: fix conflicts, git add, gt sync --continue
2. Abort: git rebase --abort && gt sync --abort
3. Partial sync: gt sync --no-update-stacks

Recommend: Resolve conflicts - they're usually simple.
```

---

## Loop Continuation

After cleanup, the loop continues:

```
User: "Add user profile avatars"

[State INIT runs to detect current state]

🔍 Development Loop v4 - State Check

**Branch**: main
**Working Tree**: clean
**Stack**: [gt log output]
**Open PRs**: 0

📍 **Detected State**: Fresh Start

Previous work complete and merged.
Stack is clean.

Ready for new task: "Add user profile avatars"

Proceeding to plan...

[State 0: PLAN begins]
```

**Important**: Even when continuing, ALWAYS run State INIT to verify state before planning.
