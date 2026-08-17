import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import { Sidebar } from "../components/sidebar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Creative Hub",
  description: "Team project portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${geistSans.variable} h-full antialiased`}>
      <body>
        {/* Header */}
        <header className="site-header">
          <Link href="/" className="brand">
            <span className="brand-mark">C</span>
            <span>Dummy Name</span>
          </Link>
          <div className="header-actions">
            <button className="icon-button" aria-label="検索">
              ⌕
            </button>
            <button className="profile-button" aria-label="プロフィール">
              CM
            </button>
          </div>
        </header>
        {/* sidebar */}
        <div className="app-frame">
          <Sidebar />
          <main className="page-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
