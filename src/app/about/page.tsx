import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "회사소개",
  description: `${site.slogan}. (주)디알의 건축자재 및 목재 상담 정보를 안내합니다.`,
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><span>회사소개</span></div>
        <header className="page-heading"><span className="eyebrow">ABOUT DR</span><h1>좋은 자재가 만드는<br />좋은 공간</h1><p>건축자재와 목재를 찾는 모든 분께 현장에 필요한 선택을 안내합니다.</p></header>
        <section className="about-brand-panel"><span>DR</span><div><span className="eyebrow">MATERIALS · CONSULTING</span><h2>자재 선택의 시작부터<br />현장에 닿는 순간까지</h2><p>필요한 품목과 규격, 수량을 알려주시면 담당자가 확인 후 상담해 드립니다.</p></div></section>
        <section className="about-details">
          <h2>업체 안내</h2>
          <dl>
            <div><dt>상호</dt><dd>{site.name}</dd></div><div><dt>대표자</dt><dd>{site.owner}</dd></div>
            <div><dt>대표번호</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div><div><dt>빠른상담</dt><dd><a href={site.mobilePhoneHref}>{site.mobilePhone}</a></dd></div>
            <div><dt>이메일</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt>운영시간</dt><dd>{site.hours}</dd></div>
            <div><dt>주소</dt><dd>{site.address}</dd></div>
          </dl>
        </section>
      </div>
    </div>
  );
}
