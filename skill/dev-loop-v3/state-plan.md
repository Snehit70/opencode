# State 0: PLAN - Deep Instructions

**Purpose**: Convert user request into actionable plan with clear scope, approach, and risks.

## Entry Conditions

- User described new work after State INIT
- OR returning from State CLEAN after completing previous task

## Planning Process

### Step 1: Understand the Request

Parse what user wants:
- **Feature**: New functionality to add
- **Fix**: Bug to resolve
- **Refactor**: Code improvement without behavior change
- **Docs**: Documentation update

Identify:
- **Scope**: How big is this change?
- **Complexity**: Simple (1-2 files) / Medium (3-5 files) / Complex (6+ files)
- **Ambiguities**: What's unclear that needs clarification?

### Step 2: Research & Skill Recommendation

Check which skills might be relevant:

| Work Type | Recommended Skill |
|-----------|-------------------|
| Frontend/UI/UX | `creative-frontend`, `vue-frontend` |
| Backend/API | `backend` |
| Database | `database-design` |
| Testing | `quality` |
| Security | `security` |
| Performance | `debugging` |
| Convex | `convex` |
| TypeScript | `typescript` |
| CI/CD | `ci-cd` |

**Research actions**:
- If external library involved → search documentation
- If codebase patterns unclear → explore with glob/grep
- If architecture question → check project AGENTS.md

### Step 3: Create the Plan

Structure your plan clearly:

```markdown
## 📋 Plan: [Feature/Fix Name]

### Understanding
[1-3 sentences: What I understood from your request]

### Approach
1. [Step 1 - specific action]
2. [Step 2 - specific action]
3. [Step 3 - specific action]
...

### Files to Change
- `path/to/file1.ts` - [what changes: new/modify/delete]
- `path/to/file2.ts` - [what changes]

### Skills to Use
- [skill-name]: [why this skill is relevant]

### Potential Risks
- [Risk 1 - what could go wrong]
- [Risk 2 - edge cases to consider]

### Questions (if any)
1. [Clarifying question that blocks planning]
2. [Another question]

---

🔐 To approve this plan, type: "[generated-passcode]"

Or describe what you'd like me to change.
```

### Step 4: Generate Passcode

Create a memorable 3-4 word phrase:
- Format: `[action] [object]` or `[adjective] [noun] [verb]`
- Examples: "build the feature", "green light go", "plan looks good"

### Step 5: Wait for Response

**If user types passcode** → Transition to State 1 (BRANCH)
**If user provides feedback** → Revise plan, regenerate passcode
**If user says "stop"** → Exit loop

## Branch Naming Convention

When approved, determine branch type:

| Change Type | Branch Prefix | Example |
|-------------|---------------|---------|
| New feature | `feat/` | `feat/user-dashboard` |
| Bug fix | `fix/` | `fix/login-validation` |
| Refactor | `refactor/` | `refactor/auth-service` |
| Documentation | `docs/` | `docs/api-reference` |
| Chore/config | `chore/` | `chore/update-deps` |

## Common Mistakes to Avoid

| Mistake | Better Approach |
|---------|-----------------|
| Vague steps like "implement feature" | Specific: "Add UserCard component with avatar, name, role" |
| Missing file paths | Always list exact files to change |
| No risk assessment | Think about edge cases, breaking changes |
| Skipping questions | Ask if anything is ambiguous |
| Too many steps | Keep to 3-7 main steps |

## Example Plan

```markdown
## 📋 Plan: Add Dark Mode Toggle

### Understanding
Add a toggle in settings that switches between light and dark themes, persisting the preference.

### Approach
1. Create ThemeContext for global theme state
2. Add toggle component to Settings page
3. Implement CSS variables for theme colors
4. Persist preference to localStorage
5. Apply theme class to document root

### Files to Change
- `src/contexts/ThemeContext.tsx` - new context provider
- `src/components/settings/ThemeToggle.tsx` - new toggle component
- `src/pages/Settings.tsx` - integrate toggle
- `src/styles/themes.css` - theme CSS variables
- `src/App.tsx` - wrap with ThemeProvider

### Skills to Use
- creative-frontend: UI component design

### Potential Risks
- Flash of unstyled content on page load
- Some components may have hardcoded colors

### Questions
None - requirements are clear.

---

🔐 To approve this plan, type: "toggle the themes"
```

## Transition

On passcode approval → **State 1: BRANCH**
