---
name: refactoring
description: Safe refactoring patterns, code smells, when to extract, incremental improvement
---

# Refactoring Standards

**Philosophy**: Refactoring is changing code structure without changing behavior. Always have tests first.

## 1. The Golden Rules

### Rule 1: Tests First
- **Never** refactor without passing tests covering the code.
- If no tests exist, write characterization tests first.
- Run tests after EVERY small change.

### Rule 2: Small Steps
- **Rule**: One refactoring at a time. Commit frequently.
- **Ban**: "Big bang" rewrites. They always fail.
- **Pattern**: Red → Green → Refactor (but only refactor on green).

### Rule 3: Behavior Preservation
- **Rule**: After refactoring, all tests must still pass.
- **Rule**: If behavior changes, it's not refactoring—it's a feature change.

---

## 2. Code Smells → Refactorings

| Smell | Description | Refactoring |
|-------|-------------|-------------|
| **Long Function** | Function > 20 lines | Extract Function |
| **Long Parameter List** | > 3 parameters | Introduce Parameter Object |
| **Duplicate Code** | Same code in multiple places | Extract Function/Class |
| **Feature Envy** | Method uses another class's data more than its own | Move Method |
| **Data Clumps** | Same group of variables appear together | Extract Class |
| **Primitive Obsession** | Using primitives instead of small objects | Replace Primitive with Object |
| **Switch Statements** | Complex switch on type | Replace with Polymorphism |
| **Speculative Generality** | "We might need this someday" | Remove unused abstractions |
| **Dead Code** | Unreachable or unused code | Delete it |
| **Comments** | Comments explaining bad code | Refactor so code is self-explanatory |

---

## 3. Common Refactoring Patterns

### Extract Function
```python
# Before
def process_order(order):
    # validate
    if not order.items:
        raise ValueError("Empty order")
    if order.total < 0:
        raise ValueError("Invalid total")
    # process
    for item in order.items:
        update_inventory(item)
    charge_payment(order)

# After
def process_order(order):
    validate_order(order)
    process_items(order)
    charge_payment(order)

def validate_order(order):
    if not order.items:
        raise ValueError("Empty order")
    if order.total < 0:
        raise ValueError("Invalid total")

def process_items(order):
    for item in order.items:
        update_inventory(item)
```

### Replace Conditional with Polymorphism
```python
# Before
def calculate_pay(employee):
    if employee.type == "hourly":
        return employee.hours * employee.rate
    elif employee.type == "salary":
        return employee.salary / 12
    elif employee.type == "commission":
        return employee.base + employee.sales * 0.1

# After
class HourlyEmployee:
    def calculate_pay(self):
        return self.hours * self.rate

class SalariedEmployee:
    def calculate_pay(self):
        return self.salary / 12

class CommissionEmployee:
    def calculate_pay(self):
        return self.base + self.sales * 0.1
```

### Introduce Parameter Object
```python
# Before
def search(query, page, limit, sort_by, sort_order, filters):
    ...

# After
@dataclass
class SearchParams:
    query: str
    page: int = 1
    limit: int = 20
    sort_by: str = "relevance"
    sort_order: str = "desc"
    filters: dict = field(default_factory=dict)

def search(params: SearchParams):
    ...
```

---

## 4. When NOT to Refactor

- **Deadline pressure**: Ship first, refactor later (but actually do it later).
- **No tests**: Write tests first, then refactor.
- **Working on a bug fix**: Fix the bug minimally, refactor separately.
- **Code is being deleted soon**: Don't polish what you're throwing away.

---

## 5. Incremental Improvement

### The Boy Scout Rule
> Leave the code better than you found it.

- **Rule**: When touching a file, make one small improvement.
- **Examples**: Rename a variable, extract a helper, add a type hint.
- **Ban**: Scope creep. Limit to 5-minute improvements.

### Strangler Fig Pattern (for legacy)
1. Build new implementation alongside old.
2. Gradually route traffic to new.
3. Delete old when fully migrated.
4. Never "stop the world" for rewrites.
