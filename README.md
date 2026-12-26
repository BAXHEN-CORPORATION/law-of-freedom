# A Lei da Liberdade / The Law of Freedom

One private Next.js project. Two separate static Netlify sites. Set EDITION to pt or en. The names baxhen-liberdade and baxhen-freedom also select the matching build. Use Node 24, pnpm install --frozen-lockfile, pnpm build:all, pnpm test and pnpm preview. Local ports are 4391 and 4392.

Deploy the root with pnpm build and publish out. Never point the publication directory to the manuscript folder. The design shown by default is a typographic preview. No payment is enabled. Once artwork is cleared, provide each licensed jacket independently, generate public/cover.jpg at build time and set SHOW_ART=yes. After review, set the exact verified edition-specific Whop checkout in lib/editions.json and set OPEN_SALES=yes. Set INDEX_SITE=yes only at launch. No private books, credentials, or customer data belong here.
