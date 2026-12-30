"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { QuoteItem } from "@/lib/quoteCart";
import { site } from "@/config/site";

type Props = {
  items: QuoteItem[];
  onClose: () => void;
};

export function PurchaseRequestModal({ items, onClose }: Props) {
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [cncMemo, setCncMemo] = useState("");
  const [deliveryMemo, setDeliveryMemo] = useState("");
  const [error, setError] = useState("");

  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!company.trim() || !contact.trim() || !phone.trim() || !address.trim()) {
      setError("회사명(또는 빌더명), 연락처, 현장 주소를 입력해 주세요.");
      return;
    }
    const itemText = items.map((item) =>
      `- ${item.categoryName} / ${item.sectionName} / ${item.productName}${item.option ? ` / ${item.option}` : ""} / 수량 ${item.quantity}`,
    ).join("\n");
    const body = [
      `회사명/빌더명: ${company}`,
      `담당자: ${contact}`,
      `연락처: ${phone}`,
      `현장 주소: ${address}`,
      `CNC 가공 요청: ${cncMemo || "없음"}`,
      `희망 납기/메모: ${deliveryMemo || "없음"}`,
      "",
      "견적 요청 품목:",
      itemText || "품목 상세는 상담 요청",
      "",
      "※ 본 요청은 메일 앱에서 발송을 완료해야 접수됩니다.",
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("(주)디알 발주·견적 문의")}&body=${encodeURIComponent(body)}`;
    setError("");
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="purchase-modal" role="dialog" aria-modal="true" aria-labelledby="purchase-title">
        <button className="modal-close" type="button" aria-label="창 닫기" onClick={onClose}>×</button>
        <span className="eyebrow">REQUEST A QUOTE</span>
        <h2 id="purchase-title">발주 · 견적 접수</h2>
        <p className="modal-intro">내용을 작성하면 메일 앱이 열립니다. 메일을 직접 발송해 주세요.</p>
        <form onSubmit={openEmail}>
          <div className="form-grid">
            <label>빌더명 / 회사명<input value={company} onChange={(event) => setCompany(event.target.value)} required /></label>
            <label>담당자<input value={contact} onChange={(event) => setContact(event.target.value)} required /></label>
            <label>연락처<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required /></label>
            <label>현장 주소<input value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
            <label className="form-full">CNC 가공 요청<textarea rows={2} value={cncMemo} onChange={(event) => setCncMemo(event.target.value)} /></label>
            <label className="form-full">희망 납기 / 기타 메모<textarea rows={2} value={deliveryMemo} onChange={(event) => setDeliveryMemo(event.target.value)} /></label>
          </div>
          {error && <p className="form-message is-error" role="alert">{error}</p>}
          <div className="modal-contact">
            <span>상담 정보</span>
            <a href="tel:0316321811">대표 {site.phone}</a>
            <a href="tel:01033941811">빠른상담 {site.mobilePhone}</a>
          </div>
          <button className="button button-primary modal-submit" type="submit">메일 앱으로 문의 내용 열기</button>
        </form>
      </section>
    </div>
  );
}
