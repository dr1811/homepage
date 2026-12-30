import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "전체 상품",
  description: "건축자재와 목재 상품을 카테고리별로 살펴보고 견적을 요청하세요.",
};

export default function ProductsPage() {
  const featured = categories.filter((category) => category.featured);
  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><span>전체 상품</span></div>
        <header className="page-heading">
          <span className="eyebrow">OUR MATERIALS</span>
          <h1>전체 판매 상품</h1>
          <p>자재별 상품 정보를 확인하고, 필요한 규격과 수량을 견적함에 담아 문의하세요.</p>
        </header>
        <nav className="category-shortcuts" aria-label="주요 상품 카테고리">
          {featured.map((category) => <Link key={category.slug} href={`/category/${category.slug}`}>{category.name}<span>→</span></Link>)}
        </nav>
        {featured.map((category) => {
          const categoryProducts = products.filter((product) => product.categorySlug === category.slug);
          return (
            <section className="catalog-section" key={category.slug}>
              <div className="catalog-section-heading">
                <div><span className="section-index">DR</span><h2>{category.name}</h2></div>
                <Link className="underlined-link" href={`/category/${category.slug}`}>전체 보기 →</Link>
              </div>
              {categoryProducts.length > 0 ? (
                <div className="product-grid">
                  {categoryProducts.slice(0, 4).map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
                </div>
              ) : (
                <div className="category-coming-soon"><p>상품 정보를 준비하고 있습니다. 필요한 자재를 문의해 주세요.</p><Link href="/order">견적 문의 →</Link></div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
