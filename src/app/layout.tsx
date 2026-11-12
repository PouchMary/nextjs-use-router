import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavbarComponent } from "@/components/layout/navbar/NavbarComponent";
import { Suspense } from "react";

import {localFont} from 'next/font/local'

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const googleSans = localFont({
  src: '../components/font/GoogleSans-MediumItalic.ttf'
})

export const metadata: Metadata = {
  title: "M2 Next.js Shop",
  description: "Modern storefront and landing page experience",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${googleSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Suspense>
          <NavbarComponent />
          {children}
          {/* <footer className="border-t bg-slate-900 px-6 py-6 text-center text-sm text-slate-200">
            © 2025 M2 Next.js Shop
          </footer> */}
        </Suspense>
      </body>
    </html>
  );
}
