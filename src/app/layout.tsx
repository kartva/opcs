import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Optimizing Purdue CS",
  description:
    "A guide to optimizing your Computer Science experience at Purdue University.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
