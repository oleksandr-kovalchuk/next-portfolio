import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Portfolio Website",
  description: "Modern portfolio website with Next.js & TailwindCSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-gradient-to-b from-gray-50 to-gray-200 text-gray-900">
        <Navbar />
        <main className="pt-24">{children}</main>
      </body>
    </html>
  );
}
