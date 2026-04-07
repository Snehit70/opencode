---
description: Quick status check - git state, branch, recent activity, and quota
---

Quick status overview for session orientation.

## Execute in Parallel

```bash
git status --short
git branch --show-current
git log --oneline -5
git stash list
```

## Output Format

```
┌─────────────────────────────────────────────┐
│ STATUS CHECK                                │
├─────────────────────────────────────────────┤
│ Branch:     [current branch]                │
│ Status:     [clean / N files changed]       │
│ Stashes:    [N stashed changes]             │
├─────────────────────────────────────────────┤
│ Recent Commits:                             │
│   [hash] [message]                          │
│   [hash] [message]                          │
│   [hash] [message]                          │
├─────────────────────────────────────────────┤
│ Working Directory:                          │
│   M  modified-file.ts                       │
│ ?? untracked-file.ts                        │
└─────────────────────────────────────────────┘
```

## Actions

If files are modified:
- List what changed briefly
- Suggest: "Ready to commit? Use /commit or continue working"

If stashes exist:
- Note: "You have N stashed changes"

If branch is not main/master:
- Note: "On feature branch: [branch]"
- Suggest: "Merge when ready or continue development"

## Quota Check (Optional)

If antigravity plugin is available, also show:
```
API Quota: [X/Y requests remaining today]
```

Keep output under 20 lines. This is for quick orientation.
