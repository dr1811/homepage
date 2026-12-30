import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "시공사례",
  description: "건축자재가 공간에 적용된 시공사례를 확인하세요.",
};

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><span>시공사례</span></div>
        <header className="page-heading"><span className="eyebrow">PROJECTS</span><h1>현장 이야기</h1><p>자재가 공간으로 완성되는 순간을 소개합니다.</p></header>
        <section className="board-notice-panel"><span className="eyebrow">COMING SOON</span><h2>시공사례를 준비하고 있습니다.</h2><p>자재 적용 사례가 등록되면 이곳에서 확인하실 수 있습니다.</p><Link className="button button-primary" href="/products">상품 둘러보기</Link></section>
      </div>
    </div>
  );
}
