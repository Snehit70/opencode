---
name: debugging
description: Systematic debugging, logging strategies, profiling, root cause analysis
---

# Debugging Standards

**Philosophy**: Debugging is not guessing. It's the scientific method applied to code.

## 1. The Debugging Protocol

### Step 1: Reproduce Reliably
- **Rule**: Before fixing, you MUST reproduce the bug consistently.
- **Rule**: Document exact steps, inputs, environment.
- **Ban**: "It works on my machine" without investigation.

### Step 2: Isolate the Problem
- **Rule**: Binary search the codebase. Comment out half, see if bug persists.
- **Rule**: Reduce to minimal reproduction case.
- **Question**: When did it last work? What changed since then?

### Step 3: Understand Before Fixing
- **Rule**: Explain WHY the bug happens before writing a fix.
- **Ban**: Random changes hoping something works (shotgun debugging).

### Step 4: Verify the Fix
- **Rule**: Confirm the original reproduction case now passes.
- **Rule**: Check for regressions in related functionality.
- **Rule**: Add a test that would catch this bug.

---

## 2. Debugging Tools by Domain

### Python
```python
# Quick inspection
import pdb; pdb.set_trace()  # Interactive debugger
breakpoint()  # Python 3.7+ (same as above)

# Better: Use ipdb or pudb for enhanced experience
import ipdb; ipdb.set_trace()
```

### JavaScript/TypeScript
```javascript
debugger;  // Browser/Node debugger
console.trace();  // Stack trace
console.table(data);  // Tabular data
```

### Network
- **Chrome DevTools**: Network tab, preserve log, throttling
- **curl -v**: Verbose HTTP requests
- **mitmproxy**: Intercept and inspect traffic

### Database
- **EXPLAIN ANALYZE**: Query performance
- **Enable query logging**: See actual queries
- **Check indexes**: Missing indexes cause slowdowns

---

## 3. Common Bug Patterns

| Symptom | Likely Cause | Investigation |
|---------|--------------|---------------|
| Works locally, fails in prod | Environment diff | Check env vars, dependencies, configs |
| Intermittent failures | Race condition | Add logging, check async/await, locks |
| Slow performance | N+1 queries, missing index | Profile, check query count |
| Memory leak | Unclosed resources, event listeners | Heap snapshots, check cleanup |
| "Undefined" errors | Null/undefined propagation | Trace data flow backwards |

---

## 4. Logging for Debugging

### Strategic Log Placement
```python
# Log at boundaries
log.info("api_request", endpoint=path, user_id=user.id)
# ... processing ...
log.info("api_response", status=200, duration_ms=elapsed)

# Log decisions
log.debug("cache_decision", hit=False, key=cache_key, reason="expired")

# Log state changes
log.info("order_status_change", order_id=id, from_status=old, to_status=new)
```

### What to Log
- **Always**: Errors with stack traces, auth events, state transitions
- **Debug**: Variable values, loop iterations, branch decisions
- **Never**: Passwords, tokens, PII, credit cards

---

## 5. Profiling

### When to Profile
- **Rule**: Profile BEFORE optimizing. Measure, don't guess.
- **Rule**: Focus on the hot path. 80% of time in 20% of code.

### Python Profiling
```python
# cProfile for CPU
python -m cProfile -s cumtime script.py

# memory_profiler for memory
@profile
def my_function():
    ...
```

### Frontend Profiling
- **Chrome DevTools Performance tab**: Record, analyze flame chart
- **Lighthouse**: Overall performance audit
- **React DevTools Profiler**: Component render times

---

## 6. Rubber Duck Debugging

When stuck:
1. Explain the problem out loud (to a duck, colleague, or AI)
2. Describe what SHOULD happen
3. Describe what ACTUALLY happens
4. Walk through the code line by line

Often, you'll find the bug while explaining.
