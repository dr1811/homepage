import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const featuredCategories = categories.filter((category) => category.featured);
const featuredProducts = products.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-texture" aria-hidden="true" />
        <div className="content-width hero-content">
          <div className="hero-copy">
            <span className="hero-kicker"><span /> MATERIALS FOR BETTER LIVING</span>
            <h1>좋은 자재가 만드는<br /><em>좋은 공간</em></h1>
            <p>건축자재부터 목재 가공까지,<br />현장에 꼭 맞는 자재를 함께 찾습니다.</p>
            <div className="hero-actions">
              <Link className="button button-gold" href="/products">상품 둘러보기 <span>→</span></Link>
              <Link className="hero-text-link" href="/order">간편 견적 요청 <span>↗</span></Link>
            </div>
          </div>
          <div className="hero-art" aria-label="목재 자재 이미지 장식" role="img">
            <div className="hero-art-tag"><span>DR</span><small>BUILDING<br />MATERIALS</small></div>
            <div className="wood-plank plank-one" />
            <div className="wood-plank plank-two" />
            <div className="wood-plank plank-three" />
            <div className="hero-art-caption">CRAFTED FOR YOUR SPACE <span>EST. 2011</span></div>
          </div>
          <div className="hero-index"><span>01</span><i /> MATERIALS / DESIGN / BUILD</div>
        </div>
      </section>

      <section className="section-block content-width">
        <div className="section-heading">
          <div><span className="eyebrow">MATERIAL CATEGORIES</span><h2>필요한 자재를 찾아보세요</h2><p>주요 카테고리를 선택해 상품과 규격을 확인할 수 있습니다.</p></div>
          <Link className="underlined-link" href="/products">전체 상품 보기 <span>→</span></Link>
        </div>
        <div className="category-feature-grid">
          {featuredCategories.map((category, index) => (
            <Link className={`category-feature category-feature-${index + 1}`} href={`/category/${category.slug}`} key={category.slug}>
              <span className="category-number">0{index + 1}</span>
              <span className="category-feature-bottom"><strong>{category.name}</strong><small>{category.description}</small><span className="circle-arrow">↗</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-trust">
        <div className="content-width trust-inner">
          <div><span className="eyebrow">WHY DR</span><h2>선택부터 현장까지,<br />필요한 순간 함께합니다.</h2></div>
          <p>다양한 건축자재와 목재를 한곳에서 살펴보고, 현장 조건에 맞는 규격과 수량을 상담해 보세요. 가격과 재고는 문의 내용을 확인한 뒤 안내해 드립니다.</p>
          <Link className="button button-outline" href="/about">디알 소개</Link>
        </div>
      </section>

      <section className="section-block content-width">
        <div className="section-heading">
          <div><span className="eyebrow">POPULAR MATERIALS</span><h2>목재 · DIY 재단</h2><p>자주 찾는 목재와 건축 자재를 살펴보세요.</p></div>
          <Link className="underlined-link" href="/category/wood-diy">카테고리 더 보기 <span>→</span></Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
        </div>
      </section>

      <section className="home-contact content-width">
        <div><span className="eyebrow">TALK TO OUR TEAM</span><h2>규격이 정해지지 않아도 괜찮습니다.</h2><p>필요한 자재와 현장 상황을 알려주시면 확인 후 안내해 드립니다.</p></div>
        <div className="home-contact-actions"><a className="button button-dark" href="tel:01033941811">빠른상담 010-3394-1811</a><Link className="button button-outline" href="/order">견적 요청하기</Link></div>
      </section>
    </>
  );
}
