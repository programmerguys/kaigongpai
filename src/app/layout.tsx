import type { Metadata } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import { AcquisitionSession } from "@/components/acquisition-session";
import { RevealManager } from "@/components/reveal-manager";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const sans = Noto_Sans_SC({
  variable: "--font-kg-sans",
  display: "swap",
  preload: false,
  weight: ["400", "500", "700", "900"],
});

const serif = Noto_Serif_SC({
  variable: "--font-kg-serif",
  display: "swap",
  preload: false,
  weight: ["600", "700", "900"],
});

const metadataBase = new URL(siteUrl);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "开工派｜AI 企业定制与工程师驻场交付",
    template: "%s｜开工派",
  },
  description:
    "开工派以 FDE 工程师驻场与深度共创方式，帮助企业把 AI 从场景诊断、系统开发推进到上线验收和持续维护。",
  applicationName: "开工派",
  authors: [{ name: "开工派", url: siteUrl }],
  creator: "开工派",
  publisher: "CyberPoet LLC",
  category: "企业 AI 服务",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "开工派",
    title: "开工派｜工程师驻场，开工即交付",
    description: "企业 AI 落地与 FDE 驻场共创：从场景诊断、系统开发到上线验收。",
    url: siteUrl,
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "开工派｜工程师驻场，开工即交付" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "开工派｜工程师驻场，开工即交付",
    description: "企业 AI 落地与 FDE 驻场共创。",
    images: ["/og-v2.png"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "开工派",
      alternateName: "Kaigongpai",
      inLanguage: "zh-CN",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "开工派",
      legalName: "CyberPoet LLC",
      alternateName: "Kaigongpai",
      url: siteUrl,
      logo: `${siteUrl}/assets/kaigongpai-gold.png`,
      email: "contact@kaigongpai.com",
      sameAs: ["https://github.com/programmerguys/kaigongpai"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "contact@kaigongpai.com",
        availableLanguage: ["zh-CN"],
        areaServed: "CN",
      },
      knowsAbout: ["企业 AI 落地", "FDE 前线部署工程师", "AI 工作流", "AI 客服产品共创", "企业知识库"],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
        />
        <a className="skip-link" href="#main-content">
          跳到正文
        </a>
        <AcquisitionSession />
        <RevealManager />
        {children}
        <script
          type="module"
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"bb3db400e08747ff836ab2bc06843898"}'
        />
      </body>
    </html>
  );
}
