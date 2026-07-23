import Image from "next/image";
import Link from "next/link";

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand-mark ${inverse ? "is-inverse" : ""}`} href="/" aria-label="开工派首页">
      <Image
        className="brand-wordmark"
        src="/assets/kaigongpai-gold.png"
        alt=""
        width={1774}
        height={887}
        priority
        aria-hidden="true"
      />
    </Link>
  );
}

export function CalligraphyLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/assets/kaigongpai-gold.png"
      alt="开工派"
      width={1774}
      height={887}
      priority
    />
  );
}
