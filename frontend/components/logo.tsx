import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="mb-8 flex items-center justify-center gap-1">
      <Image
        src="/logo/facet-white.svg"
        alt="Facet Logo"
        width={32}
        height={32}
      />
      <span className="text-xl font-semibold">facet</span>
      <span className="ml-1 flex size-6 items-center justify-center rounded-lg bg-white text-lg font-bold text-black">
        ID
      </span>
    </Link>
  );
}
