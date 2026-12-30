import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { boards } from "@/data/boards";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return boards.map((board) => ({ slug: board.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const board = boards.find((item) => item.slug === slug);
  return board ? { title: board.name, description: board.description } : {};
}

export default async function BoardPage({ params }: Props) {
  const { slug } = await params;
  const board = boards.find((item) => item.slug === slug);
  if (!board) notFound();

  const isQuote = slug === "quotes" || slug === "custom-orders";
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><Link href="/board">고객게시판</Link><span>/</span><span>{board.name}</span></div>
        <header className="page-heading"><span className="eyebrow">CUSTOMER BOARD</span><h1>{board.name}</h1><p>{board.description}</p></header>
        <section className="board-notice-panel">
          <span className="eyebrow">{isQuote ? "PERSONAL CONSULTATION" : "INFORMATION"}</span>
          <h2>{isQuote ? "필요한 내용을 남겨주세요." : "자료 안내를 준비하고 있습니다."}</h2>
          <p>
            {isQuote
              ? "웹사이트에서 품목과 규격을 견적함에 담아 문의 내용을 준비할 수 있습니다. 접수는 메일 앱에서 직접 발송해 주세요."
              : "현재 온라인 게시물과 자료 다운로드는 준비 중입니다. 필요한 내용과 상품명을 전화 또는 이메일로 문의해 주세요."}
          </p>
          <div className="board-notice-actions">
            <Link className="button button-primary" href={isQuote ? "/order" : "mailto:dr1811@naver.com"}>{isQuote ? "간편 견적 시작" : "이메일 문의"}</Link>
            <Link className="underlined-link" href="/board">게시판 목록으로</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
