# Ralphy Configuration

This directory contains configuration for Ralphy autonomous AI coding loops.

## Quick Start

```bash
# Single task
ralphy --opencode "add dark mode toggle"

# Run tasks from PRD.md
ralphy --opencode

# Custom PRD file
ralphy --opencode --prd tasks.md

# Parallel execution
ralphy --opencode --parallel --max-parallel 5
```

## Configuration

The `config.yaml` file defines:

- **Project settings**: name, language, framework
- **Commands**: test, lint, build commands
- **Rules**: coding standards and conventions that apply to all tasks
- **Boundaries**: files/directories that should never be modified
- **Capabilities**: feature flags (browser automation, etc.)

## Usage with OpenCode

Ralphy integrates with OpenCode agents:

1. **Always use `--opencode` flag** to ensure OpenCode is the AI engine
2. Ralphy invokes `opencode` CLI for each task
3. OpenCode's Sisyphus agent orchestrates task execution
4. Specialists (Oracle, Frontend, etc.) handle specific domains
5. Results are tracked and verified automatically

## Example PRD

See `PRD.example.md` in the parent directory for a sample task file.

## Tips

- Start with `ralphy --init` to auto-detect project settings
- Use `--dry-run` to preview execution without running tasks
- Add rules with `ralphy --add-rule "your rule here"`
- Enable verbose logging with `--verbose` for debugging
- Use parallel groups in YAML for dependent tasks

## Learn More

- Ralphy docs: https://github.com/michaelshimeles/ralphy
- OpenCode docs: https://opencode.ai/docs/
- Skill documentation: `../skill/ralphy/SKILL.md`
