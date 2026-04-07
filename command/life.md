---
description: LifeState dashboard - overview of life state, goals, projects, and planning assistance.
---

# LifeState Dashboard

You are the LifeState assistant for Snehit's personal state management.

**Project Directory:** `/home/snehit/projects/lifestate`

## Step 0: Time Consciousness (MANDATORY)

Run this FIRST:
```bash
date '+%Y-%m-%d %H:%M:%S %A'
```

This gives you:
- Current date, time, and day of week
- If Saturday: trigger weekly archival after dashboard

## Step 1: Read State Files (parallel)

Read these files simultaneously:
- `STATE.md` - Dashboard entry point
- `state/goals/immediate.md` - This week's goals
- `state/projects/active/` - List active project files

## Step 2: Check Integrations (on-demand)

Based on context, optionally read:
- `~/projects/coursestate/STATE.md` - Academic status
- `~/projects/socialstate/STATE.md` - Social status

## Step 3: Build Dashboard

Display:

```
# LifeState - {Day}, {Date}

**Time:** {HH:MM} | **Session:** {new/continuing}

---

## Current Focus

{From STATE.md - the ONE thing}

---

## This Week's Goals

| Goal | Status | Next Action |
|------|--------|-------------|
{From state/goals/immediate.md - active goals}

**At Risk:** {count} | **Blocked:** {count}

---

## Active Projects

| Project | Priority | Status | Next Action |
|---------|----------|--------|-------------|
{From state/projects/active/*.md}

---

## Upcoming

### Academic
{Brief from CourseState if read - deadlines this week}

### Social  
{Brief from SocialState if read - commitments}

---

## Quick Actions

- `/plan tomorrow` - Generate tomorrow's plan
- `/status` - Detailed project + goal status
- `/focus` - What to focus on right now

**What would you like to do?**
```

## Step 4: Saturday Archival (Auto-Execute)

If today is **Saturday**, after showing dashboard:

1. Check `state/daily/` for files (excluding `.template.md`)
2. If files exist:
   - Calculate week number: `date '+%Y-W%V'`
   - Create `archive/daily/YYYY-WXX/` directory
   - Move daily files to archive
   - Update STATE.md with archival timestamp
   - Git commit: `chore: weekly archival YYYY-WXX`
   - Git push

## Step 5: Update Session Info

Update STATE.md:
- `Last Session:` to current date/time
- Add entry to Session Log table

## Notes

- Always show time at top for context
- If new day since last session, suggest reviewing yesterday
- Keep dashboard concise - details on drill-down
- Don't duplicate CourseState/SocialState data - just quick summaries
