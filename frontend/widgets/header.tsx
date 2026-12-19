import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-[#28292B] py-4 px-4">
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
