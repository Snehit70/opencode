description: Check Antigravity quota usage

# quota

Check remaining Antigravity quota for all accounts.

## Usage

Shows:
- Real-time token usage for the **current** 5-hour quota window.
- Estimated remaining tokens (based on ~10M token limit per 5h cycle).
- Official Reset times (IST, converted from UTC).

## Implementation

1. Read the official `resetTime` from `~/.config/opencode/antigravity-accounts.json` for each model family (claude, gemini-pro, gemini-flash).
2. Because the JSON quota cache is often stale, calculate the exact real-time usage by querying the local OpenCode telemetry database for the **current** quota window:
   - Calculate the start of the quota window by subtracting 5 hours from the `resetTime` (e.g., `'2026-02-28T14:51:19Z'`).
   - Run this PostgreSQL query replacing `<RESET_TIME>` with the parsed ISO timestamp:
   ```bash
   psql -d opencode_dashboard -U postgres -c "SELECT model_id, SUM(tokens_input + tokens_output) as total_tokens FROM requests WHERE created_at >= '<RESET_TIME>'::timestamp WITH TIME ZONE - INTERVAL '5 hours' GROUP BY model_id ORDER BY total_tokens DESC;"
   ```
3. Format the output into a clean table showing: Models, Tokens Used (Current Window), Estimated Remaining (out of 10M), and the Reset Time (IST).
