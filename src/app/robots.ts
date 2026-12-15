import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/profile/", "/login", "/register", "/search?"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/profile/", "/login", "/register", "/search?"],
      }
    ],
    sitemap: "https://www.labelprime.in/sitemap.xml",
  };
}
