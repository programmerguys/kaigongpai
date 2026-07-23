"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AcquisitionLink } from "@/components/acquisition-link";
import { homeSolutions } from "@/lib/site-data";

export function HomeSolutions() {
  const [active, setActive] = useState(0);
  const solution = homeSolutions[active];

  return (
    <section className="section solutions-tabs" id="solutions" aria-labelledby="solutions-title">
      <div className="section-head-row">
        <div className="section-heading align-left" data-reveal>
          <span className="eyebrow">解决方案</span>
          <h2 id="solutions-title">先看流程，再选模型</h2>
          <p>从人员、数据、规则与系统出发，判断 AI 应该进入哪一步，以及哪些地方必须保留人工接管。</p>
        </div>
        <Link className="text-link" href="/solutions">全部方案 →</Link>
      </div>
      <div className="tab-list" role="tablist" aria-label="解决方案分类" data-reveal>
        {homeSolutions.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`solution-tab-${index}`}
            aria-selected={active === index}
            aria-controls="solution-panel"
            className={active === index ? "is-active" : ""}
            onClick={() => setActive(index)}
            key={item.name}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div
        className="solution-panel"
        id="solution-panel"
        role="tabpanel"
        aria-labelledby={`solution-tab-${active}`}
        data-reveal
      >
        <div className="solution-copy">
          <h3>{solution.title}</h3>
          <p>{solution.description}</p>
          <ul>{solution.points.map((point) => <li key={point}>✓ {point}</li>)}</ul>
          <div className="button-row solution-actions">
            <AcquisitionLink className="button button-primary" href="#consult" trackingSource={`home-solution-${active + 1}`}>
              沟通这个场景
            </AcquisitionLink>
            <Link className="button button-secondary" href="/guides/enterprise-ai-deployment">看部署指南</Link>
          </div>
        </div>
        <div className={`solution-visual visual-${active}`}>
          {homeSolutions.map((item, index) => (
            <Image
              className={`scene-image solution-scene-image${active === index ? " is-active" : ""}`}
              src={item.image}
              alt={active === index ? item.imageAlt : ""}
              aria-hidden={active !== index}
              fill
              sizes="(max-width: 760px) 100vw, 44vw"
              loading="eager"
              key={item.image}
            />
          ))}
          <span className="image-caption">{solution.caption}</span>
        </div>
      </div>
    </section>
  );
}
