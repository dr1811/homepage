import type { Metadata } from "next";
import Link from "next/link";
import { QuoteCartPage } from "@/components/QuoteCartPage";

export const metadata: Metadata = {
  title: "견적함",
  description: "선택한 건축자재의 규격과 수량을 확인하고 견적을 요청하세요.",
};

export default function CartPage() {
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><span>견적함</span></div>
        <header className="page-heading">
          <span className="eyebrow">YOUR QUOTE LIST</span>
          <h1>견적함</h1>
          <p>선택하신 자재의 규격과 수량을 확인해 주세요. 가격은 상담 후 별도로 안내합니다.</p>
        </header>
        <QuoteCartPage />
      </div>
    </div>
  );
}
