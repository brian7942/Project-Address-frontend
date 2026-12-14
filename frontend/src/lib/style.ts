export const COLORS = {
  primary: "#2563eb",
  selected: "#ef4444",
  pinned: "#10b981",
};

// 지도 경계선 색 체계: 평상시는 슬레이트, 호버/선택만 브랜드 주황(헤더 로고와 같은 색)
export const MAP_STROKE = {
  base: "#475569", // slate-600: 나라·주 경계
  district: "#334155", // slate-700: 주 안쪽의 District 경계(주 경계보다 한 단계 진하게)
  hover: "#FB923C", // orange-400
  selected: "#F97316", // brand orange
} as const;
