# A Lei da Liberdade / The Law of Freedom

One Next.js project. Two separate static Netlify sites. Set EDITION to pt or en. The names baxhen-liberdade and baxhen-freedom also select the matching build. Use Node 24, pnpm install --frozen-lockfile, pnpm build:all, pnpm test and pnpm preview. Local ports are 4391 and 4392.

Deploy the root with pnpm build and publish out. The default preview uses a typographic cover and has no payment link. To preview private print-resolution artwork locally, supply jackets/pt.jpg and jackets/en.jpg and set SHOW_ART=yes with sales off.

Production uses WHOP_CHECKOUT for the edition, OPEN_SALES=yes and INDEX_SITE=yes. The build checks the URL’s SHA-256 digest against the expected edition in lib/editions.json. It copies only the corresponding 600 × 960 storefront thumbnail and verifies the output. Set SHOW_ART=no to fall back to the typographic cover. Keep manuscripts, print files, original artwork, credentials and customer data out of this public repository.
