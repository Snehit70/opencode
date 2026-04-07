---
description: 7-phase deterministic refactoring workflow with continuous verification
---

# Refactoring Workflow (/refactor)

## Overview

A deterministic, 7-phase workflow for safe code refactoring. This workflow ensures that refactoring changes are:
- **Systematic**: Each phase has clear inputs, outputs, and verification steps
- **Safe**: Continuous LSP diagnostics and test verification prevent regressions
- **Traceable**: Every decision is documented and justified

## Phases

### Phase 1: Intent Gate

**Purpose**: Validate request clarity and scope before starting work.

**Actions**:
- Parse the refactoring request
- Identify ambiguities or missing information
- Confirm scope boundaries (what's in scope, what's out of scope)
- Verify the "why" is clear (performance? readability? maintainability?)

**Output**: Clear, unambiguous refactoring objective with defined scope.

**Gate Criteria**: If intent is unclear or scope is too broad, STOP and request clarification.

---

### Phase 2: Analysis

**Purpose**: Understand the current codebase structure and dependencies.

**Actions**:
- Run static analysis tools:
  - `ast-grep` for code pattern matching
  - `lsp_symbols` for symbol definitions
  - `lsp_find_references` for usage analysis
- Identify all files that will be affected
- Map dependencies (what depends on what)
- Identify potential breaking changes

**Output**: Dependency graph and impact analysis.

**Verification**: All affected files identified, no hidden dependencies.

---

### Phase 3: Codemap

**Purpose**: Map the logical flow and structure of affected code.

**Actions**:
- Create a visual or textual map of:
  - Function call chains
  - Data flow
  - Module boundaries
  - Public vs private APIs
- Identify refactoring boundaries (where changes stop)

**Output**: Codemap document showing logical structure.

**Verification**: Codemap is complete and accurate.

---

### Phase 4: Test Assessment

**Purpose**: Verify test coverage exists for affected code paths.

**Actions**:
- Identify existing tests for affected code
- Check test coverage metrics (if available)
- Identify gaps in test coverage
- If gaps exist, decide:
  - Add tests before refactoring (preferred)
  - Proceed with caution and add tests during refactoring
  - Document risk if tests cannot be added

**Output**: Test coverage report and risk assessment.

**Gate Criteria**: If critical paths lack tests and tests cannot be added, STOP and escalate.

---

### Phase 5: Plan

**Purpose**: Generate a strict, step-by-step refactoring plan.

**Actions**:
- Break refactoring into atomic steps
- Order steps to minimize breakage (e.g., add new code before removing old)
- Define verification checkpoints after each step
- Identify rollback points

**Output**: Detailed refactoring plan with numbered steps.

**Verification**: Plan is complete, atomic, and reversible.

---

### Phase 6: Execution

**Purpose**: Execute the refactoring plan with continuous verification.

**Actions**:
- For each step in the plan:
  1. Make the code change
  2. Run `lsp_diagnostics` at project level (MUST be zero errors)
  3. Run tests (MUST pass)
  4. If verification fails, rollback and debug
  5. If verification passes, commit the step and continue

**Red-Green Loop**:
- 🔴 Red: Change breaks diagnostics or tests
- 🟢 Green: Change passes all checks
- Only proceed when green

**Output**: Refactored code with zero LSP errors and passing tests.

**Verification**: Continuous (after every step).

---

### Phase 7: Verification

**Purpose**: Final regression test suite to ensure no unintended side effects.

**Actions**:
- Run full test suite
- Run project-level `lsp_diagnostics`
- Manual smoke test of affected features (if applicable)
- Review changes for code quality and consistency
- Update documentation if needed

**Output**: Verified, production-ready refactored code.

**Gate Criteria**: All tests pass, zero LSP errors, no regressions.

---

## Usage

```bash
/refactor "Convert UserService from class-based to functional approach"
```

The agent will:
1. Validate your intent (Phase 1)
2. Analyze the codebase (Phase 2-3)
3. Check test coverage (Phase 4)
4. Generate a plan (Phase 5)
5. Execute with continuous verification (Phase 6)
6. Final verification (Phase 7)

---

## Best Practices

- **Start small**: Refactor one module at a time
- **Trust the process**: Don't skip phases, even if they seem unnecessary
- **Verify continuously**: LSP + tests after every change
- **Document decisions**: Why you chose approach A over B
- **Rollback fast**: If a step fails twice, stop and reassess

---

## When NOT to Use This Workflow

- **Trivial changes**: Single-line typo fixes don't need 7 phases
- **Exploratory refactoring**: Use this for production refactoring, not experiments
- **Emergency hotfixes**: This is a deliberate process, not for time-critical fixes
