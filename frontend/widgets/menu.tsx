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
    <menu className="w-[200px] flex flex-col space-y-1 sticky top-25">
      {MENU_ITEMS.map((item, i) => (
        <Link
          href={item.href}
          key={`${item.href}-${i}`}
          className={cn(
            "flex items-center gap-2 hover:bg-hover transition-colors duration-150 p-2.5 rounded-xl w-full text-sm",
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
