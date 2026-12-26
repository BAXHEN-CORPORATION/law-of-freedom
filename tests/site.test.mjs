import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const editions = JSON.parse(readFileSync("lib/editions.json", "utf8"));
for (const [id, b] of Object.entries(editions)) {
  test(id, () => {
    const dir = "release/" + id;
    const other = editions[id === "pt" ? "en" : "pt"];
    const html = readFileSync(dir + "/index.html", "utf8");
    for (const val of [
      b.name,
      b.list,
      b.host,
      b.lang,
      b.price,
      "Leonardo R. Batista",
      'href="#excerpt"',
    ])
      assert.ok(html.includes(val), val);
    for (const val of [
      other.host,
      other.list,
      other.name,
      "hreflang=",
      "navigator.language",
    ])
      assert.equal(html.includes(val), false, val);
    assert.equal(
      readdirSync(dir, { recursive: true }).some((x) =>
        /\.(pdf|docx|epub|zip)$/i.test(x),
      ),
      false,
    );
    assert.ok(
      !html.includes('href="https://whop.com') ||
        (html.includes(b.checkout) && b.checkout.length > 0),
    );
  });
}
