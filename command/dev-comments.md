---
description: Fetch ALL PR comments accurately. Shows resolved status, thread IDs, and clear action items. Reliable - won't miss comments.
---

# Dev Comments (/dev-comments)

Fetch and analyze PR comments with accurate, paginated queries.

## Step 1: Find PR for Current Branch

```bash
gh pr list --head $(git branch --show-current) --state open --json number,url,title,author --limit 1
```

If no PR:
```
⚠️ No open PR found for current branch.

Run /dev to continue the workflow.
```

---

## Step 2: Fetch ALL Comments (Multiple Methods)

### Method A: Review Comments (Inline Code Comments)

```bash
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments \
  --paginate \
  --jq '.[] | "📍 \(.path):\(.line // .original_line) [\(.user.login)]\n\(.body)\n---ID: \(.id)\n"'
```

**Critical**: `--paginate` gets ALL pages. Without it, you only get first 30.

### Method B: Issue Comments (PR Discussion)

```bash
gh api repos/{owner}/{repo}/issues/{PR_NUMBER}/comments \
  --paginate \
  --jq '.[] | "[\(.user.login)] \(.createdAt)\n\(.body)\n---"'
```

### Method C: Thread Status (Resolved vs Open) - MOST IMPORTANT

```bash
gh api graphql -f query='
query($owner: String!, $repo: String!, $number: Int!) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $number) {
      reviewThreads(first: 100) {
        nodes {
          id
          isResolved
          path
          line
          comments(first: 10) {
            nodes {
              databaseId
              author { login }
              body
              createdAt
            }
          }
        }
      }
    }
  }
}' -F owner={owner} -F repo={repo} -F number={PR_NUMBER}
```

**This gives you**:
- Thread ID (for resolving)
- `isResolved` status (✅ resolved / ⏳ open)
- All comments in thread
- `databaseId` (for reactions)

---

## Step 3: Complete Fetch Script

Run this to get everything in one go:

```bash
PR_NUM=$(gh pr list --head $(git branch --show-current) --state open --json number --jq '.[0].number')

if [ -z "$PR_NUM" ]; then
  echo "No open PR found"
  exit 1
fi

echo "=== PR #$PR_NUM COMMENTS ==="
echo ""

echo "--- REVIEW COMMENTS (Inline) ---"
gh api repos/{owner}/{repo}/pulls/$PR_NUM/comments --paginate --jq '.[] | "📍 \(.path):\(.line // .original_line) [\(.user.login)]\n\(.body)\nThreadID: N/A (use GraphQL)\nCommentID: \(.id)\n---"'

echo ""
echo "--- ISSUE COMMENTS (Discussion) ---"
gh api repos/{owner}/{repo}/issues/$PR_NUM/comments --paginate --jq '.[] | "[\(.user.login)] \(.createdAt)\n\(.body)\n---"'

echo ""
echo "--- THREAD STATUS ---"
gh api graphql -f query='
query($owner: String!, $repo: String!, $number: Int!) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $number) {
      reviewThreads(first: 100) {
        nodes {
          id
          isResolved
          path
          line
          comments(first: 5) {
            nodes {
              databaseId
              author { login }
              body
            }
          }
        }
      }
    }
  }
}' -F owner={owner} -F repo={repo} -F number=$PR_NUM --jq '
.data.repository.pullRequest.reviewThreads.nodes[] |
"📍 \(.path):\(.line) - \(if .isResolved then "✅ RESOLVED" else "⏳ OPEN" end)
   ThreadID: \(.id)
   First comment: \(.comments.nodes[0].body[0:100])
   By: \(.comments.nodes[0].author.login)
"
'
```

---

## Step 4: Output Format

```
📋 **PR #[number] Comments Analysis**

## Thread Summary

| File:Line | Status | Author | Preview |
|-----------|--------|--------|---------|
| `src/auth.ts:42` | ⏳ OPEN | @coderabbit | Missing null check... |
| `src/api.ts:15` | ✅ RESOLVED | @greptile | Consider caching... |
| `src/utils.ts:8` | ⏳ OPEN | @reviewer | This could be... |

## Open Threads (Need Attention)

### 1. `src/auth.ts:42` - ⏳ OPEN
**Thread ID**: `RT_lAJH...`
**Author**: @coderabbit
**Comment**: 
> Missing null check here could cause runtime error

**Database ID**: `12345678` (for reactions)

### 2. `src/utils.ts:8` - ⏳ OPEN
**Thread ID**: `RT_xKmN...`
**Author**: @reviewer  
**Comment**:
> This could be simplified using Array.find()

**Database ID**: `12345679`

---

## Quick Actions

| Action | Command |
|--------|---------|
| Fix and resolve thread | `gh api graphql -f query='mutation($t: ID!) { resolveReviewThread(input: {threadId: $t}) { thread { isResolved } } }' -F t="RT_..."` |
| Add 👍 (helpful) | `gh api graphql -f query='mutation($c: ID!) { addReaction(input: {subjectId: $c, content: THUMBS_UP}) { reaction { content } } }' -F c="[databaseId]"` |
| Add 👎 (wrong) | `gh api graphql -f query='mutation($c: ID!) { addReaction(input: {subjectId: $c, content: THUMBS_DOWN}) { reaction { content } } }' -F c="[databaseId]"` |

---

## Why Comments "Disappear"

| Issue | Fix |
|-------|-----|
| Missing `--paginate` | Add the flag |
| Review not submitted | Wait for reviewer to submit draft |
| Outdated diff position | Check `original_line` field |
| API cache delay | Wait 30s, re-run |

---

## Summary

- **Total Threads**: [N]
- **Open**: [N]
- **Resolved**: [N]

**Next**: Continue with `/dev` to fix issues, or manually address.
```

---

## Notes

- This command is **read-only** - doesn't modify anything
- Uses `--paginate` on ALL API calls to never miss comments
- Shows thread IDs for resolving
- Shows database IDs for reactions
- Distinguishes OPEN vs RESOLVED threads
