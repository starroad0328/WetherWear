/**
 * 앱에서 사용하는 색상 상수
 */

export const WARDROBE_COLORS = {
  // 베이직 컬러
  WHITE: { name: '화이트', hex: '#FFFFFF', code: 'white', category: 'basic' },
  BLACK: { name: '블랙', hex: '#000000', code: 'black', category: 'basic' },
  GRAY: { name: '그레이', hex: '#808080', code: 'gray', category: 'basic' },
  LIGHT_GRAY: { name: '라이트 그레이', hex: '#D3D3D3', code: 'light_gray', category: 'basic' },
  CHARCOAL: { name: '차콜', hex: '#36454F', code: 'charcoal', category: 'basic' },

  // 다크 톤
  NAVY: { name: '네이비', hex: '#000080', code: 'navy', category: 'dark' },
  BROWN: { name: '브라운', hex: '#8B4513', code: 'brown', category: 'dark' },
  BEIGE: { name: '베이지', hex: '#F5F5DC', code: 'beige', category: 'neutral' },
  KHAKI: { name: '카키', hex: '#C3B091', code: 'khaki', category: 'neutral' },
  OLIVE: { name: '올리브', hex: '#808000', code: 'olive', category: 'dark' },

  // 포인트 컬러 - 밝은 톤
  RED: { name: '레드', hex: '#FF0000', code: 'red', category: 'point' },
  PINK: { name: '핑크', hex: '#FFC0CB', code: 'pink', category: 'point' },
  LIGHT_PINK: { name: '라이트 핑크', hex: '#FFB6C1', code: 'light_pink', category: 'point' },
  BLUE: { name: '블루', hex: '#0000FF', code: 'blue', category: 'point' },
  LIGHT_BLUE: { name: '라이트 블루', hex: '#ADD8E6', code: 'light_blue', category: 'point' },
  MINT: { name: '민트', hex: '#98FF98', code: 'mint', category: 'point' },
  YELLOW: { name: '옐로우', hex: '#FFFF00', code: 'yellow', category: 'point' },
  GREEN: { name: '그린', hex: '#008000', code: 'green', category: 'point' },
  PURPLE: { name: '퍼플', hex: '#800080', code: 'purple', category: 'point' },
  ORANGE: { name: '오렌지', hex: '#FFA500', code: 'orange', category: 'point' },
};

/**
 * 카테고리별 색상 배열 (UI 표시용)
 */
export const COLORS_BY_CATEGORY = {
  basic: ['white', 'black', 'gray', 'light_gray', 'charcoal'],
  neutral: ['beige', 'khaki'],
  dark: ['navy', 'brown', 'olive'],
  point: ['red', 'pink', 'light_pink', 'blue', 'light_blue', 'mint', 'yellow', 'green', 'purple', 'orange'],
};

/**
 * 색상 코드로 색상 객체 가져오기
 */
export const getColorByCode = (code) => {
  return Object.values(WARDROBE_COLORS).find((color) => color.code === code);
};

export const UI_COLORS = {
  primary: '#4A90E2',
  secondary: '#50C878',
  background: '#F8F9FA',
  text: '#212529',
  textLight: '#6C757D',
  border: '#DEE2E6',
  error: '#DC3545',
  success: '#28A745',
  warning: '#FFC107',
};
