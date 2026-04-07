---
description: Add a score and update CGPA projections. Auto-commits changes.
load_skills: ["coursestate"]
---

# Score Entry Command

Record scores for assignments, quizzes, OPPEs, or exams. Automatically updates CGPA projections.

**Project Directory:** `/home/snehit/projects/coursestate`

## Usage

```
/score <course> <component> [week] <value>
```

**Examples:**
- `/score java ga w2 85` - Java Week 2 GA score
- `/score java grpa w3 72` - Java Week 3 GrPA score
- `/score mlf quiz1 68` - MLF Quiz 1 score
- `/score java oppe1 45` - Java OPPE1 score
- `/score mlt endterm 62` - MLT End Term score

## Arguments

| Arg | Values | Required |
|-----|--------|----------|
| course | `java`, `mlf`, `mlt`, `sc`, `mad2p` | Yes |
| component | `ga`, `grpa`, `quiz1`, `quiz2`, `oppe1`, `oppe2`, `endterm`, `project` | Yes |
| week | `w1` to `w12` | Only for ga/grpa |
| value | 0-100 | Yes |

## Component Types

| Component | Courses | Notes |
|-----------|---------|-------|
| `ga` | All | Weekly graded assignment (theory) |
| `grpa` | Java | Weekly graded programming assignment |
| `quiz1` | All | Quiz 1 (in-person) |
| `quiz2` | All | Quiz 2 (in-person) |
| `oppe1` | Java, SC | OPPE attempt 1 |
| `oppe2` | Java, SC | OPPE attempt 2 / ReOPPE |
| `endterm` | All | End term exam |
| `project` | MAD2P | Project final score |

## Workflow

### Step 1: Parse Arguments

Extract course, component, week (if applicable), and score value.

### Step 2: Read Current State

Read these files:
- `state/term/jan-2026.md` - Scores and eligibility
- `state/cgpa.md` - CGPA projections

### Step 3: Update Term File

**For weekly scores (ga, grpa):**
- Find the weekly progress table for specified week
- Update score: `✅ ({score})` or add to Score column

**For eligibility tracking (Java GrPA):**
- Update eligibility table with actual score
- Mark eligibility status: ✅ if >= 40, ❌ if < 40

**For quiz/exam scores:**
- Add to a scores summary section (create if not exists)
- Update Quiz Attendance table

### Step 4: Update CGPA Projections

In `state/cgpa.md`:

1. **Update Component Predictions:**
   - Find the course's component predictions table
   - Replace "Prediction" with actual score
   - Add to Prediction Accuracy Tracking table

2. **Recalculate Final Grade Prediction:**
   - Use grading formula from `config/grading.md`
   - Update the course's final grade prediction

3. **Update Term CGPA:**
   - Recalculate term points
   - Update cumulative CGPA projection

### Step 5: Auto-Commit

Commit with message:
```
chore: add {course} {component} score ({value})
```

### Step 6: Confirm

Output format:
```
✅ Added {Course Name} {Component}: {value}

**Impact:**
- {If GA: "GAA projection: {new_avg}"}
- {If GrPA: "OPPE1 eligibility: W2 ✅ W3 ✅ W4 ⬜"}
- {If Quiz/Exam: "Course standing: {current_T_score}"}
- CGPA projection: {old} → {new} ({change})
```

## Special Cases

### Java OPPE Eligibility Check
When adding Java GrPA scores (W2-W4), check:
- If any week < 40: "⚠️ OPPE1 eligibility at risk"
- If all W2-W4 >= 40: "✅ OPPE1 eligible"

### OPPE Pass Threshold
When adding OPPE scores:
- If >= 30: "✅ OPPE passed"
- If < 30: "⚠️ OPPE failed - need to pass other attempt"
- For Java: Need >= 30 in at least one OPPE to pass course

### Quiz Attendance
When adding quiz scores:
- Update Quiz Attendance table
- Check end term eligibility (need at least 1 quiz)

## Grade Points Reference

| Grade | Points | Score Range |
|-------|--------|-------------|
| S | 10 | 90+ |
| A | 9 | 80-89 |
| B | 8 | 70-79 |
| C | 7 | 60-69 |
| D | 6 | 50-59 |
| E | 5 | 40-49 |
| U | 0 | <40 |

## Notes

- GAA = Best 5 of first 7 weeks (for end term eligibility)
- GrPA individual scores matter for OPPE eligibility
- Always show CGPA impact after adding significant scores (quiz, exam, OPPE)
