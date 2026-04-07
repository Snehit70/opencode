---
description: Show upcoming deadlines for CourseState. Read-only view of assignments, exams, and BPTs.
load_skills: ["coursestate"]
---

# Deadline View Command

Display upcoming deadlines sorted by date.

**Project Directory:** `/home/snehit/projects/coursestate`

## Usage

```
/deadline [days]
```

**Examples:**
- `/deadline` - Show next 7 days (default)
- `/deadline 14` - Show next 14 days
- `/deadline 30` - Show next 30 days

## Workflow

### Step 1: Read State Files

Read:
- `state/term/jan-2026.md` - Assignment deadlines, exam dates, BPT deadlines

### Step 2: Extract All Deadlines

From the term file, extract:

**Assignment Deadlines:**
- Weekly assignment due dates
- Status (completed/pending)

**BPT Deadlines (SC):**
- BPT release and due dates

**Exam Dates:**
- Quiz 1, Quiz 2, End Term
- OPPE dates (Java, SC)

**Project Deadlines:**
- MAD II Project milestone dates

### Step 3: Calculate Days Until

For each deadline:
- Calculate days from today
- Mark as:
  - `⚠️ OVERDUE` if past
  - `🔴 TODAY` if due today
  - `🟠 {N} days` if <= 3 days
  - `🟡 {N} days` if <= 7 days
  - `{N} days` if > 7 days

### Step 4: Display

Output format:
```
# Upcoming Deadlines

**As of:** {today}
**Showing:** Next {N} days

---

## Assignments

| Course | Week | Type | Due Date | Status |
|--------|------|------|----------|--------|
| Java | W3 | GA | Mar 1 | 🔴 TODAY |
| MLF | W3 | GA | Mar 1 | 🔴 TODAY |
| MLT | W3 | GA+Prog | Mar 1 | 🔴 TODAY |
| Java | W4 | GA+GrPA | Mar 8 | 🟡 7 days |
| ... | ... | ... | ... | ... |

---

## Exams

| Exam | Date | Days Until | Notes |
|------|------|------------|-------|
| Quiz 1 | Mar 15 | 14 days | All courses |
| Java OPPE1 | Apr 5 | 35 days | Week 2-6 syllabus |
| Quiz 2 | Apr 12 | 42 days | All courses |
| SC OPPE | Apr 25 | 55 days | Week 1-9 syllabus |
| Java OPPE2 | Apr 26 | 56 days | Week 2-9 syllabus |
| SC ReOPPE | May 2 | 62 days | If needed |
| End Term | May 10 | 70 days | All courses |

---

## BPTs (System Commands)

| BPT | Release | Deadline | Status |
|-----|---------|----------|--------|
| BPT 1 | Feb 20 | Feb 27 | ✅ Submitted |
| BPT 2 | Mar 6 | TBD | ⬜ Pending |
| BPT 3 | Mar 20 | TBD | ⬜ Pending |
| BPT 4 | Apr 10 | TBD | ⬜ Pending |

*Note: BPTs are optional for OPPE retake (eligibility retained)*

---

## Project

| Milestone | Deadline | Status |
|-----------|----------|--------|
| MAD II Project | Apr 10 | 40 days |

---

**Critical:** {List any overdue or due-today items}
```

## Filtering

Only show deadlines within the requested day range.

If nothing is due within range:
```
No deadlines in the next {N} days.

**Next deadline:** {first_upcoming_deadline}
```

## Notes

- This is a read-only command (no file updates)
- Always sort by due date (earliest first)
- Highlight overdue items prominently
- Include brief notes for exams (syllabus, eligibility requirements)
