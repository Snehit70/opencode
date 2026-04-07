---
name: typescript
description: TypeScript best practices, type safety patterns, and common pitfalls. Use when implementing TypeScript or reviewing types.
---

# TypeScript Best Practices

Type-safe development patterns for robust applications.

## When to Use

- Writing TypeScript code
- Reviewing type definitions
- Debugging type errors
- Designing APIs with type safety

## Type Safety Principles

### Input → Validate → Business → Output

```typescript
// Input layer: unknown
function processInput(data: unknown) {
  // Type guard validates
  if (!isUserData(data)) {
    throw new Error('Invalid data');
  }
  // Business layer: type guaranteed
  return processData(data);
}

// Type guards
function isUserData(data: unknown): data is UserData {
  return (
    typeof data === 'object' &&
    data !== null &&
    'name' in data &&
    typeof data.name === 'string'
  );
}
```

## No `any` Policy

```typescript
// ❌ Bad
function process(data: any) {
  return data.value;
}

// ✅ Good
function process(data: unknown) {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Invalid data');
  }
  if (!('value' in data)) {
    throw new Error('Missing value');
  }
  return data.value;
}
```

## Strict Type Patterns

### Use `unknown` for External Data

```typescript
// API responses
const response = await fetch('/api/data');
const data: unknown = await response.json();

// Validate before use
if (isApiResponse(data)) {
  return data.users;
}
```

### Avoid Type Assertions

```typescript
// ❌ Bad - unsafe assertion
const user = data as User;

// ✅ Good - validation function
function parseUser(data: unknown): User {
  if (!isUser(data)) throw new Error('Invalid user');
  return data;
}
```

### Use Discriminated Unions

```typescript
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string };

function handleResult<T>(result: Result<T>) {
  if (result.success) {
    console.log(result.data); // TypeScript knows data exists
  } else {
    console.error(result.error); // TypeScript knows error exists
  }
}
```

## Common Patterns

### API Client with Zod

```typescript
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

type User = z.infer<typeof UserSchema>;

async function fetchUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  const data = await response.json();
  return UserSchema.parse(data); // Runtime validation
}
```

### Generic Functions

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { name: 'Alice', age: 30 };
const name = getProperty(user, 'name'); // Type: string
```

### Utility Types

```typescript
// Partial - all fields optional
type PartialUser = Partial<User>;

// Required - all fields required
type RequiredUser = Required<User>;

// Pick - select fields
type UserPreview = Pick<User, 'id' | 'name'>;

// Omit - exclude fields
type UserWithoutId = Omit<User, 'id'>;

// Record - object with specific keys/values
type UserRoles = Record<string, 'admin' | 'user' | 'guest'>;
```

## tsconfig.json

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitOverride": true,
    "exactOptionalPropertyTypes": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## Common Pitfalls

| Don't | Do |
|-------|-----|
| `any` | `unknown` + type guard |
| `as Type` | Validation function |
| `@ts-ignore` | Fix the type error |
| `object` | Specific type or `Record` |
| Implicit `any` | Explicit types |

## Checklist

- [ ] No `any` types
- [ ] External data validated with type guards
- [ ] Strict mode enabled
- [ ] No type assertions without validation
- [ ] Discriminated unions for result types
- [ ] Generic types where appropriate
