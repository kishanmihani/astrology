import { siteContent } from "../data/content";
import "./globals.css";

export const metadata = {
  title: `${siteContent.brand.name} | Astrology, Vastu & Palmistry`,
  description: siteContent.hero.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
