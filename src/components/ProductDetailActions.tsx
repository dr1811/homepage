"use client";

import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/data/categories";
import type { Product } from "@/data/products";
import { addQuoteItem } from "@/lib/quoteCart";

type Props = { product: Product; category: Category };

export function ProductDetailActions({ product, category }: Props) {
  const [option, setOption] = useState("");
  const [customOption, setCustomOption] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const selectedOption = customOption.trim() || option;

  function addToQuote() {
    if (product.options.length > 0 && !selectedOption) {
      setError("규격을 선택하거나 직접 입력해 주세요.");
      return;
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("수량은 1개 이상 입력해 주세요.");
      return;
    }
    try {
      addQuoteItem({
        productSlug: product.slug,
        productName: product.name,
        categoryName: category.name,
        sectionName: product.sectionName,
        option: selectedOption,
        quantity,
      });
      setError("");
      setMessage("견적함에 담았습니다.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "견적함에 담지 못했습니다.");
    }
  }

  return (
    <div className="detail-purchase">
      <div className="detail-option">
        <label htmlFor="detail-option">선택옵션 (길이/규격)</label>
        {product.options.length > 0 ? (
          <select id="detail-option" value={option} onChange={(event) => { setOption(event.target.value); setCustomOption(""); }}>
            <option value="">규격 선택</option>
            {product.options.map((item) => <option key={item.label} value={item.label}>{item.label}</option>)}
          </select>
        ) : (
          <p className="field-note">상세 규격과 재고는 상담을 통해 안내합니다.</p>
        )}
        <label htmlFor="detail-custom">직접 입력 (선택)</label>
        <input id="detail-custom" value={customOption} onChange={(event) => setCustomOption(event.target.value)} placeholder="길이, 재단 치수, 요청사항" />
        <label htmlFor="detail-quantity">수량</label>
        <input id="detail-quantity" type="number" min={1} step={1} value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} />
      </div>
      {error && <p className="form-message is-error" role="alert">{error}</p>}
      {message && <p className="form-message" role="status">{message} <Link href="/cart">견적함 확인 →</Link></p>}
      <button className="button button-primary detail-add" type="button" onClick={addToQuote}>견적함에 담기</button>
      <p className="detail-price-note">상품 가격과 배송 조건은 상담을 통해 안내합니다.</p>
    </div>
  );
}
