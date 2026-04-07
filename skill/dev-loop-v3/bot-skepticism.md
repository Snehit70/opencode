# Bot Review Skepticism - Full Guide

**Purpose**: Navigate automated code review comments (CodeRabbit, Greptile, etc.) with appropriate skepticism.

---

## The Golden Rule

> **You understand the codebase and intent better than the bot.**
>
> If a bot suggestion feels wrong, it probably is. Investigate, then contest or fix accordingly.

---

## Why Bots Make Mistakes

Review bots analyze code statically without full context:

| Limitation | Impact |
|------------|--------|
| **No intent knowledge** | Don't know WHY you made a choice |
| **No project history** | Don't know past decisions or patterns |
| **Limited cross-file understanding** | Miss connections between components |
| **Generic best practices** | Apply rules that may not fit your project |
| **Pattern matching** | Flag anything that deviates from common patterns |

---

## Common Bot Mistakes

| Mistake Type | Example | Your Response |
|--------------|---------|---------------|
| **Missing intent** | "Remove unused code" (it's a placeholder) | Contest: "Intentional scaffolding for [feature]" |
| **Ignoring project patterns** | Suggests X when AGENTS.md specifies Y | Contest: "Per AGENTS.md, we use [Y] for [reason]" |
| **Over-engineering** | "Add interface for this 2-property object" | Contest: "YAGNI - simple local type is sufficient" |
| **Context blindness** | Doesn't see connection to other files | Contest: "Connects to [file] which handles [X]" |
| **Style pedantry** | Nitpicks that don't affect function | Skip or fix based on effort |
| **False security warnings** | Flags safe patterns as vulnerabilities | Contest with security explanation |
| **Outdated knowledge** | Suggests deprecated patterns | Contest: "Using newer [pattern] per [docs]" |

---

## Decision Framework

### When to ALWAYS Fix (Don't Contest)

These are real issues - fix them regardless of source:

| Category | Examples |
|----------|----------|
| **Security vulnerabilities** | SQL injection, XSS, auth bypass, secrets exposure |
| **Actual bugs** | Null checks, off-by-one, race conditions, logic errors |
| **Accessibility issues** | Missing ARIA, keyboard navigation, touch targets |
| **Type safety issues** | Real type errors (not style preferences) |
| **Build/runtime failures** | Import errors, missing dependencies |

### When to Contest

| Signal | Example | Action |
|--------|---------|--------|
| Suggestion contradicts AGENTS.md | Bot suggests npm, we use yarn | Contest with reference |
| Suggestion adds unnecessary complexity | "Add factory pattern for 1 use case" | Contest: YAGNI |
| Bot misunderstands the purpose | "This looks unused" (it's future API) | Contest with intent |
| Suggestion breaks existing behavior | "Simplify this" would break edge case | Contest with explanation |
| Generic advice doesn't apply | "Always use X" but Y is better here | Contest with context |

### Decision Tree

```
Is this about security/bugs/accessibility?
├── YES → Fix immediately (don't contest)
└── NO → Does suggestion align with project patterns?
    ├── YES → Consider fixing
    │   └── Effort level?
    │       ├── Low → Fix it
    │       └── High → Ask user
    └── NO → Contest it
        └── Does bot understand our intent?
            ├── YES → Reconsider (maybe we're wrong)
            └── NO → Definitely contest
```

---

## How to Contest Effectively

### Response Structure

```markdown
@greptile-apps This is intentional. [One-line explanation]

Context that may have been missed:
- [Point 1: Why this approach was chosen]
- [Point 2: How it fits with project patterns]
- [Point 3: What would break if we changed it]

Reference: [Link to AGENTS.md section / design doc / related code]
```

### Good vs Bad Contest Responses

**❌ Bad**:
```
I disagree.
```

**❌ Bad**:
```
This is fine, trust me.
```

**✅ Good**:
```
@greptile-apps This is intentional. We use explicit type annotations here
for documentation purposes, even when TypeScript could infer them.

Context:
- Per AGENTS.md, we prefer explicit types for public API surfaces
- This function is part of the SDK interface
- Explicit types serve as inline documentation for consumers

Reference: See "Type Annotation Policy" in project AGENTS.md
```

**✅ Good**:
```
@greptile-apps The "unused" function is scaffolding for the upcoming
analytics feature (scheduled for next sprint).

Context:
- This follows our pattern of merging API stubs before implementation
- Allows parallel frontend work while backend is built
- Will be connected in PR #47

Reference: See analytics-feature branch for implementation plan
```

---

## Severity-Based Analysis

When analyzing bot comments, classify by severity:

| Severity | Real Examples | Action |
|----------|---------------|--------|
| **CRITICAL** | "SQL injection via string concatenation" | Stop everything, fix now |
| **HIGH** | "Missing error handling in payment flow" | Fix before merge |
| **MEDIUM** | "Consider extracting this to a utility function" | Fix if time permits |
| **LOW** | "Variable could be named more descriptively" | Log for future |

### Severity Can Escalate

Context changes severity:

| Base Issue | Context | Escalated Severity |
|------------|---------|-------------------|
| Missing error handling | Development env | MEDIUM |
| Missing error handling | Production + payments | CRITICAL |
| Code duplication | Internal util | LOW |
| Code duplication | Security-critical code | HIGH |

---

## Training Review Bots

Most bots learn from feedback. Help them improve:

### Greptile Training

1. Go to PR on GitHub
2. Find the bot's comment
3. Add reactions:
   - 👍 on **helpful** comments (bot should flag similar issues)
   - 👎 on **unhelpful/wrong** comments (bot should avoid these)

Bot learns from reactions over 2-3 weeks.

### CodeRabbit Training

- Use "dismiss" for invalid suggestions
- Reply to explain why something is intentional
- Configure rules in `.coderabbit.yaml`

---

## Multi-Reviewer Consensus

When multiple bots review (or bot + human):

| Consensus Level | Definition | Priority |
|-----------------|------------|----------|
| **UNANIMOUS** | All reviewers flagged | Very high - likely real issue |
| **STRONG** | Most reviewers (67%+) | High - probably real |
| **MAJORITY** | Half or more (50-66%) | Medium - investigate |
| **DIVERGENT** | Only 1 reviewer (<50%) | Low - may be false positive |

### Example Analysis

```
Issue: "Missing input validation"

Reviewers:
- Greptile: ✅ Flagged
- CodeRabbit: ✅ Flagged  
- Human reviewer: ✅ Flagged

Consensus: UNANIMOUS (3/3)
Action: HIGH PRIORITY - this is likely a real issue, fix it
```

```
Issue: "Variable naming could be better"

Reviewers:
- Greptile: ✅ Flagged
- CodeRabbit: ❌ Not flagged
- Human reviewer: ❌ Not flagged

Consensus: DIVERGENT (1/3)
Action: LOW PRIORITY - one bot's opinion, probably skip
```

---

## Common Bot-Specific Quirks

### Greptile
- Good at: Security patterns, API consistency
- Weak at: Understanding placeholders, future-facing code
- Training: Reacts to 👍/👎, learns over time

### CodeRabbit
- Good at: Code style, documentation gaps
- Weak at: Business logic understanding
- Training: `.coderabbit.yaml` configuration

### GitHub Copilot Review
- Good at: Suggesting improvements, finding patterns
- Weak at: Project-specific conventions
- Training: Inline feedback affects suggestions

---

## Remember

1. **Bots are tools, not authorities** - You make the final decision
2. **Context is king** - Bots lack your project knowledge
3. **Fix real issues** - Security, bugs, accessibility are always valid
4. **Contest with evidence** - Reference AGENTS.md, design docs, intent
5. **Train the bots** - Feedback helps them improve
6. **Don't be defensive** - Sometimes the bot IS right
