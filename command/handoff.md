---
description: Generate session handoff summary for continuation in future sessions
---

Create a comprehensive session handoff summary for seamless continuation.

## Context Gathering

Run in parallel:
```bash
git status
git log --oneline -5
git branch -a
```

Also check:
- Current todo list (todoread if available)
- Recent supermemory context

---

## Output Format

```markdown
# Session Handoff — [YYYY-MM-DD HH:MM]

## Project Goal
[1-2 sentences describing the overall objective. Why are we here?]

## Current State
**Branch**: [branch name]
**Last Commit**: [hash] - [message]
**Working Tree**: [clean / N files changed]
**Progress**: [X/Y tasks complete (Z%)]

## Completed This Session
- [x] [Task description] (verified ✓)
- [x] [Task description] (verified ✓)

## In Progress
- [ ] [Task description] — [specific status, e.g., "70% done, recommendations section remaining"]
  - Done: [what's complete within this task]
  - Remaining: [what's left]

## Not Started
- [ ] [Task description]
- [ ] [Task description]

## Blocked
- [ ] [Task description] — BLOCKED BY: [specific blocker with owner/source]
  - Impact: [how bad is it]
  - Plan: [what to do about it]

---

## Decisions Made
**CRITICAL: These decisions are settled. Do not revisit without explicit user request.**

1. **[Decision Title]**
   - What: [what was decided]
   - Why: [rationale]
   - Alternatives Rejected: [option A (reason), option B (reason)]
   - When: [session number or date]

2. **[Decision Title]**
   - What: [what was decided]
   - Why: [rationale]
   - Alternatives Rejected: [options and reasons]
   - When: [session number or date]

## Do Not Revisit
The following topics have been explicitly considered and settled:
- [Topic 1]: [decision made, do not re-explore]
- [Topic 2]: [decision made, do not re-explore]

## Constraints
These constraints are non-negotiable:
- [Constraint 1: e.g., "Must use Bun, not npm"]
- [Constraint 2: e.g., "No external API keys in code"]
- [Constraint 3: e.g., "Follow AGENTS.md patterns strictly"]

## Known Issues
- **Issue**: [what's broken/concerning]
  - Impact: [how it affects the project]
  - Plan: [what to do about it]
  - Status: [open / investigating / workaround in place]

## Files Modified
| File | Change |
|------|--------|
| `path/to/file1` | [what changed] |
| `path/to/file2` | [what changed] |

---

## Immediate Next Step
**DO THIS FIRST in next session:**
> [Specific action to take immediately]

Followed by:
1. [Next action]
2. [Next action]

---

## Quick Resume
Copy this to start the next session:

```
Continuing from previous session. 

Project: [project name]
Last state: [brief status]

Immediate task: [specific next step]

Constraints to remember:
- [key constraint 1]
- [key constraint 2]

Do NOT revisit these decisions:
- [settled topic 1]
- [settled topic 2]
```

---

## Session Log Entry
### Session [N] ([Date])
- Started: [time]
- Ended: [time]
- Checkpoint: [what was saved/committed]
- Summary: [1-2 sentences of what happened]
```

---

## Post-Generation Actions

1. **Verify the handoff**:
   - Read through and confirm accuracy
   - Check that "Decisions Made" captures rationale, not just outcome
   - Ensure "Do Not Revisit" section exists if any decisions were made

2. **Save checkpoint** (if not already done):
   - Commit work with descriptive message
   - Note commit hash in handoff

3. **Persist to memory**:
   ```
   supermemory(mode: "add", content: "[handoff summary]", type: "conversation", scope: "project")
   ```

---

## Important Notes

**Why "Do Not Revisit" matters:**
Models naturally explore alternatives. Without explicit "do not revisit" instructions, the next session may:
- Re-suggest rejected approaches
- Re-open settled debates
- Waste time on already-considered options

**Decision Quality Check:**
Each decision should include:
- What was decided (the outcome)
- Why (the rationale at decision time)
- Alternatives rejected (with reasons)
- When (so you can trace back if needed)

This prevents "decision amnesia" where you forget why you made a choice.