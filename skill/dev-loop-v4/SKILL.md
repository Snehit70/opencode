---
name: dev-loop-v4
description: Graphite-powered development loop with stacked PRs. Load state files for planning, implementation, review, and merge with gt CLI commands. Use when executing /dev-loop-v4 command.
version: 1.0.0
tags: [workflow, git, graphite, stacked-prs, development, state-machine]
---

# Dev-Loop v4 Skills (Graphite)

This skill provides **lazy-loaded deep instructions** for the `/dev-loop-v4` command. Uses Graphite CLI for branch/PR management.

## Key Differences from v3

| Aspect | v3 | v4 |
|--------|----|----|
| Branch | `git checkout -b` | `gt create` |
| PR | `gh pr create` | `gt submit` |
| Stack | None | Full support |
| Parallel | Wait for review | Stack next feature |

## Available Skills

| File | When to Load | Purpose |
|------|--------------|---------|
| `state-plan.md` | State 0: PLAN | Planning with dependency analysis |
| `state-implement.md` | State 2: IMPLEMENT | Implementation patterns |
| `state-review.md` | States 5+6: REVIEW/FIX | PR review, comment analysis |
| `state-merge.md` | States 7+8: MERGE/CLEAN | Merge check with gt sync |
| `ghcli-pr.md` | Fetching PR comments | Accurate comment fetching |
| `bot-skepticism.md` | Analyzing comments | Contest guide for bot reviews |
| `examples.md` | User requests examples | Workflow examples |
| `templates.md` | Writing responses | PR and contest templates |

## Loading Instructions

When entering a state, load the relevant skill files:

```
State 0 (PLAN) → Load: state-plan.md
State 2 (IMPLEMENT) → Load: state-implement.md  
State 5/6 (REVIEW/FIX) → Load: state-review.md + ghcli-pr.md + bot-skepticism.md
State 7/8 (MERGE/CLEAN) → Load: state-merge.md
```

## Quick State Reference

```
INIT → PLAN → BRANCH → IMPLEMENT → DOC+COMMIT → PR → REVIEW ⟷ FIX → MERGE → CLEAN
       ↑                           ↑                                      │
       │                           └───────── PARALLEL (stack next) ─────┘
       └────────────────────────────────────────────────────────────────────┘
```

## Core Principles

1. **Single-responsibility states** - Each state has one clear goal
2. **Explicit approval gates** - Passcodes prevent assumptions
3. **Bot skepticism** - Never blindly trust automated reviewers
4. **Iteration limits** - Max 3 review rounds before escalation
5. **Severity classification** - CRITICAL > HIGH > MEDIUM > LOW
6. **Parallel mode** - Don't wait for review, stack next feature
