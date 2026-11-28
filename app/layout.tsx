import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Brighterion Demo",
  description: "Card-not-present fraud decisioning demo for the Mastercard Gateway.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen">
        <Nav />
        {children}
        <footer className="border-t border-stone-200">
          <div className="mx-auto max-w-7xl px-4 py-4 text-sm sm:px-6">
            <a href="https://mastercard-gateway-demo-hub.vercel.app" className="text-indigo-700 hover:text-indigo-900 hover:underline">
              ← Back to Demo Hub
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
