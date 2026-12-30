import Link from "next/link";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-main">
        <div>
          <Link className="footer-brand" href="/">(주)디알</Link>
          <p>{site.slogan}</p>
        </div>
        <div className="footer-contact">
          <strong>상담 및 문의</strong>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="footer-contact">
          <strong>방문 안내</strong>
          <span>{site.address}</span>
          <span>운영시간 {site.hours}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="content-width">상호: {site.name} <span>대표: {site.owner}</span> <span>본 사이트의 상품 가격은 별도 문의를 통해 안내합니다.</span></div>
      </div>
    </footer>
  );
}
