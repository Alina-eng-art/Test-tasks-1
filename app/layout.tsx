import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MailCraft AI — Generate Professional Emails Instantly",
  description:
    "Create compelling, personalized emails in seconds with AI. Choose your tone, length, and topic — get a perfect email every time.",
  keywords: ["AI email generator", "email writer", "AI writing tool"],
  openGraph: {
    title: "MailCraft AI",
    description: "Generate professional emails with AI in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-surface text-white antialiased min-h-screen">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#16162a",
              color: "#fff",
              border: "1px solid #2a2a4a",
              borderRadius: "12px",
            },
            success: { iconTheme: { primary: "#6366f1", secondary: "#fff" } },
          }}
        />
      </body>
    </html>
  );
}
