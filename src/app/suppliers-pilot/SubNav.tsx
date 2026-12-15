"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAME, BASE_PATH } from "./content";

const tabs = [
  { name: "Overview", href: BASE_PATH },
  { name: "Privacy Policy", href: `${BASE_PATH}/privacy` },
  { name: "Terms of Use", href: `${BASE_PATH}/terms` },
];

export default function SubNav() {
  const pathname = usePathname();
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-b border-slate-200/70">
      <Link href={BASE_PATH} className="flex items-center gap-2.5">
        <Image
          src="/suppliers-pilot/icon.png"
          alt={`${APP_NAME} app icon`}
          width={32}
          height={32}
          className="rounded-lg"
        />
        <span className="font-extrabold text-slate-900 tracking-tight">{APP_NAME}</span>
      </Link>
      <nav className="flex gap-1 overflow-x-auto" aria-label={`${APP_NAME} pages`}>
        {tabs.map((t) => {
          const active = pathname === t.href;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#EEEAFF] text-[#4C31B9]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {t.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
