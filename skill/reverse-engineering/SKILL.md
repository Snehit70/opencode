---
name: reverse-engineering
description: Binary analysis, protocol decoding, Frida/Ghidra workflows
---

# Full System Reconstruction & Reverse Engineering Protocol

## Objectives
- **System Reconstruction**: Rebuild the control flow, state machines, and business logic.
- **Protocol Decoding**: Fully reverse custom network protocols, IPC, and file formats.
- **Endpoint Mapping**: Extract every API endpoint, parameter schema, and return type.
- **Payload Analysis**: Define exact data structures (structs, classes, serialization).

## Deep Analysis Toolchain

| Category | Tool | Primary Use |
|----------|------|-------------|
| **Logic** | **Ghidra / IDA Pro** | Decompilation, type reconstruction, variable renaming. |
| **Network** | **Wireshark / Mitmproxy** | Packet capture, TLS decryption, API replay. |
| **Dynamic** | **Frida** | Tracing specific functions, dumping memory/arguments. |
| **Android** | **JADX / APKTool** | Java/Kotlin source reconstruction. |
| **Binary** | **010 Editor / KaiTai** | Hex editing, binary template mapping. |

---

## Native Binaries (Linux/Windows)

### 1. Structure & Class Reconstruction
Do not just read code; rebuild the source representation.

*   **Identify Structs**: Look for `malloc(size)` calls. The size hints at the struct definition.
*   **Recover vtables**: In C++, identify virtual function tables to map class hierarchies.
*   **Type Propagation**: In Ghidra/IDA, strictly define function prototypes (`void func(int* a, char* b)`). This clarifies the entire call graph.

### 2. Logic & State Machine Mapping
*   **Global State**: Identify global variables that control program flow (flags, state enums).
*   **Switch Cases**: Large switch statements often represent state machines or packet handlers.
*   **Deep Call Graphing**:
    *   Trace critical inputs (e.g., `recv()`, file reads) all the way to their final processing logic.
    *   Rename functions immediately: `sub_4012A` -> `parse_network_packet`.

### 3. IPC & RPC Extraction
*   **Windows**: Look for Named Pipes, COM interfaces, or RPC endpoints.
*   **Linux**: Check DBus, shared memory, or Unix sockets.
*   **Goal**: Document the interface definitions (IDL).

---

## Android System Reconstruction

### 1. API & Network Layer (The "Map")
Recover the full backend API schema from the client code.

*   **Retrofit/OkHttp**: Search for `@GET`, `@POST`, `@Headers`.
    *   *Goal*: Reconstruct a full Swagger/OpenAPI definition.
*   **Serialization**: Look for `Gson`, `Jackson`, or `Protobuf` definitions.
    *   *Action*: Extract the `.proto` files or JSON schemas from the POJO (Plain Old Java Objects) classes.
*   **URL Construction**: Hook string builders or `Uri.parse` to catch dynamically generated endpoints.

### 2. Database & Storage Schema
*   **Room/SQLite**: Find the `@Entity` classes or `SQLiteOpenHelper`.
    *   *Goal*: Reconstruct the ERD (Entity Relationship Diagram) of the local database.
*   **SharedPreferences**: Identify all keys and their expected data types.

### 3. Business Logic Extraction
*   **ViewModel/Presenter**: These classes contain the decision-making logic, separating UI from data.
*   **Native Libraries (.so)**: If logic is hidden in JNI:
    *   Identify `native` methods in Java.
    *   Load the `.so` in Ghidra.
    *   Match `Java_com_package_Class_method` exports to the native logic.

---

## Protocol & Payload Analysis

### 1. Network Traffic (MITM)
*   **Setup**: Mitmproxy with transparent proxying + Frida SSL Unpinning.
*   **Correlation**: Match captured HTTP requests to the Retrofit interfaces found in Static Analysis.
*   **Unknown Blobs**: If payloads look random:
    *   Check for compression (`GZIP`, `ZLIB`).
    *   Check for custom encryption (Hook `AES`, `RSA` functions in Frida to dump keys).
    *   Check for Protobuf (look for field IDs and wire types).

### 2. Frida Tracing for Logic Verification
Use Frida to confirm your static analysis hypotheses.

```javascript
// Example: Dump full JSON payload before encryption
var EncryptionClass = Java.use("com.example.app.net.Encryption");
EncryptionClass.encrypt.implementation = function(inputString) {
    console.log("[*] Unencrypted Payload: " + inputString);
    return this.encrypt(inputString); // Call original
};
```

---

## Reconstruction Deliverables

1.  **API Documentation**: Full list of endpoints, headers, bodies (OpenAPI format).
2.  **Data Models**: JSON schemas, Protobuf definitions, SQL schema.
3.  **Logic Flow**: Sequence diagrams for critical actions (Login, Purchase, Sync).
4.  **Secrets/Config**: Hardcoded API keys, encryption keys, seed values.
