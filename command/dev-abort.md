---
description: Clean exit from dev loop with state preservation. Saves progress and provides summary.
---

# Dev Abort (/dev-abort)

Cleanly exit the dev loop, preserving current state for later resumption.

## Actions

### Step 1: Gather State Snapshot

```bash
git status
git branch --show-current
gh pr list --head $(git branch --show-current) --state all --limit 1
```

### Step 2: Save State (if work in progress)

If on feature branch with uncommitted changes:
```bash
# Note: We don't stash automatically - inform user instead
```

### Step 3: Output Summary

```
🛑 **Dev Loop Aborted**

## Session State Preserved

**Branch**: [branch-name]
**Working Tree**: [clean / N files changed]
**Last Commit**: [message]
**PR Status**: [open/merged/none]
**Todos**: [pending count]

## Resumption

When ready to continue:
```
/dev
```

The INIT state will detect your current position and resume.

## Current Work (for reference)

[If uncommitted changes exist]
**Uncommitted files**:
- [file1]
- [file2]

These are preserved. Stash or commit them before resuming if needed.

[If PR exists]
**Open PR**: [#number - title]
- URL: [link]

---

Session ended cleanly. No state was lost.
```

## What This Does NOT Do

- Does NOT stash changes (user decides)
- Does NOT switch branches
- Does NOT close PRs
- Does NOT delete anything

## Notes

- All work is preserved
- /dev will detect and resume from current state
- Use this instead of just saying "stop" when you want a clean exit
