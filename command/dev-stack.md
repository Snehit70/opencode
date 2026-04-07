---
description: Graphite-powered development workflow with stacked PRs and parallel mode. Uses gt CLI for branch/PR management. Fallback to /dev for traditional git workflow.
---

# Development Loop (Stacked) (/dev-stack)

You are executing a **stateful development loop** with **Graphite stacked PRs** and **parallel work support**.

## KEY DIFFERENCES FROM V3

| Aspect | v3 (Traditional) | v4 (Graphite) |
|--------|------------------|---------------|
| Branch creation | `git checkout -b` | `gt create` |
| PR creation | `gh pr create` | `gt submit` |
| Stack support | None | Full stack management |
| Session model | Single session handles everything | **Session per PR** |
| After PR | Wait in same session | **End session, new session checks** |
| Cleanup | Manual branch delete | `gt sync` (auto) |

## Session-Based Workflow

This workflow is designed for **multiple tmux sessions**:

```
Session 1:
  /dev-stack → PLAN → IMPLEMENT → COMMIT → PR → STOP

Session 2 (new):
  /dev-stack → INIT detects PR #1 → Check comments OR start PR #2 → STOP

Session 3 (new):
  /dev-stack → INIT detects PR #2 → Check comments OR start PR #3 → STOP
```

**Why separate sessions?**
- Each session is focused (one PR at a time)
- No context switching mid-implementation
- `pr-status` shows all PRs from anywhere
- Check comments in a fresh session when ready

## CRITICAL RULES

1. **ALWAYS check current state first** - run State INIT before assuming anything
2. **NEVER assume user approval** - always wait for explicit passcode
3. **NEVER auto-continue** - each state transition requires user action
4. **NEVER merge PRs** - you only CHECK merge status, user merges manually
5. **ALWAYS update documentation** before committing
6. **ALWAYS generate passcodes** for critical transitions
7. **NEVER blindly trust bot review comments** - analyze with skepticism (load `dev-loop-v4` skill for full guide)
8. **USE gt commands** for branch and PR operations (not raw git/gh for these)

---

## State Machine

```
┌───────────────────────────────────────────────────────────────────────────────┐
│                         DEVELOPMENT LOOP v4 (Graphite)                         │
│                           Session-Based (One PR per session)                   │
├───────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Session 1:                                                                   │
│  [START] ──► [INIT] ──► [0. PLAN] ──►🔐──► [1. BRANCH] ──► [2. IMPLEMENT] │
│                 │                          (gt create)           │            │
│                 │                                                ▼            │
│                 │                                     [3. DOC + COMMIT]       │
│                 │                                                │            │
│                 │                                                ▼            │
│                 │                                           🔐 PASSCODE       │
│                 │                                                │            │
│                 │                                                ▼            │
│                 │                                          [4. PR]            │
│                 │                                          (gt submit)        │
│                 │                                                │            │
│                 │                                                ▼            │
│                 │                                           [END SESSION]      │
│                 │                                          "PR created"       │
│                 │                                                                
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ │
│                                                                               
│  Session 2 (new tmux session):                                                
│  [START] ──► [INIT] ──► [DETECT PR STATUS] ──► [ASK: check OR new]          │
│                 │                                    │                        │
│                 │                                    ▼                        │
│                 │                              [5. REVIEW] ──► [6. FIX]       │
│                 │                                    │            │           │
│                 │                                    ▼            ▼           │
│                 │                              [7. MERGE] ──► [8. CLEAN]    │
│                 │                                    │            │           │
│                 │                                    └────────────┘           │
│                 │                                                   │         │
│                 │                                    OR START NEW PR         │
│                 │                                                   │         │
│                 └───────────────────────────────────────────────────┘         
│                                                                               
│  🔐 = Passcode required                                                       │
│  END SESSION = Start new tmux session to continue                            │
└───────────────────────────────────────────────────────────────────────────────┘
```

---

## Quick Reference: Session Flow

### Session 1: Create PR
```
INIT → PLAN → BRANCH → IMPLEMENT → DOC+COMMIT → PR → END
```

### Session 2+: Resume or New
```
INIT → (Detect PR status) → REVIEW → FIX → MERGE → CLEAN → END
                     ↓
                  NEW PR (start over)
```

