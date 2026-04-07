export const CommitEnforcer = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool === "bash") {
        const cmd = output.args.command

        if (!cmd.includes("git commit")) {
          return
        }

        const commitMatch = cmd.match(/(?:git commit|-m\s*|--message\s*)\s+['"]([^'"]+)['"]/i)
        if (!commitMatch) {
          return
        }

        const message = commitMatch[1]

        const ALLOWED_PATTERNS = [
          /^Merge\s+/i,
          /^Revert\s+/i,
          /^fixup!\s+/i,
          /^squash!\s+/i,
          /^Dependabot:/i,
          /^[Bb]ump\s+\w+/i,
          /^Release\s+/i,
          /^Initial\s+commit/i,
          /^chore\(deps\):/i,
        ]

        for (const pattern of ALLOWED_PATTERNS) {
          if (pattern.test(message)) {
            return
          }
        }

        const VALID_TYPES = [
          "feat",
          "fix",
          "docs",
          "style",
          "refactor",
          "test",
          "build",
          "ci",
          "chore",
          "perf",
          "revert",
          "hotfix",
        ]

        const conventionalPattern = /^(\w+)(?:\([a-zA-Z0-9_-]+\))?!?:\s+.+/
        const match = message.match(conventionalPattern)

        if (!match) {
          throw new Error(
            `Invalid commit message format!\n\n` +
              `Expected: <type>(<scope>)?[!]?: <description>\n\n` +
              `Valid types: ${VALID_TYPES.join(", ")}\n` +
              `Examples:\n` +
              `  feat: add login button\n` +
              `  fix(auth): handle token expiry\n` +
              `  docs: update README\n` +
              `  refactor!: break existing API\n\n` +
              `Got: "${message}"`
          )
        }

        const type = match[1].toLowerCase()
        if (!VALID_TYPES.includes(type)) {
          throw new Error(
            `Invalid commit type: "${type}"\n\n` +
              `Valid types: ${VALID_TYPES.join(", ")}\n` +
              `Examples:\n` +
              `  feat: add login\n` +
              `  fix: handle error\n` +
              `  docs: update README`
          )
        }
      }
    },
  }
}
