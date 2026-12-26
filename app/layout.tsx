import { book, pt, showArt } from "../lib/edition";
import type { Metadata } from "next";
import "./style.css";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "@fontsource-variable/source-sans-3";
export const metadata: Metadata = {
  title: book.name + " • Leonardo R. Batista",
  description: book.subtitle,
  metadataBase: new URL("https://" + book.host),
  alternates: { canonical: "/" },
  openGraph: {
    type: "book",
    title: book.name,
    description: book.subtitle,
    locale: pt ? "pt_BR" : "en_US",
    url: "/",
    authors: ["Leonardo R. Batista"],
    images: showArt ? ["/cover.jpg"] : [],
  },
  robots: { index: process.env.INDEX_SITE === "yes", follow: true },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={book.lang}>
      <body>{children}</body>
    </html>
  );
}