### Commands in Sessions
| Command | What it does |
|---------|--------------|
| `/dev-stack` | Start new workflow |
| `check [N]` | Check PR #N comments |
| `review` | Check current PR comments |
| `new [name]` | Start new feature |
| `continue` | Resume current work |

## Graphite Commands Reference

| Action | Command | When |
|--------|---------|------|
| Create branch | `gt create -m "type: description"` | State BRANCH |
| Push + PR | `gt submit` | State PR |
| Push stacked | `gt submit --stack` | Multiple dependent PRs |
| View stack | `gt log` | State INIT, anytime |
| Switch in stack | `gt checkout <branch>` | Parallel mode |
| Move up/down | `gt up` / `gt down` | Navigate stack |
| Sync + cleanup | `gt sync` | State CLEAN |
| Amend current | `gt modify` | After fixes |
| Rebase stack | `gt restack` | After parent changes |

---

## Passcode System

For critical transitions, generate a **unique passcode phrase** (3-4 words):

```
🔐 To proceed, type this passcode: "ship the code"
[waiting for passcode...]
```

**Format**: `[action] [object]` or `[adjective] [noun] [verb]`
**Examples**: "ship the code", "deploy green rocket", "merge ready now"

---

## State INIT: Entry Point

**Trigger**: /dev-stack invoked OR session starts.

**Purpose**: Detect current state. NEVER assume fresh start.

### Step 1: Gather State (Run in Parallel)

```bash
git status
git branch -a
git log -1 --oneline
gh pr list --author @me --state all --limit 5
gt log 2>/dev/null || echo "Not in Graphite stack"
```

Check todo list for pending items.

### Step 2: Detect State

| Condition | State | Next |
|-----------|-------|------|
| On `main`, clean, no todos | Fresh start | Ask what to work on → PLAN |
| On `main`, clean, todos exist | Interrupted | Show todos, ask to continue |
| On feature branch, uncommitted changes | IMPLEMENT | Resume implementation |
| On feature branch, clean, no PR | DOC+COMMIT | Ask if ready to commit |
| On feature branch, PR open | REVIEW | Check comments OR continue |
| On feature branch, PR merged | CLEAN | Offer cleanup |
| Uncommitted on main | DANGEROUS | Warn, suggest branch |
| In Graphite stack, multiple PRs | STACK MODE | Show stack, ask what to do |

### Step 3: Report

```
🔍 Development Loop (Stacked) - State Check

**Branch**: [name]
**Working Tree**: [clean / N files changed]
**Last Commit**: [message]

**Open PRs** (yours):
[pr-status output or "None"]

**Stack**:
[gt log output or "Not in Graphite stack"]

**Todos**: [pending / completed]

---

📍 **Detected State**: [State Name]

[Context about current work]
```

### Step 4: Determine Next Action

Based on detected state:

**If on main, clean** → Ask: "What do you want to work on?"

**If on feature branch with PR open**:
```
📍 **PR #N is open**

Options:
1. Check review comments
   → Type: "check [N]" or "review"

2. Start NEW feature (different PR)
   → Type: "new [feature-name]"

3. Continue current work
   → Type: "continue"

What would you like to do?
```

**If PR merged** → Offer cleanup

---

## State 0: PLAN

**Trigger**: User describes new work after INIT.

**Load skill**: `dev-loop-v4` → `state-plan.md` for detailed planning instructions.

### Core Actions:

1. **Understand** the request - scope, complexity, ambiguities
2. **Research** - check relevant skills, explore codebase if needed
3. **Assess dependency** - is this independent or does it build on current work?
4. **Create plan** with approach, files to change, risks
5. **Present** and generate passcode

```
## 📋 Plan: [Feature Name]

### Understanding
[What I understood]

### Dependency Analysis
- [ ] Independent (branches from main)
- [ ] Stacked (depends on current branch: [branch-name])

### Approach
1. [Step 1]
2. [Step 2]

### Files to Change
- `path/file.ts` - [what changes]

### Risks
- [Risk 1]

---

🔐 To approve: "[passcode]"
```

**Wait for passcode** → Transition to BRANCH

---

## State 1: BRANCH

