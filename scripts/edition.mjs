import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  renameSync,
  readFileSync,
} from "node:fs";
const code = process.argv[2];
if (!["pt", "en"].includes(code)) throw Error("Use pt or en");
const env = { ...process.env, EDITION: code, NEXT_TELEMETRY_DISABLED: "1" };
if (env.SHOW_ART === "yes" && !existsSync("public/cover.jpg"))
  throw Error("Missing authorized cover");
const result = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  { stdio: "inherit", env },
);
if (result.status !== 0) process.exit(1);
mkdirSync("release", { recursive: true });
const dest = "release/" + code;
if (existsSync(dest)) renameSync(dest, dest + "-" + Date.now());
cpSync("out", dest, { recursive: true });
