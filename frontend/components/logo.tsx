import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center justify-center gap-1 mb-8">
      <Image
        src="/logo/facet-white.svg"
        alt="Facet Logo"
        width={32}
        height={32}
      />
      <span className="font-semibold text-xl">facet</span>
      <span className="flex size-6 items-center justify-center bg-white text-black rounded-lg text-lg font-bold ml-1">
        ID
      </span>
    </Link>
  );
}