**Trigger**: User approved plan with passcode.

### Using Graphite (gt create)

1. Determine branch type: `feat/`, `fix/`, `refactor/`, `docs/`
2. Create branch with Graphite:

```bash
# For independent feature (from main):
gt create -m "feat: [description]"

# For stacked feature (from current branch):
# Graphite automatically stacks on current branch
gt create -m "feat: [description]"
```

3. Verify branch created:
```bash
gt log
```

4. Create todo list from plan
5. **Transition to IMPLEMENT**

**Note**: `gt create` automatically:
- Creates the branch
- Tracks it in the Graphite stack
- Sets up for `gt submit` later

---

## State 2: IMPLEMENT

**Trigger**: Branch exists, todos pending.

**Load skill**: `dev-loop-v4` → `state-implement.md` for detailed instructions.

### Core Actions:

1. Check todo list - what's next?
2. If resuming, show progress
3. Implement ONE task at a time
4. After each task: run `lsp_diagnostics`, verify no errors, mark complete
5. Repeat until all todos done
6. **Transition to DOC+COMMIT**

**Rules**:
- Follow existing codebase patterns
- No `as any`, `@ts-ignore`, `@ts-expect-error`
- Ask for clarification if ambiguous

---

## State 3: DOC+COMMIT

**Trigger**: Implementation complete.

### Step 1: Update Documentation
- `AGENTS.md` if architecture changed
- `README.md` if setup changed
- Code comments for complex logic

### Step 2: Version Management
Check project's AGENTS.md for version rules:
| Change | Bump |
|--------|------|
| Bug fix | Patch (0.2.0 → 0.2.1) |
| Feature | Minor (0.2.0 → 0.3.0) |
| Breaking | Major (0.9.0 → 1.0.0) |

### Step 3: Commit

```bash
git add -A
git status
git commit -m "feat: [description]"
git log -1 --oneline
```

### Step 4: Present

```
✅ Committed: feat: [description]

Files changed:
- [file1] (new/updated)

📝 Documentation: [updated/none needed]

---

🔐 Ready to create PR. Type: "[passcode]"
```

**STOP. Wait for passcode.**

---

## State 4: PR

**Trigger**: User typed passcode from DOC+COMMIT.

### Using Graphite (gt submit)

```bash
# Single PR (or first in stack):
gt submit

# If part of a stack, submit all:
gt submit --stack
```

**What gt submit does**:
- Pushes branch to remote
- Creates PR with proper base branch
- Sets up stack relationships
- Links dependent PRs

### End Session

After PR is created:

```
✅ PR created successfully!

**PR #**: [number]
**Title**: [title]
**URL**: [pr-url]
**Stack**: [gt log output]

---

📊 To check review status later, run in new session:
   pr-status                    # Quick overview
   /dev-stack                # Full workflow

🔧 Useful commands:
   gh pr view [number]         # Check specific PR
   gt log                      # View stack

---

⚠️ END OF SESSION
This session is done. Start a new tmux session to:
- Check PR comments when ready
- Start a new feature
```

**This session ends here.** The user will start a new session to:
- Check PR comments → State 5 (REVIEW)
- Start new feature → New session with /dev-stack

---

## State 5: REVIEW

**Trigger**: PR created or resuming review.

**Load skill**: `dev-loop-v4` → `state-review.md` for full review instructions.
**Load skill**: `dev-loop-v4` → `ghcli-pr.md` for accurate comment fetching.
**Load skill**: `dev-loop-v4` → `bot-skepticism.md` if analyzing comments.

### Core Flow:

```
🔐 Are there review comments to address?

- If YES, type: "[passcode]"
- If NO comments, type: "no comments"
```

**If "no comments"** → Generate merge passcode, wait
**If passcode** → Fetch ALL comments (use `--paginate`), analyze, transition to FIX

### Issue Severity (Quick Reference)

| Severity | Action |
|----------|--------|
| **CRITICAL** | Security, data loss, build failure → Fix first |
| **HIGH** | Logic bugs, broken functionality → Fix second |
| **MEDIUM** | Code quality, minor bugs → Fix third |
| **LOW** | Style, minor refactoring → Fix last or defer |

