import editions from "./editions.json";
const host = (process.env.URL || "").replace(/^https?:\/\//, "").split("/")[0];
const site = process.env.SITE_NAME || "";
const mapped =
  site === "baxhen-liberdade" || host === editions.pt.host
    ? "pt"
    : site === "baxhen-freedom" || host === editions.en.host
      ? "en"
      : "";
const id = process.env.EDITION || mapped || (process.env.NETLIFY ? "" : "pt");
if ((id !== "pt" && id !== "en") || (mapped && id !== mapped))
  throw Error("Set EDITION=pt or EDITION=en to match the site");
export const book = editions[id];
export const pt = id === "pt";
export const showArt = process.env.SHOW_ART === "yes";
export const playlist = "https://www.youtube.com/playlist?list=" + book.list;
export const live = process.env.OPEN_SALES === "yes";
if (live) {
  const u = new URL(book.checkout);
  if (
    u.protocol !== "https:" ||
    !["whop.com", "www.whop.com"].includes(u.hostname) ||
    u.pathname.length < 6 ||
    book.checkout === editions[pt ? "en" : "pt"].checkout
  )
    throw Error("Review Whop checkout for this edition");
}
