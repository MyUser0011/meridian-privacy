import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Meridian | Privacy Incident Review", description: "Synthetic legal and compliance investigation workspace" };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
