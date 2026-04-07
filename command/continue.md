---
description: Resume session - load context and show where you left off
---

Resume work by loading previous session context.

## Process

### Step 1: Gather Context

Check in parallel:
- Recent supermemory context (last session summary)
- Current todo list status
- Git status (uncommitted changes indicate active work)

### Step 2: Load Previous Session

```
supermemory(mode: "list", scope: "project", limit: 3)
```

Look for:
- Last handoff summary
- Recent conversation context
- Project-specific notes

### Step 3: Check Active Work

```bash
git status --short
git log --oneline -3
```

If uncommitted changes:
- These indicate active work in progress
- Note what files are being worked on

### Step 4: Generate Resume Summary

```
┌─────────────────────────────────────────────┐
│ SESSION RESUME                              │
├─────────────────────────────────────────────┤
│ Last Session: [date/topic]                  │
│                                             │
│ You were working on:                        │
│   [Brief description of last task]          │
│                                             │
│ Status:                                     │
│   ✓ [completed item]                        │
│   → [in-progress item]                      │
│   ○ [pending item]                          │
│                                             │
│ Uncommitted Changes:                        │
│   [list files with changes]                 │
│                                             │
│ Immediate Next Step:                        │
│   [What to do next]                         │
└─────────────────────────────────────────────┘
```

### Step 5: Suggest Continuation

Based on context, suggest:

```
Ready to continue?

1. Continue previous task: "[specific action]"
2. Check current state: /check
3. Commit current work: /commit
4. Generate handoff if switching tasks: /handoff
```

## Fallback

If no recent context found:
```
No recent session context found.

Current state:
- Branch: [branch]
- Changes: [N files modified]

What would you like to work on?
```

## Integration with /handoff

This command and /handoff work together:
- `/handoff` creates the summary for NEXT session
- `/continue` reads that summary to resume

Always check supermemory first for handoff documents.
