
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Image Blog – Masonry Feed",
  description:
    "Responsive image blog with upload, masonry layout, infinite scroll and background notifications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
