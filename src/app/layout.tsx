import Providers from "@/providers";
import type { Metadata } from "next";
import { Suspense } from "react";
import { plusJarkataSans } from "./fonts";
import "./globals.css";



export const metadata: Metadata = {
  title: "Tacto Global Frontend Assesment",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJarkataSans.variable} ${plusJarkataSans.className}`}>
        <Providers>
          <Suspense>{children}</Suspense>
        </Providers>
      </body>
    </html>
  );
}





