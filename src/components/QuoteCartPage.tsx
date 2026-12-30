"use client";

import Link from "next/link";
import { useState } from "react";
import { clearQuoteItems, removeQuoteItem, updateQuoteQuantity } from "@/lib/quoteCart";
import { useQuoteCart } from "@/lib/useQuoteCart";
import { PurchaseRequestModal } from "@/components/PurchaseRequestModal";

function toCsvCell(value: string | number): string {
  return `"${String(value).replaceAll('"', '""')}"`;
}

export function QuoteCartPage() {
  const { items, error } = useQuoteCart();
  const [modalOpen, setModalOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  const tableText = [
    ["카테고리", "품목", "상품", "규격/요청", "수량"].join("\t"),
    ...items.map((item) => [item.categoryName, item.sectionName, item.productName, item.option, item.quantity].join("\t")),
  ].join("\n");

  async function copyList() {
    try {
      await navigator.clipboard.writeText(tableText);
      setFeedback("견적 내역을 복사했습니다.");
    } catch {
      setFeedback("복사할 수 없습니다. 브라우저 권한을 확인해 주세요.");
    }
  }

  function downloadCsv() {
    const rows = [
      ["카테고리", "품목", "상품", "규격/요청", "수량"],
      ...items.map((item) => [item.categoryName, item.sectionName, item.productName, item.option, item.quantity]),
    ];
    const csv = `\uFEFF${rows.map((row) => row.map(toCsvCell).join(",")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "dr-quote-request.csv";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback("견적 내역 CSV를 다운로드했습니다.");
  }

  function emptyCart() {
    if (!window.confirm("견적함의 모든 품목을 비울까요?")) return;
    try {
      clearQuoteItems();
      setFeedback("견적함을 비웠습니다.");
    } catch (cause) {
      setFeedback(cause instanceof Error ? cause.message : "견적함을 비우지 못했습니다.");
    }
  }

  function changeQuantity(id: string, quantity: number) {
    try {
      updateQuoteQuantity(id, quantity);
    } catch (cause) {
      setFeedback(cause instanceof Error ? cause.message : "수량을 변경하지 못했습니다.");
    }
  }

  function deleteItem(id: string) {
    try {
      removeQuoteItem(id);
    } catch (cause) {
      setFeedback(cause instanceof Error ? cause.message : "품목을 삭제하지 못했습니다.");
    }
  }

  return (
    <>
      {error && <p className="form-message is-error" role="alert">{error}</p>}
      {items.length > 0 ? (
        <>
          <div className="cart-actions">
            <span>견적 품목 <strong>{items.length}</strong></span>
            <div>
              <button className="text-button" type="button" onClick={copyList}>내역 복사</button>
              <button className="text-button" type="button" onClick={downloadCsv}>CSV 다운로드</button>
              <button className="text-button is-danger" type="button" onClick={emptyCart}>비우기</button>
            </div>
          </div>
          {feedback && <p className="form-message" role="status">{feedback}</p>}
          <div className="quote-table-wrap">
            <table className="quote-table">
              <thead><tr><th>품목 정보</th><th>규격 / 요청</th><th>수량</th><th><span className="sr-only">삭제</span></th></tr></thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td data-label="품목 정보">
                      <span className="quote-category">{item.categoryName} · {item.sectionName}</span>
                      <Link className="quote-product" href={`/products/${item.productSlug}`}>{item.productName}</Link>
                    </td>
                    <td data-label="규격 / 요청">{item.option || "상담 후 확인"}</td>
                    <td data-label="수량">
                      <div className="quantity-control">
                        <button type="button" aria-label={`${item.productName} 수량 줄이기`} onClick={() => changeQuantity(item.id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label={`${item.productName} 수량 늘리기`} onClick={() => changeQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td data-label="삭제"><button className="remove-button" type="button" onClick={() => deleteItem(item.id)}>삭제</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cart-bottom">
            <p>가격과 재고는 요청 내용을 확인한 뒤 담당자가 안내해 드립니다.</p>
            <button className="button button-primary" type="button" onClick={() => setModalOpen(true)}>구매하기 · 견적 문의</button>
          </div>
        </>
      ) : (
        <div className="empty-state cart-empty">
          <span className="empty-icon">＋</span>
          <h2>견적함이 비어 있습니다.</h2>
          <p>필요한 상품과 규격을 선택해 견적함에 담아주세요.</p>
          <Link className="button button-primary" href="/order">간편 견적 시작하기</Link>
          <Link className="underlined-link" href="/products">상품 둘러보기</Link>
        </div>
      )}
      {modalOpen && <PurchaseRequestModal items={items} onClose={() => setModalOpen(false)} />}
    </>
  );
}
