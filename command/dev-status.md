---
description: Quick dev state check without full re-initialization. Shows current branch, state, pending passcode, and PR status.
---

# Dev Status (/dev-status)

Quick status check for dev loop. Does NOT run full state detection.

## Actions

### Step 1: Gather Quick Info

```bash
# Current branch
git branch --show-current

# Working tree status
git status --short

# Last commit
git log -1 --oneline

# Check for open PRs on current branch
gh pr list --head $(git branch --show-current) --state open --json number,url,title --limit 1
```

### Step 2: Infer State

| Branch | Working Tree | PR Exists | Likely State |
|--------|--------------|-----------|--------------|
| main | clean | no | Ready for /dev |
| main | changes | no | ⚠️ Uncommitted on main |
| feature | changes | no | IMPLEMENT |
| feature | clean | no | DOC+COMMIT |
| feature | clean | yes | REVIEW |

### Step 3: Output

```
📍 **Dev Status**

**Branch**: [branch-name]
**Working Tree**: [clean / N files changed]
**Last Commit**: [message]
**PR**: [#number - title / none]

**Inferred State**: [State name]

**Quick Actions**:
- /dev → Full state detection and continue
- /dev-comments → Check PR comments
- /dev-abort → Clean exit
```

## Notes

- This is a lightweight check, not a full state transition
- Use /dev to actually continue the workflow
- Does not modify any state or create passcodes
