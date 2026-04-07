#!/usr/bin/env python3
"""
Generate initial system design documentation structure.

Usage:
    python generate_doc.py <system-name> [output-file]

Example:
    python generate_doc.py "AMP Code Proxy" SYSTEM_DESIGN.md
"""

import sys
from datetime import datetime

def generate_doc(system_name: str, output_file: str = "SYSTEM_DESIGN.md"):
    template = f"""# {system_name} - System Design Review

**Version**: 1.0  
**Last Updated**: {datetime.now().strftime("%B %d, %Y")}  
**Author**: System Architecture Analysis

---

## Executive Summary

[TODO: 2-3 paragraphs covering]:
- What the system does (purpose and capabilities)
- Key features and benefits
- Primary use cases
- High-level architecture approach

**Key Capabilities**:
- [TODO: Capability 1]
- [TODO: Capability 2]
- [TODO: Capability 3]

**Primary Use Case**: [TODO: 1-2 sentences describing the main problem this solves]

---

## System Architecture

### High-Level Overview

[TODO: Add ASCII diagram showing major components and data flow]

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Component  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Backend    │
└─────────────┘
```

[TODO: 2-3 paragraphs explaining the architecture]

---

## Core Components

### 1. [Component Name]

**Purpose**: [TODO: What problem does it solve?]

**Technology**: [TODO: Framework, language, key libraries]

**Key Files**:
- `path/to/file` - [TODO: Description]

**Responsibilities**:
- [TODO: Responsibility 1]
- [TODO: Responsibility 2]

---

## Data Flow

### Successful Request Flow

```
1. Client sends request
   ↓
2. [TODO: Component A] processes
   ↓
3. [TODO: Component B] handles
   ↓
4. Response returned
```

---

## Performance Characteristics

### Throughput

- **Current Capacity**: [TODO: X requests/minute]
- **Theoretical Maximum**: [TODO: Y requests/minute]
- **Bottleneck**: [TODO: Primary constraint]

### Latency

| Percentile | Latency | Scenario |
|------------|---------|----------|
| **P50** | [TODO] | Normal operation |
| **P95** | [TODO] | With retries |
| **P99** | [TODO] | With failover |

### Resource Usage

- **Memory**: [TODO: X MB baseline]
- **CPU**: [TODO: X% at normal load]
- **Network**: [TODO: X MB/s average]

---

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VAR_NAME` | `value` | [TODO: What it controls] |

---

## Deployment Considerations

### Production Deployment

**Recommended Setup**:
1. [TODO: Infrastructure recommendation]
2. [TODO: Process management]
3. [TODO: Monitoring setup]

### Security Considerations

**Threats**:
- [TODO: Threat 1]

**Mitigations**:
- [TODO: Mitigation 1]

---

## Known Limitations

### 1. [Limitation Name]

**Description**: [TODO: What the limitation is]

**Impact**: [TODO: How it affects users]

**Workaround**: [TODO: Temporary solution]

---

## Future Enhancements

### High Priority
1. **[Enhancement 1]**: [TODO: Description]

### Medium Priority
2. **[Enhancement 2]**: [TODO: Description]

### Low Priority
3. **[Enhancement 3]**: [TODO: Description]

---

## Appendices

### Appendix A: API Endpoints Reference

[TODO: Document API endpoints]

---

### Appendix B: Troubleshooting Guide

[TODO: Document common issues and solutions]

---

**Document End**
"""
    
    with open(output_file, 'w') as f:
        f.write(template)
    
    print(f"✓ Generated {output_file}")
    print(f"  System: {system_name}")
    print(f"\nNext steps:")
    print(f"  1. Fill in [TODO] sections")
    print(f"  2. Add component details")
    print(f"  3. Document data flows")
    print(f"  4. Add performance metrics")
    print(f"  5. Review and refine")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python generate_doc.py <system-name> [output-file]")
        print("\nExample:")
        print("  python generate_doc.py 'My Application' SYSTEM_DESIGN.md")
        sys.exit(1)
    
    system_name = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else "SYSTEM_DESIGN.md"
    
    generate_doc(system_name, output_file)
