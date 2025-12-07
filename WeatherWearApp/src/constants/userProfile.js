/**
 * 사용자 프로필 관련 상수
 */

export const GENDER = {
  MALE: { id: 'male', name: '남성', korean: '남' },
  FEMALE: { id: 'female', name: '여성', korean: '여' },
};

export const AGE_GROUPS = {
  TEENS: { id: 'teens', name: '10대', range: '10-19' },
  TWENTIES: { id: '20s', name: '20대', range: '20-29' },
  THIRTIES: { id: '30s', name: '30대', range: '30-39' },
  FORTIES: { id: '40s', name: '40대', range: '40-49' },
  FIFTIES_PLUS: { id: '50s+', name: '50대 이상', range: '50+' },
};

export const TEMPERATURE_SENSITIVITY = {
  COLD_SENSITIVE: { id: 'cold', name: '추위를 많이 탐', offset: 2 },
  NORMAL: { id: 'normal', name: '보통', offset: 0 },
  HEAT_SENSITIVE: { id: 'heat', name: '더위를 많이 탐', offset: -2 },
};
