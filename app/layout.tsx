import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Relaymind — Turn messy docs into decisions",
  description:
    "An AI layer that reads your specs, tickets, and wikis — then drafts updates, surfaces risks, and keeps teams aligned.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
    >
      <body
        style={{ backgroundColor: "#09090b", color: "#e4e4e7" }}
        className="flex min-h-dvh flex-col antialiased"
      >
        <ClerkProvider
          waitlistUrl="/"
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          appearance={{
            baseTheme: dark,
            variables: {
              colorPrimary: "#a78bfa",
              colorBackground: "#141416",
              colorInputBackground: "#1c1c1f",
              colorInputText: "#fafafa",
              colorText: "#e4e4e7",
              borderRadius: "0.75rem",
            },
          }}
        >
          <Header />

          {children}

          <div className="grain" />
        </ClerkProvider>
      </body>
    </html>
  );
}
