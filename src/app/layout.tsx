import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Sidebar Project",
  description: "Simple project with sidebar layout",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-48 bg-gray-800 text-white p-5 flex flex-col gap-4">
          <h2 className="text-xl font-bold">My Site</h2>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-10 bg-gray-100">{children}</main>
      </body>
    </html>
  );
}
