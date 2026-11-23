import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const title = "Interior Design Course in Chattogram | AutoCAD, SketchUp & V-Ray | Prokolpo Academy";
const description =
  "Prokolpo Academy offers a 6-month Interior Design & Business Course in Chattogram, Bangladesh: AutoCAD, SketchUp and V-Ray training, real site visits and live projects. Offline at Jamal Khan Road, online batch coming soon. Fee ৳30,000.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "interior design course Chattogram",
    "interior design course Chittagong",
    "interior design training Bangladesh",
    "AutoCAD course Chattogram",
    "SketchUp course",
    "V-Ray rendering course",
    "Prokolpo Academy",
    "Prokolpo Interior Design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Prokolpo Academy",
    title: "Prokolpo Academy — From sketch to real space",
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Prokolpo Academy — From sketch to real space", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#2B0719" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
