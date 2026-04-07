# State 2: IMPLEMENT - Deep Instructions

**Purpose**: Execute the approved plan, implementing one task at a time with quality checks.

## Entry Conditions

- Branch created (State 1 complete)
- Todo list exists from approved plan
- OR resuming in-progress work from State INIT

## Implementation Process

### Step 1: Check Progress

If resuming from INIT, show current progress:

```
📋 Resuming implementation...

**Completed**:
- [x] Task 1
- [x] Task 2

**Next up**:
- [ ] Task 3

Continuing with Task 3...
```

### Step 2: Implement ONE Task at a Time

**Critical**: Don't batch multiple tasks. Complete each fully before moving on.

For each task:
1. Read relevant files to understand context
2. Make the changes
3. Verify changes work
4. Run diagnostics
5. Mark todo complete
6. Move to next task

### Step 3: Quality Checks After Each Task

Run `lsp_diagnostics` on changed files:

```bash
# Check for type errors, lint issues
lsp_diagnostics path/to/changed/file.ts
```

**If issues found**:
- Fix type errors immediately
- Fix lint errors immediately
- Do NOT proceed with next task until current task is clean

### Step 4: Skill Delegation

If the plan recommended a skill, consider delegating:

```
Delegating to [skill-name] for [specific task]...
```

Common delegations:
- `creative-frontend` for UI components
- `backend` for API endpoints
- `database-design` for schema changes

### Step 5: Repeat Until Done

Loop through all todos until complete.

When all todos done → **Transition to State 3 (DOC+COMMIT)**

## Implementation Rules

### Code Quality Standards

| Rule | Enforcement |
|------|-------------|
| No `as any` | Never suppress type checking |
| No `@ts-ignore` | Fix the type issue properly |
| No `@ts-expect-error` | Unless truly necessary with comment |
| Follow existing patterns | Match codebase conventions |
| Meaningful names | Variables, functions, classes |

### Pattern Matching

Before writing new code:
1. Search for similar patterns in codebase
2. Follow established conventions
3. If no pattern exists, create a clean one

```bash
# Find similar patterns
grep -r "pattern" src/
glob "**/*.ts" | head -20
```

### Handling Ambiguity

If a requirement is unclear:
1. **Stop implementation**
2. Ask user for clarification
3. Wait for response
4. Continue with clear understanding

**Don't guess** - asking is better than wrong implementation.

## Progress Tracking

Update todo status in real-time:

```
📋 Implementation Progress

- [x] Create ThemeContext provider
- [x] Add ThemeToggle component  
- [→] Integrate toggle in Settings ← current
- [ ] Add CSS variables
- [ ] Persist to localStorage

Progress: 2/5 complete
```

## Common Implementation Patterns

### Creating a New Component

```typescript
// 1. Define types/interfaces first
interface ComponentProps {
  // ...
}

// 2. Create component with proper typing
export function Component({ prop }: ComponentProps) {
  // ...
}

// 3. Export from index if using barrel exports
```

### Modifying Existing Code

1. Read the entire file first
2. Understand the existing structure
3. Make minimal changes to achieve goal
4. Preserve existing patterns and style

### Adding Tests

If tests are part of the plan:
1. Write test BEFORE or alongside implementation
2. Ensure tests actually test behavior, not implementation
3. Run tests to verify they pass

## Error Recovery

### If Implementation Goes Wrong

1. **Don't panic** - mistakes happen
2. Check git status: `git status`
3. If needed, reset specific file: `git checkout -- path/to/file`
4. If major issue, ask user before continuing

### If Stuck

1. Re-read the plan
2. Check project AGENTS.md for guidance
3. Search codebase for similar implementations
4. Ask user for help if truly blocked

## Transition Checklist

Before transitioning to DOC+COMMIT:

- [ ] All todos marked complete
- [ ] `lsp_diagnostics` clean on all changed files
- [ ] No type errors
- [ ] No lint errors
- [ ] Code follows existing patterns
- [ ] No `as any` or type suppressions

**All checks pass** → **State 3: DOC+COMMIT**

## Example Implementation Flow

```
Todo 1: Create ThemeContext
→ Created src/contexts/ThemeContext.tsx
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 2: Add ThemeToggle component
→ Created src/components/settings/ThemeToggle.tsx
→ lsp_diagnostics: 1 error - missing import
→ Fixed import
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 3: Integrate in Settings
→ Modified src/pages/Settings.tsx
→ lsp_diagnostics: clean ✓
→ Marked complete

Todo 4: Add CSS variables
→ Created src/styles/themes.css
→ No diagnostics for CSS
→ Marked complete

Todo 5: Persist to localStorage
→ Modified ThemeContext with useEffect
→ lsp_diagnostics: clean ✓
→ Marked complete

All todos complete → Transitioning to DOC+COMMIT
```
