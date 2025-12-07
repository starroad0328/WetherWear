/**
 * 이미지에서 색상 추출 유틸리티
 * TODO: 실제 이미지 처리 라이브러리 구현 필요
 */

import { WARDROBE_COLORS } from '../constants/colors';

/**
 * RGB를 16진수로 변환
 */
const rgbToHex = (r, g, b) => {
  return '#' + [r, g, b]
    .map(x => x.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
};

/**
 * 두 색상 간의 거리 계산 (Euclidean distance)
 */
const colorDistance = (color1, color2) => {
  const r1 = parseInt(color1.slice(1, 3), 16);
  const g1 = parseInt(color1.slice(3, 5), 16);
  const b1 = parseInt(color1.slice(5, 7), 16);

  const r2 = parseInt(color2.slice(1, 3), 16);
  const g2 = parseInt(color2.slice(3, 5), 16);
  const b2 = parseInt(color2.slice(5, 7), 16);

  return Math.sqrt(
    Math.pow(r1 - r2, 2) +
    Math.pow(g1 - g2, 2) +
    Math.pow(b1 - b2, 2)
  );
};

/**
 * 추출된 색상을 기본 6색 중 하나로 매핑
 * @param {string} extractedColor - 추출된 색상 hex 코드
 * @returns {string} 매핑된 색상 코드
 */
export const mapToWardrobeColor = (extractedColor) => {
  let minDistance = Infinity;
  let closestColor = 'gray';

  Object.entries(WARDROBE_COLORS).forEach(([code, colorInfo]) => {
    const distance = colorDistance(extractedColor, colorInfo.hex);
    if (distance < minDistance) {
      minDistance = distance;
      closestColor = colorInfo.code;
    }
  });

  return closestColor;
};

/**
 * 이미지에서 dominant color 추출 (Mock 구현)
 * TODO: 실제 구현 시 react-native-palette 또는 유사 라이브러리 사용
 * @param {string} imageUri - 이미지 URI
 * @returns {Promise<string>} 추출된 색상 코드
 */
export const extractDominantColor = async (imageUri) => {
  try {
    // TODO: 실제 이미지 처리 로직 구현
    // 1. 이미지 로드
    // 2. K-means clustering 또는 palette extraction
    // 3. dominant color 선택
    // 4. 색온도 보정

    // Mock: 임시로 회색 반환
    console.warn('extractDominantColor: Mock implementation');
    return 'gray';
  } catch (error) {
    console.error('색상 추출 실패:', error);
    throw error;
  }
};

/**
 * 색온도 보정
 * @param {string} color - 색상 hex 코드
 * @returns {string} 보정된 색상 hex 코드
 */
export const adjustColorTemperature = (color) => {
  // TODO: 조명 영향을 고려한 색온도 보정 로직
  return color;
};
