import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Shirt } from 'lucide-react-native';

/**
 * 추천 옷차림 컴포넌트
 * 피그마 디자인 기반
 */
const OutfitRecommendation = ({ temperature, condition, theme }) => {
  const getOutfitRecommendation = () => {
    if (temperature >= 28) {
      return {
        items: [
          { icon: '👕', name: '반팔 티셔츠' },
          { icon: '🩳', name: '반바지' },
          { icon: '🕶️', name: '선글라스' },
          { icon: '🧴', name: '자외선 차단제' },
        ],
        tip: '매우 더운 날씨입니다. 가벼운 옷차림을 추천합니다.',
      };
    } else if (temperature >= 23) {
      return {
        items: [
          { icon: '👕', name: '반팔 티셔츠' },
          { icon: '👖', name: '긴바지' },
          { icon: '👟', name: '운동화' },
        ],
        tip: '야외 활동하기 좋은 날씨입니다.',
      };
    } else if (temperature >= 20) {
      return {
        items: [
          { icon: '👕', name: '긴팔 티셔츠' },
          { icon: '👖', name: '청바지' },
          { icon: '🧥', name: '가벼운 겉옷' },
        ],
        tip: '아침저녁으로 쌀쌀할 수 있습니다.',
      };
    } else if (temperature >= 17) {
      return {
        items: [
          { icon: '👔', name: '니트/맨투맨' },
          { icon: '👖', name: '청바지' },
          { icon: '🧥', name: '가디건' },
        ],
        tip: '환절기 날씨입니다. 겉옷을 챙기세요.',
      };
    } else if (temperature >= 12) {
      return {
        items: [
          { icon: '👔', name: '니트/후드' },
          { icon: '👖', name: '긴바지' },
          { icon: '🧥', name: '자켓' },
        ],
        tip: '쌀쌀한 날씨입니다. 따뜻하게 입으세요.',
      };
    } else if (temperature >= 5) {
      return {
        items: [
          { icon: '🧥', name: '코트' },
          { icon: '👖', name: '기모 바지' },
          { icon: '🧣', name: '목도리' },
          { icon: '🧤', name: '장갑' },
        ],
        tip: '추운 날씨입니다. 두툼한 외투를 입으세요.',
      };
    } else {
      return {
        items: [
          { icon: '🧥', name: '패딩/두꺼운 코트' },
          { icon: '👖', name: '기모 바지' },
          { icon: '🧣', name: '목도리' },
          { icon: '🧤', name: '장갑' },
          { icon: '🎿', name: '방한용품' },
        ],
        tip: '매우 추운 날씨입니다. 완전 방한을 하세요.',
      };
    }
  };

  const recommendation = getOutfitRecommendation();

  // 비나 눈이 오는 경우 우산 추가
  if (condition === 'rainy' || condition === 'snowy') {
    const umbrellaExists = recommendation.items.some(item => item.name === '우산');
    if (!umbrellaExists) {
      recommendation.items.push({ icon: '☂️', name: '우산' });
    }
  }

  const textColor = theme?.text || '#1a1a1a';
  const cardBg = theme?.cardBg || 'rgba(255, 255, 255, 0.9)';

  return (
    <View style={[styles.card, { backgroundColor: cardBg }]}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Shirt color="#2563EB" size={20} />
        <Text style={[styles.title, { color: textColor }]}>추천 옷차림</Text>
      </View>

      {/* 아이템 그리드 */}
      <View style={styles.itemsGrid}>
        {recommendation.items.map((item, index) => (
          <View key={index} style={styles.itemBox}>
            <Text style={styles.itemIcon}>{item.icon}</Text>
            <Text style={styles.itemName}>{item.name}</Text>
          </View>
        ))}
      </View>

      {/* 팁 */}
      <View style={styles.tipBox}>
        <Text style={styles.tipText}>{recommendation.tip}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  itemBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 10,
    width: '47%',
  },
  itemIcon: {
    fontSize: 24,
  },
  itemName: {
    fontSize: 13,
    color: '#404040',
    flexShrink: 1,
  },
  tipBox: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 10,
    padding: 12,
  },
  tipText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },
});

export default OutfitRecommendation;
