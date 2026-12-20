// Write the finished page into dist/index.html, so it reads without JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("./dist-ssr/entry-server.js");
const page = await readFile("dist/index.html", "utf8");
const slot = '<div id="root"></div>';
if (!page.includes(slot)) throw new Error("no empty #root in dist/index.html");
await writeFile("dist/index.html", page.replace(slot, () => `<div id="root">${render()}</div>`));
await rm("dist-ssr", { recursive: true });
