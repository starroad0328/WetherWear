/**
 * 날씨 기반 옷 추천 엔진
 * - 연령대 + 체감 민감도 기반 추천
 * - 규칙 기반(rule-based) MVP
 */

import {
  OUTFIT_BY_TEMP,
  OUTFIT_BY_AGE,
  RECOMMENDATION_MESSAGES,
  SENSITIVITY_MAP,
  AGE_TEMP_OFFSET,
} from '../constants/outfitTemplates';

/**
 * 연령대 그룹 결정
 * @param {string} age - 연령대 (10s, 20s, 30s, 40s, 50s, 60s)
 * @returns {string} 연령대 그룹 (teen_20, age_30_40, age_50_plus)
 */
const getAgeGroup = (age) => {
  if (['10s', '20s'].includes(age)) return 'teen_20';
  if (['30s', '40s'].includes(age)) return 'age_30_40';
  if (['50s', '60s'].includes(age)) return 'age_50_plus';
  return 'age_30_40'; // 기본값
};

/**
 * 온도 레벨 결정
 * @param {number} temp - 조정된 체감온도
 * @returns {string} 온도 레벨 (freezing, very_cold, cold, ...)
 */
const getTempLevel = (temp) => {
  if (temp < 0) return 'freezing';
  if (temp < 5) return 'very_cold';
  if (temp < 9) return 'cold';
  if (temp < 12) return 'chilly';
  if (temp < 17) return 'cool';
  if (temp < 20) return 'mild';
  if (temp < 24) return 'warm';
  if (temp < 28) return 'hot';
  return 'very_hot';
};

/**
 * 옷 추천 엔진 (메인 함수)
 * @param {Object} weather - 날씨 정보 { temp, feels_like, wind, humidity }
 * @param {Object} userProfile - 유저 프로필 { age, gender, sensitivity }
 * @param {Object} wardrobe - 유저 옷장 데이터
 * @returns {Object} 추천 결과
 */
export const getOutfitRecommendation = (weather, userProfile, wardrobe) => {
  // 기본값 처리
  if (!weather || !userProfile) {
    console.warn('날씨 또는 프로필 데이터가 없습니다.');
    return null;
  }

  const { feels_like } = weather;
  const { age, sensitivity } = userProfile;

  console.log('\n=== 옷 추천 로직 시작 ===');

  // 1. 연령대 그룹 결정
  const ageGroup = getAgeGroup(age);
  console.log('연령대 그룹:', ageGroup, `(원본: ${age})`);

  // 2. 민감도를 숫자로 변환
  const sensitivityLevel = SENSITIVITY_MAP[sensitivity] || 0;
  console.log('체감 민감도:', sensitivity, `(레벨: ${sensitivityLevel})`);

  // 3. 연령대 온도 오프셋
  const ageOffset = AGE_TEMP_OFFSET[ageGroup] || 0;
  console.log('연령대 오프셋:', ageOffset, '°C');

  // 4. 활동 타입 오프셋 (추후 구현 예정)
  const activityOffset = 0;

  // 5. 최종 체감온도 계산
  const adjustedTemp = feels_like + (sensitivityLevel * 2) + ageOffset + activityOffset;

  console.log('기준 체감온도:', feels_like, '°C');
  console.log('민감도 보정:', sensitivityLevel * 2, '°C');
  console.log('최종 조정 온도:', adjustedTemp, '°C');

  // 6. 온도대 결정
  const tempLevel = getTempLevel(adjustedTemp);
  console.log('온도 레벨:', tempLevel);

  // 7. 기본 옷차림 가져오기
  const baseOutfit = OUTFIT_BY_TEMP[tempLevel];
  if (!baseOutfit) {
    console.error('온도 레벨에 해당하는 옷차림을 찾을 수 없습니다:', tempLevel);
    return null;
  }

  // 8. 메시지 가져오기
  const message = RECOMMENDATION_MESSAGES[tempLevel];

  // 9. 옷장에서 실제 옷 찾기
  const selectedOutfit = selectFromWardrobe(baseOutfit, wardrobe);

  console.log('추천 완료:', {
    tempLevel,
    items: selectedOutfit,
  });
  console.log('=== 옷 추천 로직 종료 ===\n');

  return {
    adjustedTemp: Math.round(adjustedTemp),
    tempLevel,
    outfit: selectedOutfit,
    baseOutfit, // 기본 템플릿
    message,
    emoji: baseOutfit.emoji,
  };
};

/**
 * 옷장에서 실제 옷 선택
 * @param {Object} baseOutfit - 기본 옷차림 템플릿
 * @param {Object} wardrobe - 유저 옷장
 * @returns {Object} 선택된 옷 아이템
 */
const selectFromWardrobe = (baseOutfit, wardrobe) => {
  const selected = {
    outer: null,
    top: null,
    bottom: null,
    accessories: [],
    missing: [], // 없는 아이템
  };

  // 아우터 찾기
  if (baseOutfit.outer && baseOutfit.outer.length > 0 && wardrobe?.outer) {
    for (const recommendedType of baseOutfit.outer) {
      const item = wardrobe.outer.find(
        (w) => w.type === recommendedType || w.type.includes(recommendedType)
      );
      if (item) {
        selected.outer = item;
        break;
      }
    }
    if (!selected.outer) {
      selected.missing.push({ category: 'outer', types: baseOutfit.outer });
    }
  }

  // 상의 찾기
  if (baseOutfit.top && baseOutfit.top.length > 0 && wardrobe?.tops) {
    for (const recommendedType of baseOutfit.top) {
      const item = wardrobe.tops.find(
        (w) => w.type === recommendedType || w.type.includes(recommendedType)
      );
      if (item) {
        selected.top = item;
        break;
      }
    }
    if (!selected.top) {
      selected.missing.push({ category: 'tops', types: baseOutfit.top });
    }
  }

  // 하의 찾기
  if (baseOutfit.bottom && baseOutfit.bottom.length > 0 && wardrobe?.bottom) {
    for (const recommendedType of baseOutfit.bottom) {
      const item = wardrobe.bottom.find(
        (w) => w.type === recommendedType || w.type.includes(recommendedType)
      );
      if (item) {
        selected.bottom = item;
        break;
      }
    }
    if (!selected.bottom) {
      selected.missing.push({ category: 'bottom', types: baseOutfit.bottom });
    }
  }

  console.log('옷장에서 선택된 아이템:', selected);

  return selected;
};

/**
 * 추천 옷차림 텍스트 생성
 * @param {Object} recommendation - 추천 결과
 * @returns {string} 추천 텍스트
 */
export const getRecommendationText = (recommendation) => {
  if (!recommendation) return '추천을 생성할 수 없습니다.';

  const { outfit, baseOutfit, message } = recommendation;
  const items = [];

  if (outfit.outer) items.push(outfit.outer.type);
  if (outfit.top) items.push(outfit.top.type);
  if (outfit.bottom) items.push(outfit.bottom.type);

  if (items.length === 0) {
    return baseOutfit.description;
  }

  return `${items.join(' + ')} 추천드려요! ${message.emoji || ''}`;
};
