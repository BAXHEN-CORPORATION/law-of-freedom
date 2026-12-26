import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  renameSync,
  copyFileSync,
  readFileSync,
} from "node:fs";
const isCloud = process.argv[2] === "netlify";
const project = process.env.SITE_NAME;
const detect = project === "baxhen-liberdade" ? "pt" : project === "baxhen-freedom" ? "en" : "";
const code = isCloud ? (process.env.EDITION || detect) : process.argv[2];
if (!["pt", "en"].includes(code)) throw Error("Use pt or en");
const env = { ...process.env, EDITION: code, NEXT_TELEMETRY_DISABLED: "1" };
const selling = env.OPEN_SALES === "yes";
if (selling && !env.SHOW_ART) env.SHOW_ART = "yes";
// Live builds only use the small, finished book covers for the storefront.
const art = (selling ? "storefront/" : "jackets/") + code + ".jpg";
if (existsSync("public/cover.jpg")) {
  mkdirSync("release", { recursive: true });
  renameSync("public/cover.jpg", "release/previous-" + Date.now() + ".jpg");
}
if (env.SHOW_ART === "yes") {
  if (!existsSync(art)) throw Error("Missing authorized cover " + art);
  mkdirSync("public", { recursive: true });
  copyFileSync(art, "public/cover.jpg");
}
const result = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  { stdio: "inherit", env },
);
if (result.status !== 0) process.exit(1);
const html = readFileSync("out/index.html", "utf8");
const editions = JSON.parse(readFileSync("lib/editions.json", "utf8"));
const selected = editions[code];
const other = editions[code === "pt" ? "en" : "pt"];
if (!html.includes(selected.host) || !html.includes(selected.list)
  || html.includes(other.list)
  || (env.OPEN_SALES === "yes" ? (!env.WHOP_CHECKOUT || !html.includes(env.WHOP_CHECKOUT)) : html.includes("whop.com/checkout/"))
  || existsSync("out/cover.jpg") !== (env.SHOW_ART === "yes")
  || (env.SHOW_ART === "yes" && (!html.includes("/cover.jpg")
    || !readFileSync("out/cover.jpg").equals(readFileSync(art))))) {
  throw Error("Edition, purchase link or cover gating failed");
}
if (isCloud) process.exit(0);
mkdirSync("release", { recursive: true });
const dest = "release/" + code;
if (existsSync(dest)) renameSync(dest, dest + "-" + Date.now());
cpSync("out", dest, { recursive: true });
