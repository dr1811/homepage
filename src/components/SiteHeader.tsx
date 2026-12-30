"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/data/categories";
import { site } from "@/config/site";
import { useQuoteCart } from "@/lib/useQuoteCart";

const boardLinks = [
  ["공지사항", "notices"],
  ["견적문의", "quotes"],
  ["시공사례", "cases"],
  ["재단/제작/맞춤주문", "custom-orders"],
  ["각종서류신청", "documents"],
  ["자재산출서식", "estimation-sheets"],
  ["시방서출력", "specifications"],
  ["카탈로그다운로드", "catalogs"],
  ["인증서/시험성적서", "certificates"],
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<"categories" | "boards" | null>(null);
  const { items } = useQuoteCart();

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="header-inner utility-inner">
          <span>건축자재 · 목재 전문, (주)디알</span>
          <div className="utility-links">
            <a href={site.phoneHref}>대표번호 {site.phone}</a>
            <Link href="/board">고객센터</Link>
            <Link href="/cart">견적함 <span className="cart-count">{items.length}</span></Link>
          </div>
        </div>
      </div>
      <div className="main-nav-wrap">
        <div className="header-inner main-nav">
          <Link className="brand" href="/" aria-label="(주)디알 홈">
            <span className="brand-mark">DR</span>
            <span className="brand-copy"><strong>(주)디알</strong><small>BUILD A BETTER SPACE</small></span>
          </Link>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`primary-nav${mobileOpen ? " is-open" : ""}`} aria-label="주요 메뉴">
            <Link href="/about" onClick={() => setMobileOpen(false)}>회사소개</Link>
            <div className="nav-dropdown">
              <Link href="/products" className="nav-parent">전체판매상품 <span aria-hidden="true">⌄</span></Link>
              <button
                className="nav-parent mobile-submenu-toggle"
                type="button"
                aria-expanded={mobileSubmenu === "categories"}
                onClick={() => setMobileSubmenu((current) => current === "categories" ? null : "categories")}
              >전체판매상품 <span aria-hidden="true">⌄</span></button>
              <div className={`dropdown-panel category-dropdown${mobileSubmenu === "categories" ? " is-mobile-open" : ""}`}>
                <div className="dropdown-intro"><strong>전체판매상품</strong><small>필요한 자재를 찾아보세요</small></div>
                <div className="dropdown-columns">
                  {categories.map((category) => (
                    <Link key={category.slug} href={`/category/${category.slug}`} onClick={() => setMobileOpen(false)}>
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="nav-dropdown">
              <Link href="/board" className="nav-parent">고객게시판 <span aria-hidden="true">⌄</span></Link>
              <button
                className="nav-parent mobile-submenu-toggle"
                type="button"
                aria-expanded={mobileSubmenu === "boards"}
                onClick={() => setMobileSubmenu((current) => current === "boards" ? null : "boards")}
              >고객게시판 <span aria-hidden="true">⌄</span></button>
              <div className={`dropdown-panel board-dropdown${mobileSubmenu === "boards" ? " is-mobile-open" : ""}`}>
                {boardLinks.map(([label, slug]) => (
                  <Link key={slug} href={`/board/${slug}`} onClick={() => setMobileOpen(false)}>{label}</Link>
                ))}
              </div>
            </div>
            <Link href="/projects" onClick={() => setMobileOpen(false)}>시공사례</Link>
            <Link href="/order" className="nav-quote-button" onClick={() => setMobileOpen(false)}>간편 견적</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
