// main.ts — entrypoint for boost-x-daily-20261129-0000.
// Copies POSTS.json from the repository root to the output directory.
// Node 22 stdlib only: no imports beyond node:fs and node:path, no network.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "POSTS.json"), join(outDir, "POSTS.json"));
