import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { cn } from "@/utils";

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "UnityAlgo",
  description: "UnityAlgo - Crafting Innovative Web Solutions for Your Business Success",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(poppins.className, "antialiased")}>
        {children}
      </body>
    </html>
  );
}
