import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="not-found">
        <span className="eyebrow">404</span>
        <h1>这项工程，还没开工</h1>
        <p>你访问的页面不存在，或已经移动到新的位置。</p>
        <Link className="button button-primary" href="/">返回首页</Link>
      </main>
      <SiteFooter />
    </>
  );
}
