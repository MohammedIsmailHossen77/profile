import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
const title = "Mohammed Ismail Hossen — Business Development & Marketing";
const description =
  "Mohammed Ismail Hossen — business development, B2B sales, marketing and commercial operations professional. Based in Selangor, Malaysia.";
export const metadata: Metadata = {
  title,
  description,
  ...(process.env.SITE_URL
    ? {
        metadataBase: new URL(process.env.SITE_URL),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: { title, description, type: "profile" },
  twitter: { card: "summary", title, description },
};
export const viewport: Viewport = { themeColor: "#f4f1e9" };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
