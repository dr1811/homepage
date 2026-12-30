import type { Metadata } from "next";
import Link from "next/link";
import { boards } from "@/data/boards";

export const metadata: Metadata = {
  title: "고객게시판",
  description: "공지사항, 견적문의, 시공사례와 각종 자재 자료를 확인하세요.",
};

export default function BoardIndexPage() {
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><span>고객게시판</span></div>
        <header className="page-heading"><span className="eyebrow">CUSTOMER BOARD</span><h1>고객게시판</h1><p>상품 문의부터 자재 관련 자료 신청까지 필요한 안내를 찾아보세요.</p></header>
        <div className="board-grid">
          {boards.map((board, index) => (
            <Link className="board-card" href={`/board/${board.slug}`} key={board.slug}>
              <span className="board-number">{String(index + 1).padStart(2, "0")}</span>
              <h2>{board.name}</h2><p>{board.description}</p><span className="board-arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
