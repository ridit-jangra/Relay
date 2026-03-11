import { Server } from "@ridit/relay";

const server = new Server();
server.register({
  command:
    "C:\\Users\\Time Machine\\AppData\\Roaming\\npm\\pyright-langserver.cmd", // use your own path
  languageId: "python",
  args: ["--stdio"],
});
server.start();
