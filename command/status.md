---
description: Shows detailed status of all projects and goals
---

# Status - All Projects & Goals

Run this to get full overview of current state.

## Step 1: Gather Data

Read all these files in parallel:
- `STATE.md`
- `state/goals/short-term.md`
- `state/goals/immediate.md`
- `state/projects/active/*.md`

## Step 2: Display Status

```
# Status - {Date}

## Current Focus
{From STATE.md}

---

## Semester Goals (6 months)

| Goal | Status | Progress |
|------|--------|----------|
{From state/goals/short-term.md}

---

## This Month

| Date | Deadline/Event | Source |
|------|---------------|--------|
{From state/goals/immediate.md}

---

## Active Projects

| Project | Priority | Status | Next Action |
|---------|----------|--------|-------------|
{From state/projects/active/*.md}

---

## Today's Tasks

| Time | Task | Status |
|------|------|--------|
{From today's daily file}

---

## Session Log (Recent)

| Date | Notes |
|------|-------|
{Last 3 entries from STATE.md}
```

---

**Be concise. Use tables. Don't duplicate long text.**
