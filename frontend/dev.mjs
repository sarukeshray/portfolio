import app from "../backend/server.js";
import { createServer } from "vite";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("./", import.meta.url)));
const vite = await createServer({ server: { strictPort: true } });
app.listen(3001, "127.0.0.1", async () => {
  await vite.listen();
  vite.printUrls();
});
