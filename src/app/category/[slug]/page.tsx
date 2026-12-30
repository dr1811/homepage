import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryCatalog } from "@/components/CategoryCatalog";
import { categories } from "@/data/categories";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return {};
  return {
    title: category.name,
    description: `${category.name} 상품과 규격을 확인하고 (주)디알에 견적을 문의하세요. ${category.description}`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <div className="page-shell">
      <div className="content-width">
        <div className="breadcrumbs"><Link href="/">홈</Link><span>/</span><Link href="/products">전체 상품</Link><span>/</span><span>{category.name}</span></div>
        <header className="page-heading category-page-heading">
          <span className="eyebrow">DR MATERIALS / {category.slug.toUpperCase()}</span>
          <h1>{category.name}</h1>
          <p>{category.description}. 필요한 규격과 수량을 선택해 견적을 요청하세요.</p>
        </header>
        <CategoryCatalog category={category} />
      </div>
    </div>
  );
}