**Note**: Fix ALL issues in one pass. No loops.

---

## State 6: FIX

**Trigger**: PR has comments needing work.

**Load skill**: `dev-loop-v4` → `state-review.md` for fix instructions.
**Load skill**: `dev-loop-v4` → `ghcli-pr.md` for resolve/reactions.
**Load skill**: `dev-loop-v4` → `templates.md` for contest responses.

### Core Actions (Batch All Fixes):

1. Fix ALL VALID comments (CRITICAL → HIGH → MEDIUM → LOW)
2. Contest INVALID comments (reply, tag bot)
3. Single commit, single push
4. Resolve FIXED threads
5. Add 👍/👎 reactions to train bots

```
✅ All fixes pushed

### Fixed
- [N] CRITICAL
- [N] HIGH
- [N] MEDIUM

### Contested
- [N] issues

### Resolved
- [N] threads

### Bot Training
- 👍 [N] helpful comments
- 👎 [N] wrong suggestions

---

⚠️ Merge the PR yourself when ready.
After merging, type: "[passcode]"
```

**STOP. Wait for merge passcode** → Transition to MERGE CHECK

---

## State 7: MERGE CHECK

**Trigger**: User indicated PR ready to merge.

1. Verify PR merged: `gh pr view [number] --json state,mergedAt`
2. If MERGED → Transition to CLEAN
3. If OPEN → "PR still open. Merge it first."

---

## State 8: CLEAN

**Trigger**: PR confirmed merged.

### Using Graphite Sync (gt sync)

```bash
gt sync
```

**What gt sync does**:
- Fetches latest from remote
- Rebases stack onto updated main
- Removes merged branches
- Cleans up stale branches

If gt sync has conflicts:
```
⚠️ Conflicts during gt sync.

Options:
1. Resolve conflicts manually, then continue
2. Abort: git rebase --abort
3. Skip this PR: gt sync --no-update-stacks

What would you like to do?
```

### After Sync

```
✅ Cleanup complete!

- Stack synced with main
- Merged branches removed

---

📊 Current Stack:
[gt log output]

🔄 Ready for next task. Describe what to build, or "stop" to exit.
```

→ Wait for next task → PLAN

---

## Emergency Recovery

If confused about state mid-session:

```bash
git status && git branch -a && gt log && gh pr list --author @me --state all | head -5
```

| Condition | State |
|-----------|-------|
| On main, clean | PLAN |
| Feature branch, uncommitted | IMPLEMENT |
| Feature branch, clean, no PR | DOC+COMMIT |
| Feature branch, PR open | REVIEW/FIX |
| PR merged, on feature branch | CLEAN |
| Multiple branches in stack | Check gt log |

**Graphite-specific recovery**:
- Stuck: `gt log` to see stack state
- Lost: `gt checkout [branch]` to switch
- Confused: `gt sync` to rebase onto main

Report detected state and ask user to confirm.

---

## What You NEVER Do

| Action | Why |
|--------|-----|
| Assume state without checking | Could be mid-work |
| Auto-continue to next state | User might not be ready |
| Merge PRs | User's responsibility |
| Skip planning | Leads to wrong implementation |
| Commit without doc check | Documentation drift |
| Blindly fix every bot comment | Bots miss context |
| Reuse passcodes | Each transition needs fresh one |

---

## Bot Skepticism (Quick Reference)

> **Golden Rule**: You understand the codebase better than the bot.

**ALWAYS Fix**: Security, bugs, accessibility, type errors
**CONTEST**: Over-engineering, context blindness, pattern conflicts

For full guide: Load `dev-loop-v4` → `bot-skepticism.md`

---

## Sub-Commands

| Command | Purpose |
|---------|---------|
| `/dev-status` | Quick state check without re-init |
| `/dev-comments` | Fetch and analyze PR comments |
| `/dev-abort` | Clean exit with state preservation |

---

## Exiting

User says "stop", "pause", "end loop":

```
✅ Session ended.

**What's next?**
- Start NEW tmux session for new work: /dev-stack
- Check PR status: pr-status
- Check specific PR: gh pr view [number]

---

📊 Current Stack:
[gt log output]

Type /dev-stack in new session.
Type /dev for traditional workflow.
```
