import type { Metadata, Viewport } from "next";
import "@fontsource-variable/exo-2";
import "@fontsource-variable/outfit";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "FurNiverse", template: "%s · FurNiverse" },
  description: "Create characters, build relationships, and shape an evolving shared universe.",
  applicationName: "FurNiverse",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#070716", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
