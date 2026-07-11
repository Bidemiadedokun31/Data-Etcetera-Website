import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | IT Consultancy & Training`,
    template: `%s | ${site.name}`,
  },
  description: site.shortDescription,
  metadataBase: new URL("https://example.com"), // TODO: replace with live domain
  openGraph: {
    title: `${site.name} | IT Consultancy & Training`,
    description: site.shortDescription,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
