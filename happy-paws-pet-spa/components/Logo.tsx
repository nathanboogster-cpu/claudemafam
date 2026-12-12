import Image from "next/image";
import Link from "next/link";
import { business, PATHS } from "@/lib/site-data";

// Laura's real logo (the bone and paw), from her previous site. The file is
// 343x144; it is shown at half that or smaller so it stays sharp on phones.
export function Logo({ className = "", height = 60 }: { className?: string; height?: number }) {
  const width = Math.round((343 / 144) * height);
  return (
    <Link href={PATHS.home} aria-label={`${business.name} home`} className={`inline-block shrink-0 ${className}`}>
      <Image src={business.logo} alt={`${business.name} logo`} width={width} height={height} loading="eager" style={{ width, height }} />
    </Link>
  );
}
