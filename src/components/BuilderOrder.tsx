"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { categorySections, getSectionProducts } from "@/data/products";
import { addQuoteItem } from "@/lib/quoteCart";

export function BuilderOrder() {
  const selectableCategories = categories.filter((category) => category.featured);
  const [categorySlug, setCategorySlug] = useState(selectableCategories[0]?.slug ?? "");
  const sections = categorySections[categorySlug] ?? [];
  const [sectionKey, setSectionKey] = useState(sections[0]?.key ?? "");
  const [productSlug, setProductSlug] = useState("");
  const [option, setOption] = useState("");
  const [customOption, setCustomOption] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const category = selectableCategories.find((item) => item.slug === categorySlug);
  const section = sections.find((item) => item.key === sectionKey);
  const sectionProducts = useMemo(
    () => getSectionProducts(categorySlug, sectionKey),
    [categorySlug, sectionKey],
  );
  const selectedProduct = sectionProducts.find((item) => item.slug === productSlug);
  const selectedOption = customOption.trim() || option;

  function chooseCategory(slug: string) {
    const nextSections = categorySections[slug] ?? [];
    setCategorySlug(slug);
    setSectionKey(nextSections[0]?.key ?? "");
    setProductSlug("");
    setOption("");
    setCustomOption("");
    setMessage("");
  }

  function chooseSection(key: string) {
    setSectionKey(key);
    setProductSlug("");
    setOption("");
    setCustomOption("");
    setMessage("");
  }

  function addToQuote() {
    if (!category || !section || !selectedProduct) {
      setError("상품을 선택해 주세요.");
      return;
    }
    if (selectedProduct.options.length > 0 && !selectedOption) {
      setError("규격을 선택하거나 직접 입력해 주세요.");
      return;
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("수량은 1개 이상 입력해 주세요.");
      return;
    }
    try {
      addQuoteItem({
        productSlug: selectedProduct.slug,
        productName: selectedProduct.name,
        categoryName: category.name,
        sectionName: section.name,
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
    <div className="builder-layout">
      <div className="builder-main">
        <section className="builder-step">
          <div className="step-heading"><span>01</span><div><h2>소항목 선택</h2><p>견적을 요청할 자재 카테고리를 골라주세요.</p></div></div>
          <div className="choice-chips">
            {selectableCategories.map((item) => (
              <button
                className={`choice-chip${item.slug === categorySlug ? " is-selected" : ""}`}
                key={item.slug}
                type="button"
                aria-pressed={item.slug === categorySlug}
                onClick={() => chooseCategory(item.slug)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </section>

        <section className="builder-step">
          <div className="step-heading"><span>02</span><div><h2>대소항목 선택</h2><p>품목에 해당하는 자재 종류를 골라주세요.</p></div></div>
          <div className="choice-chips">
            {sections.map((item, index) => (
              <button
                className={`choice-chip${item.key === sectionKey ? " is-selected" : ""}`}
                key={item.key}
                type="button"
                aria-pressed={item.key === sectionKey}
                onClick={() => chooseSection(item.key)}
              >
                {index + 1}. {item.name}
              </button>
            ))}
          </div>
        </section>

        <section className="builder-step">
          <div className="step-heading"><span>03</span><div><h2>상품 및 규격 선택</h2><p>규격을 선택하거나 필요한 내용을 직접 적어주세요.</p></div></div>
          <div className="builder-products">
            {sectionProducts.map((item) => (
              <button
                className={`builder-product${productSlug === item.slug ? " is-selected" : ""}`}
                key={item.slug}
                type="button"
                aria-pressed={productSlug === item.slug}
                onClick={() => {
                  setProductSlug(item.slug);
                  setOption("");
                  setCustomOption("");
                  setMessage("");
                }}
              >
                <span>{item.name}</span><span aria-hidden="true">{productSlug === item.slug ? "✓" : "+"}</span>
              </button>
            ))}
          </div>
          {selectedProduct && (
            <div className="spec-selector">
              <label htmlFor="spec-option">선택옵션 (길이/규격)</label>
              {selectedProduct.options.length > 0 ? (
                <select id="spec-option" value={option} onChange={(event) => { setOption(event.target.value); setCustomOption(""); }}>
                  <option value="">규격 선택</option>
                  {selectedProduct.options.map((item) => <option key={item.label} value={item.label}>{item.label}</option>)}
                </select>
              ) : (
                <p className="field-note">세부 규격은 견적 요청 시 확인합니다.</p>
              )}
              <label htmlFor="custom-spec">직접 입력 (선택)</label>
              <input
                id="custom-spec"
                value={customOption}
                onChange={(event) => setCustomOption(event.target.value)}
                placeholder="예: 필요한 길이, 재단 치수, 수종"
              />
              <label htmlFor="quote-quantity">수량</label>
              <input
                id="quote-quantity"
                type="number"
                min={1}
                step={1}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
              />
            </div>
          )}
        </section>
        {error && <p className="form-message is-error" role="alert">{error}</p>}
        {message && <p className="form-message" role="status">{message} <Link href="/cart">견적함 확인 →</Link></p>}
        <button className="button button-primary builder-add" type="button" onClick={addToQuote}>견적함에 담기</button>
      </div>

      <aside className="builder-aside">
        <span className="eyebrow">DR QUICK QUOTE</span>
        <h2>필요한 자재를<br />간편하게 문의하세요.</h2>
        <p>규격이 정해지지 않았어도 괜찮습니다. 요청 내용을 담아주시면 담당자가 확인 후 안내해 드립니다.</p>
        <Link className="button button-dark" href="/cart">견적함 보기</Link>
        <div className="aside-contact"><span>빠른 상담</span><a href="tel:01033941811">010-3394-1811</a></div>
      </aside>
    </div>
  );
}
