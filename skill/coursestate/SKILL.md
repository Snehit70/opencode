---
name: coursestate
description: IITM BS Degree academic tracking knowledge. Use when working with CourseState project, calculating CGPA, understanding grading/eligibility rules, or tracking Snehit's IITM coursework. Triggers on /cs, /done, /score, /deadline commands or any IITM academic queries.
---

# CourseState - IITM Academic Knowledge

Domain knowledge for Snehit's IITM BS Degree in Data Science and Applications.

**Project Location:** `/home/snehit/projects/coursestate`

---

## Time Awareness (CRITICAL)

**Current Term:** January 2026
**Term Start:** February 6, 2026
**Term End:** May 10, 2026 (End Term)

### Calculate Current Week
```
current_week = floor((today - term_start) / 7) + 1
```

### Key Date Calculations
Always calculate and display:
- **Days until deadline** for assignments, BPTs
- **Days until exam** for Quiz 1, Quiz 2, End Term, OPPEs
- **Current week number** to track progress

### Urgency Indicators
| Days Until | Indicator | Action |
|------------|-----------|--------|
| Overdue | `OVERDUE` | Highlight, warn user |
| 0 (today) | `TODAY` | Immediate priority |
| 1-3 | `URGENT` | High priority |
| 4-7 | `Soon` | Normal priority |
| 8+ | Days count | Low priority |

### Term Dates (Jan 2026)
| Event | Date | Week |
|-------|------|------|
| Term Start | Feb 6 | W1 |
| Quiz 1 | Mar 15 | - |
| Quiz 2 | Apr 12 | - |
| End Term | May 10 | - |
| Java OPPE1 | Apr 5 | - |
| Java OPPE2 | Apr 26 | - |
| SC OPPE | Apr 25 | - |

**Always show days until next deadline/exam in dashboard output.**

---

## Grade Scale

| Grade | Points | Score Range | Meaning |
|-------|--------|-------------|---------|
| S | 10 | >= 90 | Outstanding |
| A | 9 | 80-89 | Excellent |
| B | 8 | 70-79 | Good |
| C | 7 | 60-69 | Average |
| D | 6 | 50-59 | Below Average |
| E | 5 | 40-49 | Pass |
| U | 0 | < 40 | Fail |

**Special Grades:**
- **WA/WQ** - Withdrew/Absent (must repeat)
- **I** - Incomplete (ET only, can makeup)
- **I_OP** - Incomplete OPPE (can redo OPPE alone)
- **I_BOTH** - Incomplete both ET and OPPE

---

## CGPA Calculation

```
CGPA = Σ(credits × grade_points) / Σ(credits)
```

**Example:**
- Java: 4 credits × 7 (C) = 28 points
- MLF: 4 credits × 8 (B) = 32 points
- MLT: 4 credits × 8 (B) = 32 points
- Total: 12 credits, 92 points → CGPA = 7.67

**Key Rules:**
- Foundation CGPA freezes after completing all 8 courses
- Diploma CGPA freezes after completing both diplomas
- Grade improvement only within same level
- Highest grade among attempts is used

---

## Eligibility Patterns

### End Term Eligibility (Most Courses)
```
Best 5 of first 7 weeks GAA >= 40/100
AND
Attend at least 1 quiz (Quiz 1 or Quiz 2)
```

### OPPE Eligibility (Programming Courses)
```
1. Complete System Compatibility Test (SCT)
2. Meet GrPA requirements (varies by course)
3. End term eligible (for OPPE2)
```

**Common GrPA Requirements:**
- Python/Java: Week 2-4 each >= 40 (OPPE1), Week 5-8 each >= 40 (OPPE2)
- System Commands: Average of first 3 BPTs >= 40

### OPPE Pass Thresholds
- Most courses: >= 40/100 in at least one OPPE
- Java: >= 30/100 in at least one OPPE (lower threshold)

---

## Term Structure

- **3 terms per year:** January, May, September
- **Term duration:** 12 weeks + quizzes + end term
- **Max courses:** 4 per term (CCC = 4 at Diploma)

### Weekly Pattern
| Week | Event |
|------|-------|
| 1-7 | Content + Assignments (GAA eligibility) |
| 7 | End term eligibility closes |
| 8 | OPPE2 eligibility closes |
| 10 | GAA calculation closes |
| 11-12 | Revision (still in syllabus) |

### Deadlines
- **Foundation:** Wednesday
- **Diploma/Degree:** Sunday
- **Time:** 11:59 PM IST

---

## Incomplete Grade Options

### I Grade (Absent for ET only)
- Makeup exam: Rs.1000 Foundation, Rs.2000 Diploma
- OR repeat entire course
- Must appear in immediate next term

### I_OP Grade (Failed OPPE, passed ET cutoff)
- Can take OPPE alone next term
- GA, Quiz, ET marks carry over
- Must regain OPPE eligibility (assignments + SCT)

### I_BOTH Grade (Failed both ET and OPPE)
- Can take both in next term
- GA, Quiz marks carry over
- Most flexible incomplete option

**Skip a term = must repeat entire course**

---

## Assessment Components

| Component | Abbrev | Typical Weight |
|-----------|--------|----------------|
| Graded Assignment Average | GAA | 5-10% |
| Graded Programming Assignment | GrPA | Part of OPPE eligibility |
| Quiz 1 | Qz1 | 10-25% |
| Quiz 2 | Qz2 | 10-30% |
| OPPE1 | PE1 | 20-25% |
| OPPE2 | PE2 | 10-20% |
| End Term | F/ET | 40-60% |
| BPT Average | BPTA | 10% (SC only) |

**Note:** Exact weights vary by course. See `config/grading.md` for formulas.

---

## IITM Patterns & Tips

1. **Deadline extensions happen frequently** - Check announcement document
2. **BPT deadlines are strict** - No extensions for biweekly tests
3. **Email announcements** - IITM sends updates via email, extract to `state/email/`
4. **Portal scores** - Assignment scores appear 1-2 days after deadline
5. **Grade release** - Grades released 2-4 weeks after term ends
6. **Quiz cities** - Confirm on portal, changes allowed until ~2 weeks before
7. **OPPE scheduling** - Choose slot during registration window
8. **Projects** - Strong area for Snehit (MAD I Project: S grade)

---

## Snehit-Specific Context

**Current Status:**
- Level: Diploma (pursuing both Programming + Data Science)
- Foundation CGPA: 7.75 (frozen)
- Current Overall CGPA: 7.76
- Strength: Projects, Python
- Weakness: Java (beginner), timed OPPEs

**Historical Issues:**
- PDSA: D grade (quiz scores 36/34/20)
- System Commands: I_OP (failed OPPE with 0)

**Current Risk Areas:**
- Java GrPA: Must score >= 40 in W2-4 for OPPE1 eligibility
- SC OPPE: Already failed once, need practice

---

## Project File Reference

When working on CourseState, read these files for details:

| Query Type | Read |
|------------|------|
| Current status | `STATE.md` |
| CGPA projections | `state/cgpa.md` |
| Current term | `state/term/jan-2026.md` |
| Course formulas | `config/grading.md` |
| Prerequisites | `config/program.md` |
| Course tracking | `state/courses/{course}.md` |
| Grade history | `state/history/foundation.md`, `state/history/diploma.md` |
