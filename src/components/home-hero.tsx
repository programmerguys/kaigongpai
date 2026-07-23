"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AcquisitionLink } from "@/components/acquisition-link";
import { SiteHeader } from "@/components/site-header";

export function HomeHero() {
  const [replay, setReplay] = useState(0);

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-animation" key={replay}>
        <div className="hero-curtain" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-sweep" aria-hidden="true" />
        <SiteHeader inverse inHero />
        <div className="hero-content">
          <div className="hero-calligraphy-frame">
            <Image
              className="hero-calligraphy"
              src="/assets/kaigongpai-gold.png"
              alt="开工派"
              width={1774}
              height={887}
              priority
              sizes="(max-width: 760px) 96vw, 1150px"
            />
          </div>
          <h1 className="sr-only" id="home-title">开工派｜工程师驻场，开工即交付</h1>
          <p className="hero-slogan">工程师驻场，开工即交付</p>
          <p className="hero-description">
            开工派帮助企业把 AI 接进真实业务流程——从场景诊断、系统开发到上线验收和后续维护。
          </p>
          <div className="hero-actions">
            <AcquisitionLink className="button button-gold" href="#consult" trackingSource="home-hero-diagnosis">
              做 15 分钟场景判断
            </AcquisitionLink>
            <Link className="button button-outline-light" href="/solutions">查看解决方案</Link>
          </div>
          <div className="hero-facts" aria-label="开工派交付方式">
            <span><strong>诊断</strong>先判断是否值得做</span>
            <span><strong>驻场</strong>工程师进入真实流程</span>
            <span><strong>验收</strong>按约定结果试运行</span>
            <span><strong>维护</strong>明确交接与迭代边界</span>
          </div>
        </div>
        <a className="scroll-hint" href="#service">往下看，如何开工 <span>↓</span></a>
        <button
          className="replay-button"
          type="button"
          onClick={() => setReplay((value) => value + 1)}
          aria-label="重播首页入场动效"
        >
          ▶ 重播
        </button>
      </div>
    </section>
  );
}
