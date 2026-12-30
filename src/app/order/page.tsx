import type { Metadata } from "next";
import Link from "next/link";
import { BuilderOrder } from "@/components/BuilderOrder";

export const metadata: Metadata = {
  title: "간편 견적",
  description: "건축자재와 목재의 품목, 규격, 수량을 선택해 견적을 요청하세요.",
};

export default function OrderPage() {
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><span>간편 견적</span></div>
        <header className="page-heading">
          <span className="eyebrow">QUICK QUOTE BUILDER</span>
          <h1>필요한 자재를 담아주세요</h1>
          <p>품목과 규격, 수량을 선택하면 견적함에서 내용을 확인할 수 있습니다.</p>
        </header>
        <BuilderOrder />
      </div>
    </div>
  );
}
