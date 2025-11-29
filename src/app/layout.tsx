import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "محاسبي - نظام محاسبة سحابي متكامل | MIgenSolve",
  description: "محاسبي من MIgenSolve - نظام محاسبة سحابي متكامل يساعدك في إدارة المبيعات والمشتريات والمخزون وحسابات العملاء والموردين بكل سهولة واحترافية. دعم فني 24/7 وأسعار تنافسية.",
  keywords: ["محاسبة", "نظام محاسبة", "برنامج محاسبة", "محاسبة سحابية", "إدارة المبيعات", "إدارة المخزون", "MIgenSolve", "محاسبي"],
  authors: [{ name: "MIgenSolve" }],
  creator: "MIgenSolve",
  publisher: "MIgenSolve",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
  },
  openGraph: {
    title: "محاسبي - نظام محاسبة سحابي متكامل | MIgenSolve",
    description: "نظام محاسبة سحابي متكامل يساعدك في إدارة المبيعات والمشتريات والمخزون وحسابات العملاء والموردين",
    type: "website",
    locale: "ar_EG",
    siteName: "محاسبي - MIgenSolve",
  },
  twitter: {
    card: "summary_large_image",
    title: "محاسبي - نظام محاسبة سحابي متكامل | MIgenSolve",
    description: "نظام محاسبة سحابي متكامل يساعدك في إدارة المبيعات والمشتريات والمخزون وحسابات العملاء والموردين",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
