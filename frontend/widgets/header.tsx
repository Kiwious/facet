"use client";

import { cn } from "@/lib/cn";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!headerRef?.current) return;
    const { height: headerHeight } = headerRef.current.getBoundingClientRect();

    const offsetY = 30;

    const onScroll = () => {
      if (window.scrollY >= headerHeight - offsetY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "flex items-center justify-between py-4 px-4 sticky top-0 z-20 transition-colors duration-300",
        hidden
          ? "bg-[#19181A]/80 backdrop-blur-md shadow-[0_1px_0_rgb(255_255_255/0.08)]"
          : "bg-[#28292B]",
      )}
    >
      <Link href="/" className="flex items-center gap-1">
        <Image
          src="/logo/facet-white.svg"
          alt="Facet Logo"
          width={32}
          height={32}
        />
        <span className="font-semibold text-xl">facet</span>
      </Link>
      <div className="size-9 bg-black rounded-full"></div>
    </header>
  );
}
