# Dev-Loop v3 Templates

Reusable templates for PR bodies, commit messages, and contest responses.

---

## PR Body Templates

### Feature PR

```markdown
## Summary
- [One-line description of what this PR adds]

## Changes
- `path/to/file1.ts`: [What changed]
- `path/to/file2.ts`: [What changed]

## Approach
[Brief explanation of the implementation approach]

## Testing
- [x] lsp_diagnostics clean
- [x] Manual testing completed
- [ ] Unit tests added (if applicable)

## Documentation
- [x] Code comments added
- [ ] README updated (if applicable)
- [ ] AGENTS.md updated (if applicable)

## Screenshots (if UI change)
[Add screenshots or remove section]
```

### Bug Fix PR

```markdown
## Summary
Fixes [brief description of the bug]

## Root Cause
[What was causing the bug]

## Solution
[How this PR fixes it]

## Changes
- `path/to/file.ts`: [What changed]

## Testing
- [x] Verified fix locally
- [x] lsp_diagnostics clean
- [ ] Added test to prevent regression

## Related
- Fixes #[issue number] (if applicable)
```

### Refactor PR

```markdown
## Summary
Refactors [component/module] to [improvement]

## Motivation
[Why this refactor is needed]

## Changes
- `path/to/file.ts`: [What changed]

## Behavior
- [x] No behavior changes
- [x] All existing tests pass

## Future Benefits
[How this enables future work]
```

---

## Commit Message Templates

### Feature

```
feat: [short description]

- [Detail 1]
- [Detail 2]
```

### Bug Fix

```
fix: [what was fixed]

- Root cause: [brief explanation]
- Solution: [how it was fixed]
```

### Refactor

```
refactor: [what was refactored]

- [Change 1]
- [Change 2]

No behavior changes.
```

### Documentation

```
docs: [what was documented]

- [Change 1]
```

### Addressing Review Feedback

```
fix: address review feedback

- [Fix 1]
- [Fix 2]
- [Fix 3]
```

---

## Contest Response Templates

### Intentional Design Decision

```markdown
@greptile-apps This is intentional.

[One-line explanation of why this approach was chosen]

Context:
- [Point 1: Project-specific reason]
- [Point 2: Technical justification]
- [Point 3: What would break if changed]

Reference: [AGENTS.md section / design doc / related PR]
```

### Scaffolding / Future Code

```markdown
@greptile-apps This is scaffolding for an upcoming feature.

The [function/component] is intentionally minimal now and will be implemented in [PR #XX / next sprint / specific timeline].

Context:
- Allows parallel frontend/backend development
- API contract is established early
- Will be connected in [specific PR or work item]

Reference: See [branch/issue/doc] for implementation plan
```

### Project Convention Conflict

```markdown
@greptile-apps This follows our project conventions.

Per our AGENTS.md, we use [pattern Y] instead of [pattern X] because [reason].

Reference: See "[Section Name]" in project AGENTS.md

Happy to discuss if you think we should reconsider this convention!
```

### YAGNI (Over-engineering)

```markdown
@greptile-apps Keeping it simple for now (YAGNI).

This [component/function] has a single use case currently. Adding [abstraction/interface/factory] would be premature optimization.

If we need to extend this in the future, we can refactor then with actual requirements to guide the design.
```

### Context Missing

```markdown
@greptile-apps The full context might not be visible from this file alone.

This connects to [other-file.ts] which handles [responsibility]. The pattern used here is intentional to [reason].

The flow is:
1. [Step 1 in other file]
2. [Step 2 in this file] ← this code
3. [Step 3 in another file]
```

### Security False Positive

```markdown
@greptile-apps This is a false positive - the code is safe in this context.

[Explain why the flagged pattern is safe here]

Security context:
- [Point 1: Input validation happens at X]
- [Point 2: This runs in Y environment]
- [Point 3: Additional safeguard Z exists]

If you still have concerns, happy to discuss further.
```

### Style Preference (Declining)

```markdown
@greptile-apps Thanks for the suggestion! We're keeping the current style.

This is a style preference rather than a bug, and consistency with the rest of the codebase takes priority here.

If we decide to adopt [suggested style] project-wide, we'll do it as a dedicated refactor.
```

---

## PR Comment Templates

### After Fixing Issues

```markdown
## Review Feedback Addressed

### ✅ Fixed
- [Comment 1]: Fixed in [commit hash]
- [Comment 2]: Fixed in [commit hash]

### ⚔️ Contested (Intentional Design)
- [Comment 3]: Replied in thread - [one-line reason]
- [Comment 4]: Replied in thread - [one-line reason]

### ⏭️ Skipped (Deferred)
- [Comment 5]: [Reason for skipping/deferring]

Ready for re-review.
```

### After Re-review (No New Issues)

```markdown
## Re-review Complete

All previous feedback addressed. No new issues found.

Ready for merge when approved.
```

### Requesting Merge

```markdown
## Ready for Merge

- All review feedback addressed
- All tests passing
- Documentation updated

Please merge when ready, or let me know if anything else is needed.
```

---

## Issue Classification Template

For analyzing review comments:

```markdown
## 📋 PR Review Comments Analysis

### ✅ Valid - Will Fix
[N] issues identified

1. `[file:line]` - [Summary]
   - Severity: [CRITICAL/HIGH/MEDIUM]
   - Plan: [How to fix]

### ⚔️ Contesting - Bot Misunderstood
[N] issues to contest

1. `[file:line]` - [Summary]
   - Why wrong: [Explanation]
   - Response: [Key point of reply]

### 🤷 Minor - User Decides
[N] minor issues

1. `[file:line]` - [Summary]
   - Effort: [Low/Medium/High]
   - Recommendation: [Fix/Skip]

### 💬 Questions - Will Answer
[N] questions

1. [Question text]
   - Answer: [Response]

---

**Summary**:
- Total comments: [N]
- Fixing: [N] (CRITICAL: [n], HIGH: [n], MEDIUM: [n])
- Contesting: [N]
- User decision: [N]
- Questions: [N]
```
