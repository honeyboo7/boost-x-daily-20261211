// boost-x-daily entry: the scored work is the 4 quote posts listed in
// POSTS.json. This program only copies that file to the output directory.
import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

await mkdir(outDir, { recursive: true });
await copyFile(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
