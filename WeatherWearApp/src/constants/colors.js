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

/**
 * 날씨별 테마 색상 (피그마 디자인 기반)
 */
export const WEATHER_THEMES = {
  // 맑음 - 노란색/주황색 그라데이션
  sunny: {
    gradient: ['#FFB347', '#FFCC33', '#FFE066'],
    primary: '#FF9500',
    secondary: '#FFB347',
    cardBg: 'rgba(255, 255, 255, 0.25)',
    cardBgSolid: 'rgba(255, 200, 100, 0.3)',
    text: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.9)',
    subText: '#8B4513',
    chartLine: '#FFFFFF',
    bottomMessage: 'rgba(255, 180, 100, 0.9)',
  },
  // 흐림 - 회색/보라색 그라데이션
  cloudy: {
    gradient: ['#B8A9C9', '#D4C4E3', '#E8DFF5'],
    primary: '#9B8AB8',
    secondary: '#B8A9C9',
    cardBg: 'rgba(255, 255, 255, 0.35)',
    cardBgSolid: 'rgba(200, 180, 220, 0.3)',
    text: '#4A4A4A',
    textSecondary: 'rgba(74, 74, 74, 0.8)',
    subText: '#6B5B7A',
    chartLine: '#FFFFFF',
    bottomMessage: 'rgba(180, 160, 200, 0.9)',
  },
  // 비 - 파란색/청록색 그라데이션
  rainy: {
    gradient: ['#4ECDC4', '#44A08D', '#093637'],
    primary: '#00BCD4',
    secondary: '#4ECDC4',
    cardBg: 'rgba(255, 255, 255, 0.2)',
    cardBgSolid: 'rgba(100, 200, 220, 0.3)',
    text: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.9)',
    subText: '#E0F7FA',
    chartLine: '#FFFFFF',
    bottomMessage: 'rgba(100, 200, 220, 0.9)',
  },
};

/**
 * OpenWeather 날씨 상태를 테마로 매핑
 */
export const getWeatherTheme = (weatherCondition) => {
  const condition = weatherCondition?.toLowerCase() || '';

  // 비/눈/소나기
  if (condition.includes('rain') || condition.includes('drizzle') ||
      condition.includes('snow') || condition.includes('thunderstorm') ||
      condition.includes('비') || condition.includes('눈') || condition.includes('소나기')) {
    return WEATHER_THEMES.rainy;
  }

  // 흐림/구름
  if (condition.includes('cloud') || condition.includes('overcast') ||
      condition.includes('mist') || condition.includes('fog') ||
      condition.includes('흐림') || condition.includes('구름') || condition.includes('안개')) {
    return WEATHER_THEMES.cloudy;
  }

  // 맑음 (기본값)
  return WEATHER_THEMES.sunny;
};

/**
 * 날씨 상태에 따른 테마 이름 반환
 */
export const getWeatherThemeName = (weatherCondition) => {
  const condition = weatherCondition?.toLowerCase() || '';

  if (condition.includes('rain') || condition.includes('drizzle') ||
      condition.includes('snow') || condition.includes('thunderstorm') ||
      condition.includes('비') || condition.includes('눈') || condition.includes('소나기')) {
    return 'rainy';
  }

  if (condition.includes('cloud') || condition.includes('overcast') ||
      condition.includes('mist') || condition.includes('fog') ||
      condition.includes('흐림') || condition.includes('구름') || condition.includes('안개')) {
    return 'cloudy';
  }

  return 'sunny';
};
