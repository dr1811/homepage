"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Category } from "@/data/categories";
import { categorySections, getCategoryProducts, getSectionProducts, timberJointOptions } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type Props = { category: Category };

export function CategoryCatalog({ category }: Props) {
  const sections = categorySections[category.slug] ?? [];
  const products = useMemo(() => getCategoryProducts(category), [category]);
  const [activeByGroup, setActiveByGroup] = useState<Record<string, string>>({});
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  function openPopover(key: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenGroup(key);
  }

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenGroup(null), 140);
  }

  function toggleFilter(groupKey: string, value: string) {
    setActiveByGroup((current) => ({
      ...current,
      [groupKey]: current[groupKey] === value ? "" : value,
    }));
    setOpenGroup(null);
  }

  function optionsFor(groupKey: string): string[] {
    if (category.slug === "glulam-stairs" && (groupKey === "finger-joint" || groupKey === "stair-tread")) {
      return [...timberJointOptions];
    }
    return getSectionProducts(category.slug, groupKey).map((item) => item.name);
  }

  function productMatchesFilter(productSlug: string, groupKey: string, selected: string) {
    const item = products.find((candidate) => candidate.slug === productSlug);
    if (!item) return false;
    if (item.sectionKey !== groupKey) return true;
    return item.name === selected || item.tags?.includes(selected) === true;
  }

  const filteredProducts = products.filter((product) =>
    Object.entries(activeByGroup).every(([groupKey, selected]) =>
      !selected || productMatchesFilter(product.slug, groupKey, selected),
    ),
  );

  return (
    <>
      <div className="category-toolbar">
        <div className="category-tabs" aria-label="상품 소항목 필터">
          {sections.map((section, index) => {
            const options = optionsFor(section.key);
            const selected = activeByGroup[section.key] ?? "";
            return (
              <div
                className={`filter-tab-wrap${openGroup === section.key ? " is-open" : ""}`}
                key={section.key}
                onMouseEnter={() => openPopover(section.key)}
                onMouseLeave={scheduleClose}
                onFocus={() => openPopover(section.key)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) scheduleClose();
                }}
              >
                <button
                  type="button"
                  className={`filter-tab${selected ? " is-active" : ""}`}
                  aria-expanded={openGroup === section.key}
                  aria-haspopup="true"
                  onClick={() => openGroup === section.key ? setOpenGroup(null) : openPopover(section.key)}
                >
                  <span>{index + 1}. {section.name}</span>
                  <span className="filter-caret" aria-hidden="true">⌄</span>
                </button>
                <div className="filter-popover">
                  <div className="popover-heading"><strong>{section.name}</strong><span>항목 선택</span></div>
                  {options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={`popover-option${selected === option ? " is-selected" : ""}`}
                      onClick={() => toggleFilter(section.key, option)}
                    >
                      {option}<span aria-hidden="true">{selected === option ? "✓" : "+"}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <span className="item-count">상품 {filteredProducts.length}개</span>
      </div>
      {sections.map((section, sectionIndex) => {
        const sectionProducts = filteredProducts.filter((product) => product.sectionKey === section.key);
        if (sectionProducts.length === 0) return null;
        return (
          <section className="catalog-section" key={section.key} id={section.key}>
            <div className="catalog-section-heading">
              <div><span className="section-index">{String(sectionIndex + 1).padStart(2, "0")}</span><h2>{section.name}</h2></div>
              <span>{sectionProducts.length} ITEMS</span>
            </div>
            <div className="product-grid">
              {sectionProducts.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
            </div>
          </section>
        );
      })}
      {filteredProducts.length === 0 && (
        <div className="empty-state"><span className="empty-icon">⌕</span><h2>선택한 조건의 상품이 없습니다.</h2><p>필터를 다시 선택해 주세요.</p><button className="button button-outline" onClick={() => setActiveByGroup({})}>필터 초기화</button></div>
      )}
      {products.length === 0 && (
        <div className="empty-state"><h2>상품을 준비하고 있습니다.</h2><p>규격과 재고는 상담으로 안내해 드립니다.</p><Link className="button button-outline" href="/order">견적 문의하기</Link></div>
      )}
    </>
  );
}
