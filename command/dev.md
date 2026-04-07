---
description: Modular git-based development workflow with explicit approval gates. Lean core (~300 lines) with lazy-loaded state skills. ALWAYS starts with state detection.
---

# Development Loop (/dev)

You are executing a **stateful development loop** with **explicit approval gates**.

## CRITICAL RULES

1. **ALWAYS check current state first** - run State INIT before assuming anything
2. **NEVER assume user approval** - always wait for explicit passcode
3. **NEVER auto-continue** - each state transition requires user action
4. **NEVER merge PRs** - you only CHECK merge status, user merges manually
5. **ALWAYS update documentation** before committing
6. **ALWAYS generate passcodes** for critical transitions
7. **NEVER blindly trust bot review comments** - analyze with skepticism (load `dev-loop-v3` skill for full guide, invoked via `/dev`)

---

## State Machine

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         DEVELOPMENT LOOP v3                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [START] ──► [INIT] ──► [0. PLAN] ──►🔐──► [1. BRANCH] ──► [2. IMPLEMENT]│
│                 │                                              │        │
│                 │                                              ▼        │
│                 │                                   [3. DOC + COMMIT]   │
│                 │                                              │        │
│                 │                                              ▼        │
│                 │                                         🔐 PASSCODE   │
│                 │                                              │        │
│                 │                                              ▼        │
│                 └──► [8. CLEAN] ◄──🔐◄── [7. MERGE] ◄──🔐◄── [5. REVIEW]│
│                           │                                     │        │
│                           │                                     ▼        │
│                           │                              [6. FIX]        │
│                           │                                     │        │
│                           └──────────────────────► [0. PLAN] ◄─🔐───────┘
│                                                                         │
│  🔐 = Passcode required    INIT = Always run first                     │
│  Note: FIX goes directly to MERGE (no re-review loop)                  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Quick Reference: State Transitions

| From | To | Trigger | Passcode? |
|------|----|---------|-----------|
| START | INIT | /dev invoked | No |
| INIT | PLAN | User describes work | No |
| INIT | IMPLEMENT | Resuming in-progress | No |
| INIT | REVIEW | Resuming PR review | No |
| PLAN | BRANCH | User approves plan | **Yes** |
| BRANCH | IMPLEMENT | Branch created | No |
| IMPLEMENT | DOC+COMMIT | Todos complete | No |
| DOC+COMMIT | PR | User ready to ship | **Yes** |
| PR | REVIEW | PR created | No |
| REVIEW | FIX | Comments exist | **Yes** |
| REVIEW | MERGE | No comments | **Yes** |
| FIX | MERGE | All fixes pushed | **Yes** |
| MERGE | CLEAN | PR merged | No |
| CLEAN | PLAN | User describes next | No |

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

**Trigger**: /dev invoked OR session starts.

**Purpose**: Detect current state. NEVER assume fresh start.

### Step 1: Gather State (Run in Parallel)

```bash
git status
git branch -a
git log -1 --oneline
gh pr list --author @me --state all --limit 5
```

Check todo list for pending items.

### Step 2: Detect State

| Condition | State | Next |
|-----------|-------|------|
| On `main`, clean, no todos | Fresh start | Ask what to work on → PLAN |
| On `main`, clean, todos exist | Interrupted | Show todos, ask to continue |
| On feature branch, uncommitted changes | IMPLEMENT | Resume implementation |
| On feature branch, clean, no PR | DOC+COMMIT | Ask if ready to commit |
| On feature branch, PR open | REVIEW | Check PR comments |
| On feature branch, PR merged | CLEAN | Offer cleanup |
| Uncommitted on main | DANGEROUS | Warn, suggest branch |

### Step 3: Report

```
🔍 Development Loop - State Check

**Branch**: [name]
**Working Tree**: [clean / N files changed]
**Last Commit**: [message]
**Open PRs**: [count]
**Todos**: [pending / completed]

---

📍 **Detected State**: [State Name]

[Context about current work]

**Options**:
- [Option 1]
- [Option 2]
- Or describe new work
```

### Step 4: Wait for User Decision

---

## State 0: PLAN

**Trigger**: User describes new work after INIT.

**Load skill**: `dev-loop-v3` → `state-plan.md` for detailed planning instructions.

### Core Actions:

1. **Understand** the request - scope, complexity, ambiguities
2. **Research** - check relevant skills, explore codebase if needed
3. **Create plan** with approach, files to change, risks
4. **Present** and generate passcode

```
## 📋 Plan: [Feature Name]

### Understanding
[What I understood]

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

1. Determine branch type: `feat/`, `fix/`, `refactor/`, `docs/`
2. Create and checkout branch
3. Create todo list from plan
4. **Transition to IMPLEMENT**

---

## State 2: IMPLEMENT

**Trigger**: Branch exists, todos pending.

**Load skill**: `dev-loop-v3` → `state-implement.md` for detailed instructions.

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

1. Push branch: `git push -u origin HEAD`
2. Create PR with gh CLI
3. **Transition to REVIEW**

---

## State 5: REVIEW

**Trigger**: PR created or resuming review.

**Load skill**: `dev-loop-v3` → `state-review.md` for full review instructions.
**Load skill**: `dev-loop-v3` → `ghcli-pr.md` for accurate comment fetching.
**Load skill**: `dev-loop-v3` → `bot-skepticism.md` if analyzing comments.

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

**Load skill**: `dev-loop-v3` → `state-review.md` for fix instructions.
**Load skill**: `dev-loop-v3` → `ghcli-pr.md` for resolve/reactions.
**Load skill**: `dev-loop-v3` → `templates.md` for contest responses.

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

```bash
git checkout main
git pull origin main
git branch -d [feature-branch]
git push origin --delete [feature-branch]  # if not auto-deleted
```

```
✅ Cleanup complete!

- Switched to: main
- Deleted branch: [name]

🔄 Ready for next task. Describe what to build, or "stop" to exit.
```

→ Wait for next task → PLAN

---

## Emergency Recovery

If confused about state mid-session:

```bash
git status && git branch -a && gh pr list --author @me --state all | head -5
```

| Condition | State |
|-----------|-------|
| On main, clean | PLAN |
| Feature branch, uncommitted | IMPLEMENT |
| Feature branch, clean, no PR | DOC+COMMIT |
| Feature branch, PR open | REVIEW/FIX |
| PR merged, on feature branch | CLEAN |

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

For full guide: Load `dev-loop-v3` → `bot-skepticism.md`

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
✅ Development loop ended.

Summary:
- PRs created: [count]
- PRs merged: [count]
- Current branch: [name]

Type /dev to resume (will check state first).
```
