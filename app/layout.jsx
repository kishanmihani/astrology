import { siteContent } from "../data/content";
import "./globals.css";

export const metadata = {
  title: `${siteContent.brand.name} | Astrology, Vastu & Palmistry`,
  description: siteContent.hero.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
