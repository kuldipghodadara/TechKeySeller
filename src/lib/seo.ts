import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  path: string;
}

export function generateSEOMetadata({ title, description, path }: SEOProps): Metadata {
  const url = `https://www.labelprime.in${path}`;
  
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "LabelPrime",
      images: [
        {
          url: "https://www.labelprime.in/og-image.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.labelprime.in/og-image.png"],
    },
  };
}
