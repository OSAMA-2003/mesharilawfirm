import type { Metadata } from "next";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://meshari-law.vercel.app" || "https://meshari-lawfirm.vercel.app";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_NAME = "مشاري الثبيتي للمحاماة والاستشارات القانونية";
export const SITE_ALTERNATE_NAME =
  "MISHARY ALTHOBAITY LAW FIRM AND LEGAL CONSULTATIONS";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "مشاري الثبيتي للمحاماة والاستشارات القانونية",
};

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

interface PageMetadataOptions {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  keywords?: string[];
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
    type?: string;
  };
}

export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image.url);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        "ar-SA": url,
      },
    },
    openGraph: {
      type: "website",
      locale: "ar_SA",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: image.width ?? DEFAULT_OG_IMAGE.width,
          height: image.height ?? DEFAULT_OG_IMAGE.height,
          type: image.type ?? DEFAULT_OG_IMAGE.type,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: image.alt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}
