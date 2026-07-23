"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AcquisitionLink } from "@/components/acquisition-link";
import { BrandMark } from "@/components/brand-mark";
import { navLinks } from "@/lib/site-data";

export function SiteHeader({ inverse = false, inHero = false }: { inverse?: boolean; inHero?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const consultationHref = pathname === "/" ? "#consult" : "/#consult";

  return (
    <header className={`site-header ${inverse ? "is-inverse" : ""} ${inHero ? "in-hero" : ""}`}>
      <BrandMark inverse={inverse} />
      <nav className="desktop-nav" aria-label="主导航">
        <div className="product-menu">
          <Link href="/products/ai-commerce-support">旗下产品</Link>
          <div className="product-popover">
            <Link href="/products/ai-commerce-support">
              <strong>AI 客服设计伙伴招募</strong>
              <span>产品共创中 · 原型可演示</span>
            </Link>
            <span className="product-coming">更多产品孵化中</span>
          </div>
        </div>
        {navLinks.map((link) => {
          const isActive = link.href === "/guides" ? pathname.startsWith("/guides") : pathname === link.href;
          return <Link className={isActive ? "is-active" : ""} href={link.href} key={link.href}>{link.label}</Link>;
        })}
        <AcquisitionLink className="nav-cta" href={consultationHref} trackingSource={`nav-${pathname}`}>
          场景判断
        </AcquisitionLink>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "关闭导航" : "打开导航"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="mobile-navigation" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="移动导航">
        <Link href="/" onClick={() => setOpen(false)}>首页</Link>
        <Link href="/products/ai-commerce-support" onClick={() => setOpen(false)}>旗下产品</Link>
        {navLinks.map((link) => (
          <Link href={link.href} key={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
        <AcquisitionLink className="mobile-cta" href={consultationHref} trackingSource={`mobile-nav-${pathname}`} onClick={() => setOpen(false)}>
          场景判断
        </AcquisitionLink>
      </nav>
    </header>
  );
}
