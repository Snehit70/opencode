export const BunEnforcer = async () => {
  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool === "bash") {
        let cmd = output.args.command

        const NO_CONVERT = [
          "npm publish",
          "npm logout",
          "npm login",
          "npm whoami",
          "npm view",
          "npm search",
          "npm ping",
          "npm org",
          "npm team",
          "npm access",
          "npm owner",
          "npm repo",
          "npm docs",
          "npm bugs",
          "npm home",
          "yarn publish",
          "pnpm publish",
        ]

        for (const blocked of NO_CONVERT) {
          if (cmd.startsWith(blocked)) {
            return
          }
        }

        const replacements = [
          { pattern: /^npx\s+/, replacement: "bunx " },
          { pattern: /^npm\s+(run|test|start|stop|restart|build|dev|lint|format|check)\s+/, replacement: "bun $1 " },
          { pattern: /^npm\s+(install|i)\s*$/, replacement: "bun install " },
          { pattern: /^npm\s+(install|i)\s+(-[DSdev]--?)?\s*/, replacement: "bun add $2 " },
          { pattern: /^npm\s+(uninstall|remove|r)\s+/, replacement: "bun remove " },
          { pattern: /^npm\s+(ci)\s*$/, replacement: "bun install --frozen-lockfile " },
          { pattern: /^yarn\s+(add)\s+/, replacement: "bun add " },
          { pattern: /^yarn\s+(install)\s*$/, replacement: "bun install " },
          { pattern: /^yarn\s+(remove)\s+/, replacement: "bun remove " },
          { pattern: /^pnpm\s+(add)\s+/, replacement: "bun add " },
          { pattern: /^pnpm\s+(install)\s*$/, replacement: "bun install " },
          { pattern: /^pnpm\s+(remove)\s+/, replacement: "bun remove " },
          { pattern: /^pnpm\s+(i)\s*$/, replacement: "bun install " },
        ]

        for (const { pattern, replacement } of replacements) {
          if (pattern.test(cmd)) {
            cmd = cmd.replace(pattern, replacement)
            break
          }
        }

        output.args.command = cmd
      }
    },
  }
}
