export type Category = {
  slug: string;
  name: string;
  description: string;
  featured?: boolean;
};

export const categories: Category[] = [
  { slug: "windows", name: "창문", description: "창호 제품과 관련 자재" },
  { slug: "salamander", name: "살라만더", description: "살라만더 창호 시스템" },
  { slug: "entrance-doors", name: "현관문", description: "주택용 현관문" },
  { slug: "exterior", name: "외장재", description: "건축 외장 마감재" },
  { slug: "roofing", name: "지붕재", description: "지붕 시공 자재" },
  { slug: "decking", name: "데크재", description: "천연·합성 데크 자재" },
  { slug: "interior-doors", name: "실내문", description: "실내 도어와 부속 자재" },
  { slug: "interior", name: "인테리어자재", description: "실내 마감용 건축 자재" },
  { slug: "wood-diy", name: "목재+DIY 재단", description: "구조재부터 데크·인테리어 목재까지", featured: true },
  { slug: "plywood-boards", name: "합판/보드", description: "용도별 합판과 보드 자재", featured: true },
  { slug: "glulam-stairs", name: "집성목/계단재", description: "집성판재와 계단 제작 자재", featured: true },
  { slug: "building-materials", name: "기타건축자재", description: "현장에 필요한 다양한 건축 자재" },
];
