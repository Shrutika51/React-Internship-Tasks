import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Portal",
  description: "A Student Management Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <h2>Student Portal</h2>

          <nav>
  <Link href="/">Home</Link>
  <Link href="/about">About</Link>
  <Link href="/students">Students</Link>
  <Link href="/contact">Contact</Link>
</nav>
        </header>

        <main className="main-content">
          {children}
        </main>

        <footer className="footer">
          <p>© 2026 Student Portal. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
