# A Lei da Liberdade / The Law of Freedom

One Next.js project. Two separate static Netlify sites. Set EDITION to pt or en. The names baxhen-liberdade and baxhen-freedom also select the matching build. Use Node 24, pnpm install --frozen-lockfile, pnpm build:all, pnpm test and pnpm preview. Local ports are 4391 and 4392.

Deploy the root with pnpm build and publish out. Never point the publication directory to the manuscript folder. The default preview uses a typographic cover and has no payment link. Once artwork is cleared, provide each licensed jacket at jackets/pt.jpg and jackets/en.jpg in a private build environment and set SHOW_ART=yes.

After review, set WHOP_CHECKOUT to the verified checkout URL for this edition and set OPEN_SALES=yes. The build checks the URL’s SHA-256 digest against the expected edition in lib/editions.json. Set INDEX_SITE=yes only at launch. Keep private books, artwork, credentials and customer data out of this public repository.
