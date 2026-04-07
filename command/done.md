---
description: Mark course progress as complete. Updates state files and auto-commits.
load_skills: ["coursestate"]
---

# Progress Update Command

Mark lectures, assignments, or programming tasks as complete.

**Project Directory:** `/home/snehit/projects/coursestate`

## Usage

```
/done <course> <week> <type> [score]
```

**Examples:**
- `/done java w3 lectures` - Mark Java Week 3 lectures complete
- `/done mlf w2 ga 85` - Mark MLF Week 2 GA complete with score 85
- `/done mlt w3 programming 100` - Mark MLT Week 3 programming with score
- `/done java w3 all` - Mark all Week 3 items (lectures + assignment)

## Arguments

| Arg | Values | Required |
|-----|--------|----------|
| course | `java`, `mlf`, `mlt`, `sc`, `mad2p` | Yes |
| week | `w1` to `w12` | Yes |
| type | `lectures`, `ga`, `grpa`, `programming`, `all` | Yes |
| score | 0-100 | Optional |

## Workflow

### Step 1: Parse Arguments

Extract course, week number, type, and optional score from the command.

**Course mapping:**
- `java` → Programming Concepts using Java
- `mlf` → Machine Learning Foundations
- `mlt` → Machine Learning Techniques
- `sc` → System Commands
- `mad2p` → MAD II Project

### Step 2: Read Current State

Read these files:
- `state/term/jan-2026.md` - Weekly progress tables
- `state/courses/{course}.md` - Course-specific tracking (if exists)

### Step 3: Update Files

**Update `state/term/jan-2026.md`:**

Find the weekly progress table for the specified week and update:
- If `lectures`: Change `⬜` to `✅` in Lectures column
- If `ga`: Change `⬜` to `✅ ({score})` in Assignment column
- If `grpa`: Change `⬜` to `✅ ({score})` in Programming column (Java only)
- If `programming`: Change `⬜` to `✅ ({score})` in Programming column (MLT only)
- If `all`: Update all applicable columns

**Update `state/courses/{course}.md`** (if file exists):
- Update video progress percentage
- Add score to tracking section

**If score provided and it's a GrPA (Java):**
- Update eligibility tracking table in `state/term/jan-2026.md`
- Check if OPPE eligibility conditions are met

### Step 4: Auto-Commit

Commit with message:
```
chore: update {course} w{week} {type}
```

If score included:
```
chore: update {course} w{week} {type} ({score})
```

### Step 5: Confirm

Output format:
```
✅ Updated {Course Name} Week {N} {type}
{If score: "Score: {score}"}

**Next deadline:** {next_deadline_for_course}
{If GrPA and affects eligibility: "OPPE1 eligibility: W2 ✅ W3 ⬜ W4 ⬜"}
```

## Edge Cases

- If course file doesn't exist in `state/courses/`, only update term file
- If week table doesn't exist, inform user and skip
- If already marked complete, confirm "Already marked as complete"
- For Java GrPA, highlight if score < 40 (OPPE eligibility risk)

## Notes

- `ga` = Graded Assignment (theory questions)
- `grpa` = Graded Programming Assignment (Java coding)
- `programming` = Programming assignment (MLT)
- MLF has no programming assignments
- SC only has BPTs (handled separately)
