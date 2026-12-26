import { build } from "vite";
import { readFile, writeFile, mkdir, unlink } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

await build();
const tempDirectory = resolve(".prerender");
await mkdir(tempDirectory, { recursive: true });
await build({
  build: {
    ssr: "src/entry-server.tsx",
    outDir: tempDirectory,
    emptyOutDir: false,
    rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
  },
});
const entry = resolve(tempDirectory, "entry-server.mjs");
try {
  const { render } = await import(pathToFileURL(entry).href);
  const htmlPath = resolve("dist/index.html");
  const html = await readFile(htmlPath, "utf8");
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder))
    throw new Error("Contêiner de pré-renderização não encontrado.");
  await writeFile(
    htmlPath,
    html.replace(placeholder, `<div id="root">${render()}</div>`),
  );
  console.log("Página pré-renderizada: conteúdo disponível sem JavaScript.");
} finally {
  await unlink(entry);
}
