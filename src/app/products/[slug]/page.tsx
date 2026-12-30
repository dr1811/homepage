import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailActions } from "@/components/ProductDetailActions";
import { categories } from "@/data/categories";
import { getProduct, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const category = categories.find((item) => item.slug === product.categorySlug);
  return {
    title: product.name,
    description: `${product.name} 상품 정보와 선택옵션을 확인하고 견적을 문의하세요. ${product.description}`,
    keywords: [product.name, product.sectionName, category?.name ?? "건축자재", "목재", "견적"],
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = categories.find((item) => item.slug === product.categorySlug);
  if (!category) notFound();

  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><Link href={`/category/${category.slug}`}>{category.name}</Link><span>/</span><span>{product.name}</span></div>
        <div className="product-detail-layout">
          <div className={`detail-visual visual-tone-${product.slug.length % 4}`} aria-label={`${product.name} 자재 이미지 영역`} role="img">
            <span className="visual-brand">DR MATERIALS</span><span className="detail-visual-word">{product.name}</span><span className="detail-visual-caption">좋은 자재가 만드는 좋은 공간</span>
          </div>
          <article className="product-detail-info">
            <span className="eyebrow">{category.name} · {product.sectionName}</span>
            <h1>{product.name}</h1>
            <p className="detail-description">{product.description}</p>
            <div className="detail-facts">
              <div><span>카테고리</span><Link href={`/category/${category.slug}`}>{category.name} →</Link></div>
              <div><span>상품 구분</span><strong>{product.sectionName}</strong></div>
              <div><span>가격 및 재고</span><strong>상담 후 안내</strong></div>
            </div>
            <ProductDetailActions product={product} category={category} />
          </article>
        </div>
        <section className="detail-description-block">
          <span className="eyebrow">PRODUCT INFORMATION</span>
          <h2>상품 안내</h2>
          <p>{product.description}</p>
          <p>프로젝트에 필요한 규격, 수량, 가공 및 납기 요청을 함께 남겨주시면 담당자가 확인 후 안내해 드립니다.</p>
          {product.tags && <div className="tag-list">{product.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>}
        </section>
      </div>
    </div>
  );
}
