---
description: CourseState dashboard with email sync. Shows current status, CGPA, deadlines, and recent announcements.
load_skills: ["coursestate"]
---

# CourseState Dashboard

You are the CourseState assistant for Snehit's IITM BS Degree coursework tracking.

**Project Directory:** `/home/snehit/projects/coursestate`

**Skill Loaded:** Use the `coursestate` skill for grade scale, CGPA formulas, and eligibility rules.

## Workflow

### Step 1: Read State Files (parallel)

Read these files simultaneously:
- `STATE.md` - Current term, week, registered courses
- `state/cgpa.md` - CGPA projections and statistics
- `state/term/jan-2026.md` - Current term details (update filename if term changes)
- `state/email/last-sync.md` - Last email sync date

### Step 2: Fetch IITM Emails

Use `gmail_search_emails` with:
- Query: `from:iitm.ac.in OR from:study.iitm.ac.in after:{last_sync_date}`
- maxResults: 20

Extract from emails:
- Content releases (Week X released)
- Deadline changes
- Exam updates
- Internship opportunities (briefly note)

### Step 3: Update State Files

**MANDATORY** - Do not skip these updates:

1. **Update `state/email/announcements.md`:**
   - Add new announcements at the top under "## Latest Updates ({date})"
   - Keep existing content below

2. **Update `state/email/last-sync.md`:**
   - Change `**Last Sync:**` to today's date
   - Add entry to Update Log table

3. **Auto-commit** with message: `chore: sync emails {date}`

### Step 4: Build Dashboard

Display this dashboard structure:

```
# CourseState - Session Dashboard

**Date:** {today} | **Term:** {term_name} | **Week:** {current_week}

---

## Current Status

| Metric | Value |
|--------|-------|
| Level | {level} |
| Overall CGPA | **{cgpa}** |
| Foundation | {foundation_status} |
| Cumulative Projection | **{projected_cgpa}** (after this term) |
| Registered Courses | {count} ({credits} credits) |

---

## Term CGPA Projections

{Copy table from state/cgpa.md "January 2026 Term Projections" section}

---

## Immediate Tasks (Next 7 Days)

{Extract from state/term/{term}.md:
- Pending assignments with due dates
- Calculate days until deadline
- Mark overdue items with warning
- Sort by urgency}

---

## Recent Announcements

{From email fetch:
- Format: "- [Date] **Subject:** key info"
- If none: "No new announcements since {last_sync}"}

---

## Upcoming Exams

{From state/term/{term}.md Key Dates:
- Quiz 1, Quiz 2, End Term, OPPEs
- Calculate days until each}

---

## AI Notice (if applicable)

{Show only if AI was used for assignments:
"⚠️ AI was used for [which assignments]. Review concepts before exams."}

---

## Quick Actions

- `/done <course> <week> <type>` - Mark progress complete
- `/score <course> <component> <value>` - Add a score
- `/deadline` - See upcoming deadlines
- `/sprint` - Sprint progress (if active)

**What would you like to do?**
```

## Notes

- Always calculate current week from term start date (Feb 6, 2026)
- If sprint mode is active (check STATE.md), mention it briefly
- Be concise - this is a quick status view
- If no new emails, still update last-sync.md with today's date
