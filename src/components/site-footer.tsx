import Image from "next/image";
import Link from "next/link";
import { CalligraphyLogo } from "@/components/brand-mark";
import { footerGroups } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-calligraphy-frame">
            <CalligraphyLogo className="footer-calligraphy" />
          </div>
          <p>
            AI 企业定制服务商
            <br />
            工程师驻场 · 开工即交付
          </p>
        </div>
        <div className="footer-groups">
          {footerGroups.map((group) => (
            <div className="footer-group" key={group.title}>
              <strong>{group.title}</strong>
              {group.links.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="footer-contact">
            <strong>联系开工派</strong>
            <a href="mailto:contact@kaigongpai.com">contact@kaigongpai.com</a>
            <div className="footer-qr-frame">
              <Image
                alt="开工派微信二维码"
                height={700}
                src="/assets/wechat-qr-liuhai.jpg"
                width={700}
              />
            </div>
            <small>微信扫码咨询</small>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 开工派 · CyberPoet LLC 运营</span>
        <span className="footer-meta">
          <Link href="/legal#privacy">隐私政策</Link>
          <Link href="/legal#legal-notice">法律声明</Link>
          <a href="mailto:contact@kaigongpai.com">contact@kaigongpai.com</a>
        </span>
      </div>
    </footer>
  );
}
