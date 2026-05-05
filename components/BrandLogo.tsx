import Image from "next/image";
import Link from "next/link";
import logoMain from "@/app/calantris-main.png";
import logoMini from "@/app/calantris-mini.png";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="flex items-center gap-3" href="/" aria-label="Calantris">
      {!compact ? (
        <span className="relative hidden h-9 w-36 sm:block">
          <Image
            src={logoMain}
            alt="Calantris"
            fill
            sizes="144px"
            className="object-contain object-left"
            priority
          />
        </span>
      ) : null}
    </Link>
  );
}
