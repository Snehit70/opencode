# GitHub CLI - PR Review Operations

Focused commands for PR review workflow. Part of dev-loop-v3 skill.

---

## Comment Fetching (Multiple Methods)

### Method 1: Combined View (Recommended First)

Gets both issue comments AND review comments in one call:

```bash
gh pr view [PR_NUMBER] --comments
```

**Limitation**: Truncates long comments. Use for overview.

---

### Method 2: Full Review Comments (API)

Gets ALL review comments (inline code comments) with full content:

```bash
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments \
  --paginate \
  --jq '.[] | "📍 \(.path):\(.line // .original_line)\n\(.body)\n---"'
```

**Key flags**:
- `--paginate` - gets ALL pages (critical for large PRs)
- `--jq` - formats output for readability

---

### Method 3: Issue Comments (General Discussion)

Comments on the PR itself (not inline):

```bash
gh api repos/{owner}/{repo}/issues/{PR_NUMBER}/comments \
  --paginate \
  --jq '.[] | "[\(.user.login)] \(.body)"'
```

---

### Method 4: Review Threads (Resolved Status)

Shows which threads are resolved vs open:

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
              id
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

**Output includes**:
- Thread ID (for resolving)
- `isResolved` status
- All comments in thread with databaseId

---

### Why Comments "Disappear"

| Issue | Solution |
|-------|----------|
| Pagination not used | Add `--paginate` flag |
| Review not submitted yet | Wait for reviewer to submit |
| Draft comments | Draft reviews aren't visible |
| Outdated diff position | Check `original_line` field |
| Permissions | Verify you have read access |

---

## Resolving Conversations

### Step 1: Get Thread ID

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
          comments(first: 1) {
            nodes { databaseId body }
          }
        }
      }
    }
  }
}' -F owner={owner} -F repo={repo} -F number={PR_NUMBER}
```

### Step 2: Resolve Thread

```bash
gh api graphql -f query='
mutation($threadId: ID!) {
  resolveReviewThread(input: {threadId: $threadId}) {
    thread {
      id
      isResolved
    }
  }
}' -F threadId="RT_[THREAD_ID]"
```

### Step 3: Verify

```bash
gh api graphql -f query='
query($threadId: ID!) {
  node(id: $threadId) {
    ... on PullRequestReviewThread {
      isResolved
    }
  }
}' -F threadId="RT_[THREAD_ID]"
```

---

## Unresolving Conversations

If you resolved by mistake:

```bash
gh api graphql -f query='
mutation($threadId: ID!) {
  unresolveReviewThread(input: {threadId: $threadId}) {
    thread {
      id
      isResolved
    }
  }
}' -F threadId="RT_[THREAD_ID]"
```

---

## Adding Reactions (Thumbs Up/Down)

### Step 1: Get Comment ID

From review threads query above, grab `databaseId` of the comment.

Or fetch directly:

```bash
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments \
  --jq '.[] | {id: .id, databaseId: .databaseId, body: .body[0:50]}'
```

### Step 2: Add Reaction

```bash
gh api graphql -f query='
mutation($commentId: ID!, $content: ReactionContent!) {
  addReaction(input: {subjectId: $commentId, content: $content}) {
    reaction {
      content
      user { login }
    }
  }
}' -F commentId="[COMMENT_DATABASE_ID]" -F content="THUMBS_UP"
```

### Available Reactions

| Content | Emoji |
|---------|-------|
| `THUMBS_UP` | 👍 |
| `THUMBS_DOWN` | 👎 |
| `LAUGH` | 😄 |
| `HOORAY` | 🎉 |
| `CONFUSED` | 😕 |
| `HEART` | ❤️ |
| `ROCKET` | 🚀 |
| `EYES` | 👀 |

### Remove Reaction

```bash
gh api graphql -f query='
mutation($commentId: ID!, $content: ReactionContent!) {
  removeReaction(input: {subjectId: $commentId, content: $content}) {
    reaction {
      content
    }
  }
}' -F commentId="[COMMENT_DATABASE_ID]" -F content="THUMBS_UP"
```

---

## Replying to Comments

### Method 1: Reply to Review Comment

```bash
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments \
  -X POST \
  -f body="Your reply text here" \
  -f in_reply_to="[COMMENT_ID]"
```

### Method 2: Reply via GraphQL (Recommended)

```bash
gh api graphql -f query='
mutation($pullRequestId: ID!, $body: String!, $inReplyTo: ID!) {
  addPullRequestReviewThreadReply(input: {
    pullRequestId: $pullRequestId,
    body: $body,
    inReplyTo: $inReplyTo
  }) {
    comment {
      id
      body
    }
  }
}' \
  -F pullRequestId="PR_[PR_NODE_ID]" \
  -F body="Your reply" \
  -F inReplyTo="[COMMENT_ID]"
```

**Note**: You need the PR's node ID (not number):

```bash
gh pr view [PR_NUMBER] --json id --jq '.id'
```

---

## Complete Comment Fetch Script

One command to get everything:

```bash
# Get all comments with full context
echo "=== ISSUE COMMENTS ===" && \
gh api repos/{owner}/{repo}/issues/{PR_NUMBER}/comments --paginate --jq '.[] | "[\(.user.login)] \(.createdAt)\n\(.body)\n---"' && \
echo "" && \
echo "=== REVIEW COMMENTS ===" && \
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments --paginate --jq '.[] | "📍 \(.path):\(.line // .original_line) [\(.user.login)]\n\(.body)\n---"' && \
echo "" && \
echo "=== THREAD STATUS ===" && \
gh api graphql -f query='
query($owner: String!, $repo: String!, $number: Int!) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $number) {
      reviewThreads(first: 100) {
        nodes {
          isResolved
          path
          line
          comments(first: 1) { nodes { author { login } body } }
        }
      }
    }
  }
}' -F owner={owner} -F repo={repo} -F number={PR_NUMBER} --jq '.data.repository.pullRequest.reviewThreads.nodes[] | "\(.path):\(.line) - \(if .isResolved then "✅ RESOLVED" else "⏳ OPEN" end)"'
```

---

## Quick Reference

| Action | Command |
|--------|---------|
| Get all review comments | `gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments --paginate` |
| Get thread status | GraphQL query with `reviewThreads` |
| Resolve thread | `resolveReviewThread` mutation |
| Unresolve thread | `unresolveReviewThread` mutation |
| Add 👍 | `addReaction` with `THUMBS_UP` |
| Add 👎 | `addReaction` with `THUMBS_DOWN` |
| Reply to comment | `addPullRequestReviewThreadReply` mutation |

---

## Troubleshooting

### "Comment not found"

- Use `databaseId` not `id` for reactions
- `databaseId` is numeric, `id` is base64

### "Thread not found"

- Thread ID format: `RT_[encoded]`
- Get from `reviewThreads` query

### "New comments not appearing"

1. Run with `--paginate`
2. Check if review is draft (not submitted)
3. Wait 30s for API cache
4. Use GraphQL directly (fresher than REST)

### Pagination Tips

Always use `--paginate` for:
- PRs with >30 comments
- Getting all threads
- Ensuring nothing is missed

```bash
gh api repos/{owner}/{repo}/pulls/{PR_NUMBER}/comments --paginate --jq 'length'
```
