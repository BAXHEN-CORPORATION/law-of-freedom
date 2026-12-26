import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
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
    const links = Array.from(
      html.matchAll(/href="(https:\/\/whop\.com\/checkout\/[^"]+)"/g),
      (match) => match[1],
    );
    if (process.env.OPEN_SALES === "yes") {
      assert.equal(links.length, 2);
      if (process.env.SHOW_ART !== "no") {
        assert.ok(html.includes("/cover.jpg"));
        assert.deepEqual(readFileSync(dir + "/cover.jpg"), readFileSync("storefront/" + id + ".jpg"));
      }
      for (const link of links)
        assert.equal(createHash("sha256").update(link).digest("hex"), b.checkoutHash);
    } else assert.equal(html.includes("whop.com/checkout/"), false);
  });
}
