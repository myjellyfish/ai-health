import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(root, "index.html"), "utf8");

const styleOpen = html.indexOf("<style>") + "<style>".length;
const styleClose = html.indexOf("</style>");
const style = html.slice(styleOpen, styleClose);

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scripts.length < 2) throw new Error("未找到两个 script 块");
const engine = scripts[0][1];
const app = scripts[1][1];

const head = html.slice(0, styleOpen - "<style>".length);
const body = html.slice(styleClose + "</style>".length, scripts[0].index);

const newHtml =
  head + '<link rel="stylesheet" href="styles.css">\n' +
  body +
  '<script src="engine.js"></script>\n' +
  '<script src="app.js"></script>\n' +
  "</body>\n</html>\n";

mkdirSync(join(root, "web"), { recursive: true });
writeFileSync(join(root, "web", "styles.css"), style.trim() + "\n", "utf8");
writeFileSync(join(root, "web", "engine.js"), engine.trim() + "\n", "utf8");
writeFileSync(join(root, "web", "app.js"), app.trim() + "\n", "utf8");
writeFileSync(join(root, "web", "index.html"), newHtml, "utf8");
console.log("已生成 web/ 下四个文件");
