import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(here, "..");
const distDir = resolve(pkgRoot, "dist");
mkdirSync(distDir, { recursive: true });

const tokens = readFileSync(resolve(pkgRoot, "src/styles/tokens.css"), "utf8");
const components = readFileSync(resolve(pkgRoot, "src/styles/components.css"), "utf8");
writeFileSync(resolve(distDir, "styles.css"), `${tokens}\n\n${components}`, "utf8");
copyFileSync(resolve(pkgRoot, "src/styles/tokens.css"), resolve(distDir, "tokens.css"));
console.log("Copied @nexteraa/next-kit styles.css & tokens.css to dist/");
