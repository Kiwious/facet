"use client";

import { cn } from "@/lib/cn";
import { House, Newspaper, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  href: string;
}

export default function Menu() {
  const pathname = usePathname();
  const MENU_ITEMS: MenuItem[] = [
    {
      icon: House,
      label: "Home",
      href: "/",
    },
    {
      icon: Newspaper,
      label: "News",
      href: "/news",
    },
  ] as const;

  return (
    <menu className="sticky top-25 flex w-[200px] flex-col space-y-1">
      {MENU_ITEMS.map((item, i) => (
        <Link
          href={item.href}
          key={`${item.href}-${i}`}
          className={cn(
            "flex w-full items-center gap-2 rounded-xl p-2.5 text-sm transition-colors duration-150 hover:bg-hover",
            pathname === item.href ? "bg-hover" : "",
          )}
        >
          <item.icon />
          <div>{item.label}</div>
        </Link>
      ))}
    </menu>
  );
}
