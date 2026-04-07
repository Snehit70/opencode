---
name: graphql
description: Schema design, resolvers, N+1 prevention, GraphQL best practices
---

# GraphQL Standards

**Philosophy**: GraphQL is a contract. Design your schema for clients, not your database.

## 1. Schema Design

### Naming Conventions
- **Types**: PascalCase (`User`, `BlogPost`)
- **Fields**: camelCase (`firstName`, `createdAt`)
- **Enums**: SCREAMING_SNAKE_CASE (`ORDER_STATUS`, `PENDING`)
- **Mutations**: verbNoun (`createUser`, `updatePost`, `deleteComment`)
- **Queries**: noun or getNoun (`user`, `users`, `getOrderById`)

### Type Design
```graphql
# GOOD: Domain-focused, not database-focused
type User {
  id: ID!
  displayName: String!           # Computed from firstName + lastName
  avatar: Image                  # Separate type, not just URL string
  posts(first: Int, after: String): PostConnection!  # Paginated
}

# BAD: Database dump
type User {
  id: Int!
  first_name: String
  last_name: String
  avatar_url: String
  created_at: String
  updated_at: String
  is_deleted: Boolean
}
```

### Nullability Rules
- **Rule**: Fields are nullable by default. Only use `!` when GUARANTEED non-null.
- **Rule**: List items should usually be non-null: `[User!]!` not `[User]`
- **Why**: Partial responses are better than complete failures.

---

## 2. Pagination

### Always Use Cursor-Based (Relay-style)
```graphql
type Query {
  users(first: Int, after: String, last: Int, before: String): UserConnection!
}

type UserConnection {
  edges: [UserEdge!]!
  pageInfo: PageInfo!
  totalCount: Int
}

type UserEdge {
  cursor: String!
  node: User!
}

type PageInfo {
  hasNextPage: Boolean!
  hasPreviousPage: Boolean!
  startCursor: String
  endCursor: String
}
```

### Why Not Offset?
- Offset is slow on large datasets.
- Items shift when data changes (duplicates/missing items).
- Cursors are stable and performant.

---

## 3. Mutations

### Input Types
```graphql
# GOOD: Dedicated input type
input CreateUserInput {
  email: String!
  name: String!
  role: UserRole = MEMBER
}

type Mutation {
  createUser(input: CreateUserInput!): CreateUserPayload!
}

# Payload includes the created object AND potential errors
type CreateUserPayload {
  user: User
  errors: [UserError!]!
}

type UserError {
  field: String
  message: String!
  code: ErrorCode!
}
```

### Mutation Rules
- **Rule**: One mutation = one action. No "upsert" mutations.
- **Rule**: Return the affected object(s) so client can update cache.
- **Rule**: Use payload types with errors, not exceptions for business logic.

---

## 4. N+1 Problem (CRITICAL)

### The Problem
```graphql
query {
  users {      # 1 query
    posts {    # N queries (one per user)
      title
    }
  }
}
```

### Solution: DataLoader
```python
from aiodataloader import DataLoader

# Batch function: receives list of user_ids, returns list of post-lists
async def batch_load_posts(user_ids: list[str]) -> list[list[Post]]:
    posts = await db.query(
        "SELECT * FROM posts WHERE user_id = ANY($1)", 
        user_ids
    )
    # Group by user_id, maintaining order
    posts_by_user = defaultdict(list)
    for post in posts:
        posts_by_user[post.user_id].append(post)
    return [posts_by_user.get(uid, []) for uid in user_ids]

# Create loader per-request
def get_context(request):
    return {
        "posts_loader": DataLoader(batch_load_posts)
    }

# In resolver
async def resolve_posts(user, info):
    return await info.context["posts_loader"].load(user.id)
```

### Rules
- **Rule**: Create DataLoader per-request (they cache within request).
- **Rule**: EVERY relationship field should use a loader.
- **Rule**: Monitor query count in development.

---

## 5. Authentication & Authorization

### Context Setup
```python
async def get_context(request):
    token = request.headers.get("Authorization", "").replace("Bearer ", "")
    user = await verify_token(token) if token else None
    
    return {
        "user": user,
        "loaders": create_loaders(),
    }
```

### Field-Level Authorization
```python
@strawberry.type
class User:
    id: strawberry.ID
    email: str
    
    @strawberry.field
    def salary(self, info) -> Optional[float]:
        current_user = info.context["user"]
        # Only self or admin can see salary
        if current_user and (current_user.id == self.id or current_user.is_admin):
            return self._salary
        return None
```

### Directive-Based (cleaner)
```graphql
directive @auth(requires: Role = USER) on FIELD_DEFINITION

type Query {
  me: User @auth
  adminDashboard: Dashboard @auth(requires: ADMIN)
}
```

---

## 6. Error Handling

### Types of Errors

| Error Type | How to Handle |
|------------|---------------|
| **Syntax/Validation** | GraphQL handles automatically (400) |
| **Authentication** | Return null + error in extensions, or use error type |
| **Business Logic** | Return in payload's `errors` field |
| **System Errors** | Let bubble up, log, return generic message |

### Error Response Pattern
```json
{
  "data": {
    "createUser": {
      "user": null,
      "errors": [
        {
          "field": "email",
          "message": "Email already in use",
          "code": "DUPLICATE_EMAIL"
        }
      ]
    }
  }
}
```

---

## 7. Performance

### Query Complexity Limiting
```python
# Prevent abusive queries
@strawberry.type
class Query:
    @strawberry.field(complexity=1)
    def user(self, id: ID) -> User: ...
    
    @strawberry.field(complexity=lambda info, first: first * 2)
    def users(self, first: int = 10) -> list[User]: ...

# Reject queries over threshold
schema = strawberry.Schema(
    query=Query,
    extensions=[
        MaxComplexityExtension(max_complexity=100)
    ]
)
```

### Query Depth Limiting
```python
# Prevent deeply nested queries
extensions=[
    MaxDepthExtension(max_depth=10)
]
```

### Persisted Queries
- **Rule**: In production, use persisted queries (whitelist of allowed queries).
- **Why**: Prevents arbitrary queries, enables caching, reduces payload size.
