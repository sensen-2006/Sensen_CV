import type { Metadata } from "next";
import { Bodoni_Moda, Geist, Geist_Mono, Noto_Serif_SC } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  weight: ["400", "600", "700", "900"],
  display: "swap",
  preload: false,
});

const siteTitle = "张森 Sen Zhang｜个人作品集";
const siteDescription = "南开大学会计学本科生张森的个人作品集：金融与数据研究、数字产品、纪录片、山东费县支教与安徽泾县实践、演示设计。";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = new URL("/og.png", origin).toString();

  return {
    title: siteTitle,
    description: siteDescription,
    metadataBase: new URL(origin),
    openGraph: {
      title: siteTitle,
      description: siteDescription,
      type: "website",
      images: [{ url: socialImage, width: 1792, height: 936, alt: "SEN SENSEN Portfolio 2026" }],
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description: siteDescription,
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable} ${bodoni.variable} ${notoSerifSC.variable}`}>
        {children}
      </body>
    </html>
  );
}
