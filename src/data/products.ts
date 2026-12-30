import type { Category } from "@/data/categories";

export type ProductOption = {
  label: string;
  price: 0;
};

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  sectionKey: string;
  sectionName: string;
  description: string;
  options: ProductOption[];
  price: 0;
  tags?: string[];
};

type ProductInput = Omit<Product, "price">;

const product = (input: ProductInput): Product => ({ ...input, price: 0 });

export const timberJointOptions = ["사이드핑거", "솔리드", "탑핑거", "탑핑거조인"] as const;

const woodSections = [
  { key: "structure", name: "구조재" },
  { key: "engineered", name: "공학목재" },
  { key: "treated", name: "방부목" },
  { key: "composite", name: "합성데크재" },
  { key: "deck", name: "데크재" },
  { key: "thermowood", name: "열처리목재" },
];

const timberSizes = ["2x4", "2x6", "2x8", "2x10", "2x12"];

const woodProducts: Product[] = [
  product({
    slug: "eu-2x4",
    name: "유럽산 구조재",
    categorySlug: "wood-diy",
    sectionKey: "structure",
    sectionName: "구조재",
    description: "건축 구조와 목조주택에 사용하는 유럽산 구조재입니다. 상세 등급과 재고는 상담으로 확인해 주세요.",
    options: timberSizes.map((label) => ({ label, price: 0 })),
    tags: ["구조재", "유럽산", "목조주택"],
  }),
  product({
    slug: "ca-2x4",
    name: "캐나다산 구조재",
    categorySlug: "wood-diy",
    sectionKey: "structure",
    sectionName: "구조재",
    description: "목조 구조와 다양한 건축 현장에 활용하는 캐나다산 구조재입니다.",
    options: timberSizes.map((label) => ({ label, price: 0 })),
    tags: ["구조재", "캐나다산"],
  }),
  product({
    slug: "na-2x10",
    name: "북미산 구조재",
    categorySlug: "wood-diy",
    sectionKey: "structure",
    sectionName: "구조재",
    description: "요청하신 규격에 맞춰 확인해 드리는 북미산 구조재입니다.",
    options: ["2x10", "2x12"].map((label) => ({ label, price: 0 })),
    tags: ["구조재", "북미산"],
  }),
  product({
    slug: "heavy-timber",
    name: "중목 구조재",
    categorySlug: "wood-diy",
    sectionKey: "structure",
    sectionName: "구조재",
    description: "중목 구조 프로젝트에 필요한 수종과 규격을 상담해 드립니다.",
    options: [],
    tags: ["구조재", "중목"],
  }),
  product({
    slug: "glulam",
    name: "글루램",
    categorySlug: "wood-diy",
    sectionKey: "engineered",
    sectionName: "공학목재",
    description: "구조용 집성재 글루램. 폭별 규격을 선택해 문의할 수 있습니다.",
    options: ["글루램 폭 120mm", "글루램 폭 140mm"].map((label) => ({ label, price: 0 })),
    tags: ["공학목재", "집성재"],
  }),
  product({
    slug: "parallam",
    name: "페러램",
    categorySlug: "wood-diy",
    sectionKey: "engineered",
    sectionName: "공학목재",
    description: "구조용 페러램 제품의 폭 또는 보드 종류를 선택해 문의할 수 있습니다.",
    options: ["페러램빔 PSL 폭 89mm", "페러램빔 PSL 폭 133mm", "페러램 PSL 보드"].map((label) => ({ label, price: 0 })),
    tags: ["공학목재", "PSL"],
  }),
  product({
    slug: "rim-board",
    name: "림보드",
    categorySlug: "wood-diy",
    sectionKey: "engineered",
    sectionName: "공학목재",
    description: "바닥 구조와 테두리 보강에 사용하는 림보드입니다. 규격은 상담으로 확인해 주세요.",
    options: [],
    tags: ["공학목재"],
  }),
  product({
    slug: "treated-wood-custom",
    name: "방부목 각재 · 주문제작",
    categorySlug: "wood-diy",
    sectionKey: "treated",
    sectionName: "방부목",
    description: "필요한 치수와 길이를 상담해 주문 제작하는 방부목 각재입니다.",
    options: [],
    tags: ["방부목", "주문제작"],
  }),
  product({
    slug: "treated-decking",
    name: "방부목 데크재",
    categorySlug: "wood-diy",
    sectionKey: "treated",
    sectionName: "방부목",
    description: "외부 데크 시공용 방부목입니다. 적용 환경과 규격을 문의해 주세요.",
    options: [],
    tags: ["방부목", "데크"],
  }),
  product({
    slug: "rain-screen",
    name: "레인스크린 방부 쫄대 · 찬넬 사이딩",
    categorySlug: "wood-diy",
    sectionKey: "treated",
    sectionName: "방부목",
    description: "외벽 통기층과 마감에 사용하는 레인스크린용 자재입니다.",
    options: [],
    tags: ["방부목", "레인스크린", "사이딩"],
  }),
  product({
    slug: "composite-decking",
    name: "합성목재 데크재 · 커버보드",
    categorySlug: "wood-diy",
    sectionKey: "composite",
    sectionName: "합성데크재",
    description: "합성목재 데크재와 마감용 커버보드입니다. 제품과 규격은 상담으로 확인해 주세요.",
    options: [],
    tags: ["합성목재", "데크"],
  }),
  product({
    slug: "deck-accessories",
    name: "데크 클립 · 발포폼 부자재",
    categorySlug: "wood-diy",
    sectionKey: "composite",
    sectionName: "합성데크재",
    description: "데크 시공에 필요한 클립과 발포폼 부자재입니다.",
    options: [],
    tags: ["데크", "부자재"],
  }),
  product({
    slug: "hardwood-decking",
    name: "하드우드 데크재",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "수종과 시공 환경에 맞는 하드우드 데크재를 상담해 드립니다.",
    options: [],
    tags: ["하드우드", "데크"],
  }),
  product({
    slug: "luna-wood",
    name: "루나우드",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "외부 공간에 사용하는 루나우드 데크 자재입니다.",
    options: [],
    tags: ["데크"],
  }),
  product({
    slug: "western-red-cedar",
    name: "적삼목",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "적삼목 제품의 규격과 사용 용도를 상담으로 확인해 주세요.",
    options: [],
    tags: ["적삼목", "데크"],
  }),
  product({
    slug: "siberian-larch-decking",
    name: "시베리안 라취 데크재",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "외부 데크 시공을 위한 시베리안 라취 자재입니다.",
    options: [],
    tags: ["라취", "데크"],
  }),
  product({
    slug: "acq-h3-decking",
    name: "ACQ H3등급 방부목 데크재",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "ACQ H3등급 방부 처리 데크재입니다. 시공 환경을 확인한 뒤 문의해 주세요.",
    options: [],
    tags: ["ACQ", "H3", "방부목", "데크"],
  }),
  product({
    slug: "composite-deck-solid-hollow",
    name: "합성목재 데크 (솔리드/중공형/커버보드)",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "솔리드형, 중공형, 커버보드 등 적용할 제품 종류를 선택해 문의해 주세요.",
    options: ["솔리드", "중공형", "커버보드"].map((label) => ({ label, price: 0 })),
    tags: ["합성목재", "솔리드", "중공형", "데크"],
  }),
  product({
    slug: "deck-clip",
    name: "데크 클립",
    categorySlug: "wood-diy",
    sectionKey: "deck",
    sectionName: "데크재",
    description: "데크 고정용 클립입니다. 호환 제품과 수량을 상담해 주세요.",
    options: [],
    tags: ["데크", "부자재"],
  }),
  product({
    slug: "thermowood-interior",
    name: "루바 / 인테리어 마감재",
    categorySlug: "wood-diy",
    sectionKey: "thermowood",
    sectionName: "열처리목재",
    description: "실내 마감에 사용하는 루바와 인테리어 목재입니다.",
    options: [],
    tags: ["열처리목재", "루바", "인테리어"],
  }),
  product({
    slug: "thermowood-decking",
    name: "천연데크재",
    categorySlug: "wood-diy",
    sectionKey: "thermowood",
    sectionName: "열처리목재",
    description: "자연스러운 질감의 천연 데크 자재입니다. 수종과 규격을 상담해 주세요.",
    options: [],
    tags: ["열처리목재", "천연목", "데크"],
  }),
];

