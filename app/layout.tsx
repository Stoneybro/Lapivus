import type { Metadata } from "next";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/instrument-serif/latin-400.css";
import "./globals.css";

const description = "Lapivus helps international buyers find proprietary data held by businesses and institutions in Nigeria and across West Africa and explore licensing with them.";
export const metadata: Metadata = {
  title: "Lapivus | Data Sourcing in Nigeria and West Africa",
  description,
  metadataBase: new URL("https://lapivus.com"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Lapivus", title: "Lapivus | Data Sourcing in Nigeria and West Africa", description, url: "/", images: [{url: "/west-africa-relief.webp", width:1440, height:1272, alt:"Relief map centered on Nigeria and West Africa"}] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
