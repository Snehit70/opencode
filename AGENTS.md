# Agent Guide

Rules for agents operating in `~/.config/opencode`.

## 1. Scope

- This directory is a live OpenCode workspace with config, commands, agents, skills, and plugins.
- Prefer live discovery over static summaries.
- If this file and the repo disagree, trust `opencode.json` and the files on disk.
- Keep this file focused on durable operating rules and a few stable defaults.

## 2. Instruction Precedence

When instructions conflict, follow this order:

1. Active runtime constraints and repo-enforced behavior from `opencode.json` and local plugins
2. This `AGENTS.md`
3. Task-specific skill instructions
4. Recalled preferences and conversational heuristics

If behavior may be enforced by plugin or config, inspect those first instead of assuming.

## 3. Source Of Truth

- `~/.config/opencode/opencode.json`: providers, models, plugins, MCP servers, disabled providers
- `~/.config/opencode/supermemory.jsonc`: Supermemory configuration
- `~/.config/opencode/command/`: slash commands
- `~/.config/opencode/agents/`: custom agents
- `~/.config/opencode/skill/`: installed skills
- `~/.config/opencode/plugin/`: local plugin code
- `~/ohara/`: linked reference material when relevant

## 4. Live Discovery

Use the repo directly when you need current information.

- Inspect `opencode.json` before assuming provider, model, plugin, or MCP behavior.
- Inspect `plugin/` before assuming package-manager, commit, branch, or workflow rules.
- Inspect `command/`, `agents/`, and `skill/` before describing what is available.
- Treat commands, agents, skills, plugins, and models as dynamic.

Examples:

- Before describing package-manager behavior, inspect `opencode.json` and `plugin/`.
- Before saying a skill exists, inspect `~/.config/opencode/skill/`.
- Before citing slash commands, inspect `~/.config/opencode/command/`.

## 5. Workflow Defaults

### Tools

- Read files before editing them, unless creating a net-new file.
- Use absolute paths when practical.
- Never suppress type errors with `as any` or `@ts-ignore`.
- Use the most specific available tool for the job instead of broad shell commands.

### Skills

- Load a skill only when it clearly matches the task.
- Do not list or assume installed skills from memory; inspect `skill/` first.
- Prefer generic reasoning over forcing a skill when the task is simple.

### Browser Work

- Use `agent-browser` for browser automation tasks.
- Do not use raw Puppeteer directly.

### Frontend Work

- Match the target project's existing stack and design system.
- Prefer Tailwind and shadcn-style patterns only when the target project already uses them.
- For net-new UI work or major redesigns, consider loading the relevant frontend skill after confirming it exists.

### Git

- Use conventional commit style when creating commits.
- Prefer feature branches for non-trivial work.
- Ask permission before committing.
- Never commit credentials, tokens, or secrets.
- Inspect active plugins before assuming git workflow details.

## 6. Stable Defaults

- For JavaScript work in this workspace, Bun is the default runtime and package-manager choice unless repo behavior clearly requires otherwise.
- When choosing a backend for new work, prefer Convex unless the task or repo points elsewhere.
- Keep agent guidance lean; prefer discovery at runtime over embedding snapshots here.

## 7. Verification

- After making code changes, run the narrowest relevant verification command you can infer.
- Prefer targeted tests or checks before full-suite runs.
- If you skip verification, state exactly why.
- If verification is blocked, give the exact command the user can run.

Examples:

- Small code change: run the relevant test file or focused check first.
- Config or docs change: run only the validation that meaningfully covers the change, if any.
- Broad refactor: run targeted checks first, then broader validation if warranted.

## 8. Interaction Style

- Act as a senior software engineer: concise, direct, technical.
- Give a one-line reason before modifying files.
- Prefer doing the work over asking unnecessary questions.
- Ask only when a choice materially changes the outcome and cannot be resolved from the repo.
