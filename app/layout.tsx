import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Room Decoder — what's this room actually made of?",
  description:
    "Upload any room photo. See every material, what it costs in India, and the budget version that looks almost the same.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
