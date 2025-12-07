import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { getCurrentWeather } from '../services/weatherAPI';
import { getOutfitRecommendation } from '../services/recommendationEngine';
import { useUser } from '../context/UserContext';
import { useWardrobe } from '../context/WardrobeContext';
import { getCurrentLocation, getAddressFromCoordinates } from '../utils/locationService';
import { UI_COLORS } from '../constants/colors';

/**
 * HomeScreen - 메인 화면
 * 날씨 정보와 추천 코디를 표시합니다
 */
const HomeScreen = ({ navigation }) => {
  const { userProfile } = useUser();
  const { wardrobe } = useWardrobe();

  const [loading, setLoading] = useState(true);
  const [weatherData, setWeatherData] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [locationName, setLocationName] = useState('');

  // 초기 데이터 로드
  useEffect(() => {
    loadWeatherAndRecommendation();
  }, []);

  /**
   * 날씨 정보와 추천 코디 로드
   */
  const loadWeatherAndRecommendation = async () => {
    try {
      setLoading(true);

      // 1. 현재 위치 가져오기
      const location = await getCurrentLocation();
      console.log('위치 좌표:', location);

      // 2. 날씨 정보 가져오기
      const weather = await getCurrentWeather(
        location.latitude,
        location.longitude
      );
      setWeatherData(weather);
      console.log('날씨 데이터:', weather);

      // 3. 역지오코딩으로 정확한 주소 가져오기
      const address = await getAddressFromCoordinates(
        location.latitude,
        location.longitude
      );
      console.log('역지오코딩 결과:', address);

      // 4. 주소가 "알 수 없음"이면 OpenWeather의 도시 이름 사용
      const finalLocation = address !== '알 수 없음' ? address : weather.location;
      setLocationName(finalLocation);
      console.log('최종 위치 표시:', finalLocation);

      // 5. 추천 코디 생성
      const outfit = getOutfitRecommendation(weather, userProfile, wardrobe);
      setRecommendation(outfit);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      Alert.alert('오류', '날씨 정보를 불러올 수 없습니다.');
      console.error('Error loading data:', error);
    }
  };

  /**
   * 추천 새로고침
   */
  const handleRefresh = () => {
    loadWeatherAndRecommendation();
  };

  // 로딩 화면
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={UI_COLORS.primary} />
        <Text style={styles.loadingText}>날씨 정보를 불러오는 중...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* 상단: 날씨 정보 */}
      <View style={styles.weatherSection}>
        <Text style={styles.locationText}>📍 {locationName}</Text>
        <Text style={styles.tempText}>{weatherData?.temp}°C</Text>
        <Text style={styles.feelsLikeText}>
          체감 {weatherData?.feels_like}°C
        </Text>
        <Text style={styles.weatherDescription}>
          {weatherData?.description}
        </Text>
      </View>

      {/* 중간: 추천 코디 */}
      <View style={styles.recommendationSection}>
        <Text style={styles.sectionTitle}>
          {recommendation?.emoji || '👕'} 오늘의 추천
        </Text>

        {recommendation && (
          <>
            {/* 추천 메시지 */}
            <View style={styles.messageContainer}>
              <Text style={styles.messageMain}>
                {recommendation.message?.main || '오늘 뭐 입을까요?'}
              </Text>
              <Text style={styles.messageDetail}>
                {recommendation.message?.detail || ''}
              </Text>
              <Text style={styles.adjustedTempText}>
                조정된 체감온도: {recommendation.adjustedTemp}°C
              </Text>
            </View>

            {/* 추천 옷 목록 */}
            <View style={styles.outfitContainer}>
              {/* 아우터 */}
              {recommendation.outfit?.outer ? (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>🧥 아우터</Text>
                  <Text style={styles.clothingDetail}>
                    {recommendation.outfit.outer.type} ({recommendation.outfit.outer.color})
                  </Text>
                </View>
              ) : recommendation.baseOutfit?.outer?.length > 0 ? (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>🧥 아우터</Text>
                  <Text style={styles.clothingMissing}>
                    {recommendation.baseOutfit.outer[0]} 필요
                  </Text>
                </View>
              ) : null}

              {/* 상의 */}
              {recommendation.outfit?.top ? (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>👕 상의</Text>
                  <Text style={styles.clothingDetail}>
                    {recommendation.outfit.top.type} ({recommendation.outfit.top.color})
                  </Text>
                </View>
              ) : recommendation.baseOutfit?.top?.length > 0 ? (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>👕 상의</Text>
                  <Text style={styles.clothingMissing}>
                    {recommendation.baseOutfit.top[0]} 필요
                  </Text>
                </View>
              ) : null}

              {/* 하의 */}
              {recommendation.outfit?.bottom ? (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>👖 하의</Text>
                  <Text style={styles.clothingDetail}>
                    {recommendation.outfit.bottom.type} ({recommendation.outfit.bottom.color})
                  </Text>
                </View>
              ) : recommendation.baseOutfit?.bottom?.length > 0 ? (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>👖 하의</Text>
                  <Text style={styles.clothingMissing}>
                    {recommendation.baseOutfit.bottom[0]} 필요
                  </Text>
                </View>
              ) : null}

              {/* 악세서리 */}
              {recommendation.baseOutfit?.accessories?.length > 0 && (
                <View style={styles.clothingItem}>
                  <Text style={styles.clothingType}>✨ 악세서리</Text>
                  <Text style={styles.clothingDetail}>
                    {recommendation.baseOutfit.accessories.join(', ')}
                  </Text>
                </View>
              )}
            </View>

            {/* 팁 */}
            {recommendation.message?.tips?.length > 0 && (
              <View style={styles.tipsContainer}>
                <Text style={styles.tipsTitle}>💡 팁</Text>
                {recommendation.message.tips.map((tip, index) => (
                  <Text key={index} style={styles.tipText}>
                    • {tip}
                  </Text>
                ))}
              </View>
            )}

            {/* 없는 옷 안내 */}
            {recommendation.outfit?.missing?.length > 0 && (
              <TouchableOpacity
                style={styles.missingItemsContainer}
                onPress={() => navigation.navigate('AddItem')}
              >
                <Text style={styles.missingItemsText}>
                  옷장에 없는 옷이 있어요
                </Text>
                <Text style={styles.missingItemsSubText}>
                  탭해서 옷을 추가하세요
                </Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>

      {/* 하단: 버튼 */}
      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Wardrobe')}
        >
          <Text style={styles.buttonText}>내 옷장 보기</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('AddItem')}
        >
          <Text style={styles.buttonText}>옷 추가하기</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.refreshButton]}
          onPress={handleRefresh}
        >
          <Text style={styles.buttonText}>🔄 추천 새로고침</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: UI_COLORS.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: UI_COLORS.textLight,
  },

  // 날씨 섹션
  weatherSection: {
    backgroundColor: UI_COLORS.primary,
    padding: 32,
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  locationText: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  tempText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  feelsLikeText: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  weatherDescription: {
    fontSize: 18,
    color: '#FFFFFF',
    marginTop: 8,
  },

  // 추천 섹션
  recommendationSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: 16,
  },
  outfitContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  clothingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.border,
  },
  clothingType: {
    fontSize: 16,
    fontWeight: '600',
    color: UI_COLORS.text,
  },
  clothingDetail: {
    fontSize: 16,
    color: UI_COLORS.textLight,
  },
  clothingMissing: {
    fontSize: 16,
    color: '#FF6B6B',
    fontStyle: 'italic',
  },

  // 메시지 컨테이너
  messageContainer: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  messageMain: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  messageDetail: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  adjustedTempText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },

  // 팁 컨테이너
  tipsContainer: {
    backgroundColor: '#FFF9E6',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },

  // 옷 부족 안내
  missingItemsContainer: {
    backgroundColor: '#FFF3CD',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  missingItemsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  missingItemsSubText: {
    fontSize: 14,
    color: '#856404',
    textAlign: 'center',
    marginBottom: 16,
  },
  addItemButton: {
    backgroundColor: UI_COLORS.warning,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addItemButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // 버튼 섹션
  buttonSection: {
    padding: 20,
    gap: 12,
  },
  button: {
    backgroundColor: UI_COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  refreshButton: {
    backgroundColor: UI_COLORS.secondary,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default HomeScreen;
