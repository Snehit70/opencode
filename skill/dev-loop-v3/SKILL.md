---
name: dev-loop-v3
description: Modular development loop state skills. Load specific state files for deep instructions on planning, implementation, review, and merge workflows. Use when executing /dev-loop-v3 command and entering specific states.
version: 1.0.0
tags: [workflow, git, development, state-machine]
---

# Dev-Loop v3 Skills

This skill provides **lazy-loaded deep instructions** for the `/dev-loop-v3` command. Load specific files based on current state.

## Available Skills

| File | When to Load | Purpose |
|------|--------------|---------|
| `state-plan.md` | State 0: PLAN | Detailed planning instructions, skill recommendations |
| `state-implement.md` | State 2: IMPLEMENT | Implementation patterns, LSP usage, task management |
| `state-review.md` | States 5+6: REVIEW/FIX | PR review, comment analysis, severity classification |
| `state-merge.md` | States 7+8: MERGE/CLEAN | Merge verification, cleanup procedures |
| `ghcli-pr.md` | Fetching/analyzing PR comments | Accurate comment fetching, resolve threads, reactions |
| `bot-skepticism.md` | Analyzing PR comments | Full guide on contesting bot suggestions |
| `examples.md` | User requests examples | Complete workflow example flows |
| `templates.md` | Writing PR/contest responses | PR body templates, contest response templates |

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
       ↑                                                                    │
       └────────────────────────────────────────────────────────────────────┘
```

## Core Principles

1. **Single-responsibility states** - Each state has one clear goal
2. **Explicit approval gates** - Passcodes prevent assumptions
3. **Bot skepticism** - Never blindly trust automated reviewers
4. **Iteration limits** - Max 3 review rounds before escalation
5. **Severity classification** - CRITICAL > HIGH > MEDIUM > LOW
