import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <article className="product-card">
      <Link className="product-card-link" href={`/products/${product.slug}`}>
        <div className={`product-card-visual visual-tone-${index % 4}`} aria-hidden="true">
          <span className="visual-brand">DR MATERIALS</span>
          <span className="visual-word">{product.sectionName}</span>
          <span className="visual-lines" />
        </div>
        <div className="product-card-content">
          <span className="eyebrow">{product.sectionName}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <span className="text-link">상품 정보 보기 <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </article>
  );
}