const boardProducts: Product[] = [
  product({
    slug: "plywood",
    name: "합판",
    categorySlug: "plywood-boards",
    sectionKey: "plywood",
    sectionName: "합판",
    description: "용도와 시공 위치에 적합한 합판을 상담해 드립니다. 규격과 재고를 문의해 주세요.",
    options: [],
    tags: ["합판", "보드"],
  }),
  product({
    slug: "osb-board",
    name: "OSB 보드",
    categorySlug: "plywood-boards",
    sectionKey: "boards",
    sectionName: "보드",
    description: "구조용 보드 제품입니다. 적용 용도와 규격을 확인해 주세요.",
    options: [],
    tags: ["OSB", "보드"],
  }),
  product({
    slug: "mdf-board",
    name: "MDF 보드",
    categorySlug: "plywood-boards",
    sectionKey: "boards",
    sectionName: "보드",
    description: "실내 마감과 가구 제작 등에 사용하는 MDF 보드입니다.",
    options: [],
    tags: ["MDF", "보드"],
  }),
  product({
    slug: "glulam-panel",
    name: "집성판재",
    categorySlug: "glulam-stairs",
    sectionKey: "finger-joint",
    sectionName: "집성판재",
    description: "원하는 집성 방식과 용도에 맞춰 상담해 드립니다.",
    options: [],
    tags: ["집성목", ...timberJointOptions],
  }),
  product({
    slug: "stair-tread",
    name: "계단 디딤판",
    categorySlug: "glulam-stairs",
    sectionKey: "stair-tread",
    sectionName: "계단재",
    description: "현장 치수와 마감에 맞는 계단 디딤판을 문의해 주세요.",
    options: [],
    tags: ["계단재", ...timberJointOptions],
  }),
  product({
    slug: "handrail",
    name: "핸드레일",
    categorySlug: "glulam-stairs",
    sectionKey: "handrail",
    sectionName: "핸드레일",
    description: "계단과 난간 시공에 사용하는 핸드레일입니다.",
    options: [],
    tags: ["집성목", "핸드레일"],
  }),
  product({
    slug: "glulam-square-timber",
    name: "집성각재",
    categorySlug: "glulam-stairs",
    sectionKey: "glulam-timber",
    sectionName: "집성각재",
    description: "용도에 맞는 집성각재 규격과 수량을 상담해 주세요.",
    options: [],
    tags: ["집성목", "각재"],
  }),
];

export const products: Product[] = [...woodProducts, ...boardProducts];

export const categorySections: Record<string, { key: string; name: string }[]> = {
  "wood-diy": woodSections,
  "plywood-boards": [
    { key: "plywood", name: "합판" },
    { key: "boards", name: "보드" },
  ],
  "glulam-stairs": [
    { key: "finger-joint", name: "집성판재" },
    { key: "stair-tread", name: "계단재" },
    { key: "handrail", name: "핸드레일" },
    { key: "glulam-timber", name: "집성각재" },
  ],
};

export function getProduct(slug: string): Product | undefined {
  return products.find((item) => item.slug === slug);
}

export function getCategoryProducts(category: Category): Product[] {
  return products.filter((item) => item.categorySlug === category.slug);
}

export function getSectionProducts(categorySlug: string, sectionKey: string): Product[] {
  return products.filter((item) => item.categorySlug === categorySlug && item.sectionKey === sectionKey);
}
