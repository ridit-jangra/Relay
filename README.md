# @ridit/relay

**One port. Any language. Monaco-ready LSP bridge.**

`@ridit/relay` multiplexes any number of language servers over a single WebSocket port using path-based routing. Drop it into any Monaco editor project and get completions, hover, diagnostics, go-to-definition, references, signature help, formatting, and code lenses — wired automatically.

```
ws://127.0.0.1:9721/python      → pylsp / pyright
ws://127.0.0.1:9721/typescript  → typescript-language-server
ws://127.0.0.1:9721/rust        → rust-analyzer
```

---

## Install

```bash
npm install @ridit/relay
# or
bun add @ridit/relay
```

Monaco is a peer dependency — install it separately if you haven't:

```bash
npm install monaco-editor
```

---

## Usage

### Server (Node / Bun)

```typescript
import { Server } from "@ridit/relay";

const server = new Server();

server.register({
  command: "pyright-langserver",
  args: ["--stdio"],
  languageId: "python",
});

server.register({
  command: "typescript-language-server",
  args: ["--stdio"],
  languageId: "typescript",
});

await server.start(9721);
```

### Client (Browser)

```typescript
import * as monaco from "monaco-editor";
import { Client } from "@ridit/relay";

const editor = monaco.editor.create(document.getElementById("app")!, {
  automaticLayout: true,
});

const model = monaco.editor.createModel(
  "print('hello')",
  "python",
  monaco.Uri.file("/workspace/main.py"), // real path required
);

editor.setModel(model);

const client = new Client(monaco);
client.register({ languageId: "python" });
await client.start("/workspace");
```

> **Windows:** pass the workspace path with backslashes — `"C:\\workspace"`.

---

## What gets wired automatically

Once `client.start()` is called, relay registers the following Monaco providers for each language:

| Feature          | Provider                                       |
| ---------------- | ---------------------------------------------- |
| Completions      | `registerCompletionItemProvider`               |
| Hover            | `registerHoverProvider`                        |
| Diagnostics      | `setModelMarkers` via `publishDiagnostics`     |
| Go to Definition | `registerDefinitionProvider`                   |
| Find References  | `registerReferenceProvider`                    |
| Signature Help   | `registerSignatureHelpProvider`                |
| Formatting       | `registerDocumentFormattingEditProvider`       |
| Code Lenses      | `registerCodeLensProvider` (with usage counts) |

---

## API

### `new Server()`

```typescript
server.register(def: LspServerDefinition): this
server.start(port?: number): Promise<void>   // default: 9721
```

**`LspServerDefinition`**

```typescript
{
  command: string;       // binary name or full path
  languageId: string;    // e.g. "python", "typescript"
  args?: string[];       // e.g. ["--stdio"]
  cwd?: string;          // working directory override
}
```

### `new Client(monaco)`

```typescript
client.register(def: LspClientDefinition): this
client.start(workspacePath?: string, port?: number): Promise<void>
client.format_model(model: monaco.editor.ITextModel): Promise<boolean>
client.updateWorkspaceRoot(folderPath: string): Promise<void>
client.dispose(): Promise<void>
```

**`LspClientDefinition`**

```typescript
{
  languageId: string;     // must match server registration
  extensions?: string[];  // file extensions to match, e.g. ["py", "pyw"]
}
```

---

## Windows notes

On Windows, npm-installed language servers are `.cmd` wrappers. Relay resolves these automatically — pass the bare binary name and it will find the right executable:

```typescript
server.register({
  command: "pyright-langserver",
  languageId: "python",
  args: ["--stdio"],
});
```

---

## License

MIT
