# OpenCode Cleanup & Power User Update

## Context
User has optimized their OpenCode configuration for high-throughput "Power User" mode (Google Tier 2+, Kiro rotation, Cerebras speed layer). The documentation and directory structure need to be cleaned up and updated to reflect this.

## Work Objectives
1. **Cleanup**: Remove obsolete backup files and old logs.
2. **Update Documentation**: Rewrite `AGENTS.md` to reflect the new architecture.
3. **Add Capability**: Create `command/refactor.md` documenting the Sisyphus workflow.

## Verification Strategy
- **Manual Verification**: Check file existence after execution.
- **Content Check**: Verify `AGENTS.md` contains the "Power User Strategy" section.

---

## Task Flow
Cleanup → Update AGENTS.md → Create refactor.md

---

## TODOs

- [x] 1. Cleanup Obsolete Files
  **Action**: Remove the following specific files (DO NOT remove active configs):
  - `/home/snehit/.config/opencode/oh-my-opencode.jsonc.bak.*`
  - `/home/snehit/.config/opencode/antigravity-accounts.json.backup`
  - `/home/snehit/.config/opencode/antigravity-logs/antigravity-debug-2026-01-0[6-9]*.log` (Early Jan logs)
  - `/home/snehit/.config/opencode/antigravity-logs/antigravity-debug-2026-01-10*.log` (Mid Jan logs)
  
  **Verification**: `ls` commands to confirm deletion.

- [x] 2. Update AGENTS.md
  **Action**: Overwrite `/home/snehit/.config/opencode/AGENTS.md` with the new Power User documentation.
  
  **Content Requirements**:
  - Update **Agent Inventory** to show current models (Gemini 3 Pro High, Sonnet 4.5, Cerebras, etc.)
  - Add **Power User Strategy** section explaining the Concurrency/Model hierarchy
  - Update **Task Categories** to show Cerebras for 'quick' and Gemini for 'ultrabrain'
  - Document the new concurrency settings (Google: 100, Kiro: 50, Cerebras: 30, etc.)
  - Keep the core structure (Env, Skills, Plugins, Workflow)

- [x] 3. Create command/refactor.md
  **Action**: Create `/home/snehit/.config/opencode/command/refactor.md`.
  
  **Content**: Document the 7-phase deterministic refactoring workflow:
  1. Intent Gate - Validate request clarity and scope
  2. Analysis - Static analysis (AST-grep, LSP) to understand dependencies
  3. Codemap - Map affected files and logical flows
  4. Test Assessment - Verify test coverage exists for affected paths
  5. Plan - Generate strict step-by-step plan
  6. Execution - Deterministic changes with continuous LSP diagnostic monitoring and Red-Green testing loop
  7. Verification - Final regression test suite

---

## Success Criteria
- [x] Directory free of `.bak` and `.backup` files
- [x] `AGENTS.md` accurately describes the Google/Kiro/Cerebras hierarchy
- [x] `/refactor` command documentation exists
