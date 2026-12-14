"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

const LOGO_SRC = "/project-address-logo.png";
const LOGO_ALT = "Project:Address";
const BRAND_ORANGE = "#F97316";

export default function Header() {
  const pathname = usePathname() || "/";

  const headerClass = "bg-white/95 backdrop-blur text-gray-900 shadow";
  const navLinkBase =
    "rounded-md px-2 py-1 sm:px-3 sm:py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2";
  const navLink = (active: boolean) =>
    [
      navLinkBase,
      active
        ? "bg-[var(--brand-orange,_#F97316)] text-white focus-visible:ring-orange-300"
        : "hover:bg-gray-100 text-gray-700 hover:text-[var(--brand-orange,_#F97316)] focus-visible:ring-gray-300",
    ].join(" ");

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-14 ${headerClass}`}>
      <div className="mx-auto flex h-14 max-w-none items-center gap-2 pl-4 pr-1 sm:gap-4 sm:pl-4 sm:pr-2 md:pr-10">
        {/* 로고 */}
        <Link
          id="app-logo"  // ✅ page.tsx에서 이 id로 클릭을 감지해 전체 초기화
          href="/"
          aria-label="Go to Project:Address home"
          className="ml-2 sm:ml-4 md:ml-6 lg:ml-10 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
        >
          <span className="inline-flex items-center gap-2">
            <Image
              src={LOGO_SRC}
              alt={LOGO_ALT}
              width={170}
              height={32}
              priority
              sizes="(max-width: 640px) 170px, (max-width: 768px) 150px, 170px"
              className="h-8 w-auto md:h-9"
            />
          </span>
          <span className="sr-only">Project:Address</span>
        </Link>

        {/* 내비 — 오른쪽 고정 */}
        <nav className="ml-auto mr-0 flex items-center justify-end gap-1 sm:gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
          {NAV.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={navLink(active)}
                aria-current={active ? "page" : undefined}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <style jsx global>{`
        :root { --brand-orange: ${BRAND_ORANGE}; }
      `}</style>
    </header>
  );
}
