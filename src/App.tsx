// src/App.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import "./styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Visions of the Night",
    template: "%s | Visions of the Night",
  },
  description: "Where dreams meet divine interpretation",
  keywords: ["dream interpretation", "biblical dreams", "spiritual dreams", "AI interpretation", "christian dreams"],
  authors: [{ name: "Visions of the Night" }],
  creator: "Visions of the Night Team",
  publisher: "Visions of the Night",
  metadataBase: new URL("https://visionsofthenight.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://visionsofthenight.app",
    siteName: "Visions of the Night",
    title: "Visions of the Night",
    description: "Where dreams meet divine interpretation",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Visions of the Night",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visions of the Night",
    description: "Where dreams meet divine interpretation",
    images: ["/og-image.jpg"],
    creator: "@visionsnight",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#0f0319",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ProtectedRoute>
            <Layout>
              {children}
            </Layout>
          </ProtectedRoute>
          <Toaster
            position="bottom-center"
            toastOptions={{
              duration: 5000,
              style: {
                background: "rgba(17, 8, 33, 0.9)",
                color: "#fff",
                border: "1px solid #2d1b4d",
                backdropFilter: "blur(12px)",
              },
              success: {
                iconTheme: {
                  primary: "#10b981",
                  secondary: "#fff",
                },
              },
              error: {
                iconTheme: {
                  primary: "#ef4444",
                  secondary: "#fff",
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}