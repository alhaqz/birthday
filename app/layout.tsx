import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A little something for you",
  description: "A birthday celebration made with love.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
