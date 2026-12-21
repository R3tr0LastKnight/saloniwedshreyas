import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saloni & Shreyas · 18 January 2027",
  description:
    "With the blessings of Ganesh ji, the Jais and Shahu families invite you to celebrate the wedding of Saloni and Shreyas at Mangli Lake Farm, Nagpur.",
  openGraph: {
    title: "Saloni & Shreyas · Save the Date",
    description:
      "Join us on Monday, 18 January 2027 at Mangli Lake Farm, Nagpur.",
    type: "website",
  },
  icons: {
    icon: [
      {
        media: "(prefers-color-scheme: dark)",
        url: "/icon_dark.png",
        href: "/icon_dark.png",
      },
      {
        media: "(prefers-color-scheme: light)",
        url: "/icon_light.png",
        href: "/icon_light.png",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1f2f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
