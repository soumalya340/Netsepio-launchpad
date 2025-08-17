import type { Metadata } from "next";
import "./globals.css";
import "@solana/wallet-adapter-react-ui/styles.css";
import AppWalletProvider from "./components/WalletProvider";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Solana Launchpad",
  description: "Launch tokens and create bonding curve pools on Solana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Edu+NSW+ACT+Cursive:wght@400..700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-gray-50 dark:bg-gray-900">
        <AppWalletProvider>
          <Navbar />
          <main className="pt-20">{children}</main>
        </AppWalletProvider>
      </body>
    </html>
  );
}
