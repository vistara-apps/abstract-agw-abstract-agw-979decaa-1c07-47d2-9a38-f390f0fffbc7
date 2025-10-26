import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Scan & Price - Uncover the value of any item with a snap",
  description: "An app that scans any physical item using the device&#39;s camera, identifies it, aggregates real-time pricing data, and offers tokenized ownership via NFTs on the Abstract Testnet.",
  keywords: ["NFT", "Abstract", "Blockchain", "Price Scanner", "Item Identification"],
  openGraph: {
    title: "Scan & Price",
    description: "Uncover the value of any item with a snap",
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
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
