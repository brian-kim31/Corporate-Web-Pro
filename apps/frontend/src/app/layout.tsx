import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DashboardNav } from "@/components/DashboardNav";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "CorporateWebPro Dashboard",
  description: "360° Digital Marketing Performance Reporting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased bg-background text-foreground`}>
        <div className="min-h-screen grid grid-cols-[260px_1fr] grid-rows-[64px_1fr]" style={{ gridTemplateAreas: `'sidebar header' 'sidebar main'` }}>
          <DashboardNav />
          <DashboardHeader />
          <main className="[grid-area:main] p-6 overflow-auto">{children}</main>
        </div>
        <Analytics />
      </body>
    </html>
  );
}