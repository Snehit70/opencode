export const BranchGuard = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool === "bash") {
        const cmd = output.args.command

        if (!cmd.includes("git checkout") && !cmd.includes("git switch") && !cmd.includes("git branch") && !cmd.includes("git push")) {
          return
        }

        const branchMatch = cmd.match(/(?:git\s+(?:checkout|switch|branch)|-b\s+|-m\s+)\s+(?:-[dMm]\s+)?(?:origin\/)?([a-zA-Z0-9_\-\/]+)/)
        if (!branchMatch) {
          return
        }

        const branch = branchMatch[1].replace(/^origin\//, "")

        if (branch === "main" || branch === "master" || branch === "HEAD" || branch.startsWith("-")) {
          return
        }

        const VALID_PREFIXES = [
          "feat/",
          "fix/",
          "hotfix/",
          "bugfix/",
          "refactor/",
          "docs/",
          "test/",
          "ci/",
          "chore/",
          "release/",
          "develop/",
          "dev/",
        ]

        const isValid = VALID_PREFIXES.some((prefix) => branch.startsWith(prefix))

        if (!isValid) {
          throw new Error(
            `Invalid branch name: "${branch}"\n\n` +
              `Branch must start with one of:\n` +
              VALID_PREFIXES.map((p) => `  ${p}`).join("\n") +
              `\n\nExamples:\n` +
              `  feat/add-login\n` +
              `  fix/auth-token\n` +
              `  hotfix/security-patch\n` +
              `  refactor/api-cleanup\n` +
              `  docs/readme-update`
          )
        }
      }
    },
  }
}
