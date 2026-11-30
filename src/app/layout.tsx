import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SakuUsaha — Owner Dashboard",
  description:
    "Multi-business POS, inventory, financial ledger, and business health dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
