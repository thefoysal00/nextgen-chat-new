import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AddaLoop",
  description: "আগ্রহ মিলিয়ে নিরাপদ আড্ডা",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
