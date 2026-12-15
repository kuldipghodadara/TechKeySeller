"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const paths = pathname.split("/").filter((p) => p !== "");
  
  const breadcrumbList = [
    { name: "Home", item: "https://www.labelprime.in" },
    ...paths.map((path, index) => {
      const url = `/${paths.slice(0, index + 1).join("/")}`;
      let name = path.replace(/-/g, " ");
      name = name.charAt(0).toUpperCase() + name.slice(1);
      return { name, item: `https://www.labelprime.in${url}` };
    })
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbList.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.item
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="w-full bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500 font-medium">
            <li>
              <Link href="/" className="hover:text-primary transition flex items-center gap-1">
                <Home size={14} />
                <span className="sr-only">Home</span>
              </Link>
            </li>
            {paths.map((path, index) => {
              const href = `/${paths.slice(0, index + 1).join("/")}`;
              const isLast = index === paths.length - 1;
              let name = path.replace(/-/g, " ");
              name = name.charAt(0).toUpperCase() + name.slice(1);

              return (
                <li key={path} className="flex items-center space-x-2">
                  <ChevronRight size={14} className="text-slate-400" />
                  {isLast ? (
                    <span className="text-slate-900 font-bold" aria-current="page">
                      {name}
                    </span>
                  ) : (
                    <Link href={href} className="hover:text-primary transition">
                      {name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
