"use client";

import Button from "@/components/ui/button";
import Skeleton from "@/components/ui/skeleton";
import useAuth from "@/hooks/useAuth";
import { cn } from "@/lib/cn";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProfileMenu from "./profile-menu";

export default function Header() {
  const { user, isAuthenticated, isPending: isPendingUser } = useAuth();
  const headerRef = useRef<HTMLElement>(null);

  const [hidden, setHidden] = useState(false);
  const [profileMenuShown, setProfileMenuShown] = useState(false);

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
      <div className="w-full flex items-center">
        <Link
          href="/"
          className={cn(
            "relative flex items-center gap-1 transition-all duration-300",
            hidden ? "left-1/2 -translate-x-1/2" : "left-0 translate-x-0",
          )}
        >
          <Image
            src="/logo/facet-white.svg"
            alt="Facet Logo"
            width={32}
            height={32}
          />
          <span className="font-semibold text-xl">facet</span>
        </Link>
      </div>
      {isPendingUser ? (
        <AvatarSkeleton />
      ) : isAuthenticated && user ? (
        <div className="relative">
          <div
            role="button"
            onClick={() => setProfileMenuShown(!profileMenuShown)}
            className="size-9 bg-black rounded-full cursor-pointer"
          />
          {profileMenuShown && <ProfileMenu user={user} />}
        </div>
      ) : (
        <Link href="/login">
          <Button className="w-24">Login</Button>
        </Link>
      )}
    </header>
  );
}

function AvatarSkeleton() {
  return <Skeleton className="size-9 rounded-full" />;
}
