import * as monaco from "monaco-editor";
import { Client } from "../../../src/client/client";
import "monaco-editor/min/vs/editor/editor.main.css";
import "./style.css";

const el = document.querySelector<HTMLDivElement>("#app")!;

const editor = monaco.editor.create(el, {
  automaticLayout: true,
  fontFamily: "monospace",
});
const model = monaco.editor.createModel(
  "print('hello relay')",
  "python",
  monaco.Uri.file("C:/workspace/test.py"),
);

editor.setModel(model);

const lspClient = new Client(monaco);
lspClient.register({ languageId: "python" });
lspClient.start("C:\\workspace");
