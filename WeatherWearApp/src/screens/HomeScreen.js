import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MapPin, Wind, Droplets, Eye, Shirt } from 'lucide-react-native';
import { getCurrentWeather } from '../services/weatherAPI';
import { getOutfitRecommendation } from '../services/recommendationEngine';
import { useUser } from '../context/UserContext';
import { useWardrobe } from '../context/WardrobeContext';
import { getCurrentLocation, getAddressFromCoordinates } from '../utils/locationService';
import HourlyForecast from '../components/HourlyForecast';
import RainfallChart from '../components/RainfallChart';

/**
 * HomeScreen - 메인 날씨 화면
 * 피그마 WeatherApp 컴포넌트 기반
 */
const HomeScreen = ({ navigation }) => {
  const { userProfile } = useUser();
  const { wardrobe } = useWardrobe();

  const [loading, setLoading] = useState(true);
  const [weatherData, setWeatherData] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [locationName, setLocationName] = useState('');
  const [condition, setCondition] = useState('sunny');

  useEffect(() => {
    loadWeatherAndRecommendation();
  }, []);

  const loadWeatherAndRecommendation = async () => {
    try {
      setLoading(true);

      const location = await getCurrentLocation();
      const weather = await getCurrentWeather(location.latitude, location.longitude);
      setWeatherData(weather);

      // 날씨 상태 결정
      const weatherCondition = getCondition(weather.weather);
      setCondition(weatherCondition);

      const address = await getAddressFromCoordinates(location.latitude, location.longitude);
      const finalLocation = address !== '알 수 없음' ? address : weather.location;
      setLocationName(finalLocation);

      const outfit = getOutfitRecommendation(weather, userProfile, wardrobe);
      setRecommendation(outfit);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      Alert.alert('오류', '날씨 정보를 불러올 수 없습니다.');
      console.error('Error loading data:', error);
    }
  };

  // 날씨 상태 결정
  const getCondition = (weather) => {
    const w = weather?.toLowerCase() || '';
    if (w.includes('rain') || w.includes('drizzle') || w.includes('비') || w.includes('소나기')) {
      return 'rainy';
    }
    if (w.includes('snow') || w.includes('눈')) {
      return 'snowy';
    }
    if (w.includes('cloud') || w.includes('overcast') || w.includes('흐림') || w.includes('구름')) {
      return 'cloudy';
    }
    return 'sunny';
  };

  // 그라데이션 색상
  const getGradientColors = () => {
    switch (condition) {
      case 'sunny':
        return ['#FBBF24', '#FB923C', '#F9A8D4'];
      case 'cloudy':
        return ['#4B5563', '#9CA3AF', '#CBD5E1'];
      case 'rainy':
        return ['#2563EB', '#06B6D4', '#14B8A6'];
      case 'snowy':
        return ['#BFDBFE', '#CFFAFE', '#FFFFFF'];
      default:
        return ['#38BDF8', '#60A5FA'];
    }
  };

  // 날씨 설명
  const getWeatherDescription = () => {
    switch (condition) {
      case 'sunny': return '맑음';
      case 'cloudy': return '흐림';
      case 'rainy': return '흐리고 비';
      case 'snowy': return '눈';
      default: return '맑음';
    }
  };

  // 예보 메시지
  const getForecastMessage = () => {
    switch (condition) {
      case 'sunny': return '하루 종일 맑은 날씨가 이어져요';
      case 'cloudy': return '오늘 하루 흐린 날씨가 계속돼요';
      case 'rainy': return '14시에는 비가 그치고 구름이 많은 날씨가 예상돼요';
      default: return '쾌적한 날씨가 예상돼요';
    }
  };

  // 시간별 예보 데이터
  const getHourlyData = () => {
    const baseTemp = weatherData?.temp || 20;
    switch (condition) {
      case 'sunny':
        return [
          { time: '11시', condition: 'sunny', temperature: baseTemp, precipitation: 0 },
          { time: '12시', condition: 'sunny', temperature: baseTemp + 2, precipitation: 0 },
          { time: '1시', condition: 'sunny', temperature: baseTemp + 3, precipitation: 0 },
          { time: '2시', condition: 'sunny', temperature: baseTemp + 4, precipitation: 0 },
          { time: '3시', condition: 'sunny', temperature: baseTemp + 3, precipitation: 0 },
          { time: '4시', condition: 'cloudy', temperature: baseTemp + 2, precipitation: 10 },
          { time: '5시', condition: 'cloudy', temperature: baseTemp, precipitation: 10 },
        ];
      case 'cloudy':
        return [
          { time: '11시', condition: 'cloudy', temperature: baseTemp, precipitation: 20 },
          { time: '12시', condition: 'cloudy', temperature: baseTemp + 1, precipitation: 20 },
          { time: '1시', condition: 'cloudy', temperature: baseTemp + 2, precipitation: 30 },
          { time: '2시', condition: 'cloudy', temperature: baseTemp + 2, precipitation: 30 },
          { time: '3시', condition: 'cloudy', temperature: baseTemp + 1, precipitation: 20 },
          { time: '4시', condition: 'cloudy', temperature: baseTemp, precipitation: 20 },
          { time: '5시', condition: 'cloudy', temperature: baseTemp - 1, precipitation: 10 },
        ];
      case 'rainy':
        return [
          { time: '11시', condition: 'rainy', temperature: baseTemp, precipitation: 80 },
          { time: '12시', condition: 'rainy', temperature: baseTemp, precipitation: 80 },
          { time: '1시', condition: 'rainy', temperature: baseTemp + 1, precipitation: 80 },
          { time: '2시', condition: 'cloudy', temperature: baseTemp + 2, precipitation: 40 },
          { time: '3시', condition: 'cloudy', temperature: baseTemp + 2, precipitation: 40 },
          { time: '4시', condition: 'sunny', temperature: baseTemp + 1, precipitation: 0 },
          { time: '5시', condition: 'sunny', temperature: baseTemp, precipitation: 0 },
        ];
      default:
        return [
          { time: '11시', condition: 'sunny', temperature: baseTemp, precipitation: 0 },
          { time: '12시', condition: 'sunny', temperature: baseTemp + 2, precipitation: 0 },
          { time: '1시', condition: 'sunny', temperature: baseTemp + 3, precipitation: 0 },
          { time: '2시', condition: 'sunny', temperature: baseTemp + 4, precipitation: 0 },
          { time: '3시', condition: 'sunny', temperature: baseTemp + 3, precipitation: 0 },
          { time: '4시', condition: 'sunny', temperature: baseTemp + 1, precipitation: 0 },
          { time: '5시', condition: 'sunny', temperature: baseTemp - 1, precipitation: 0 },
        ];
    }
  };

  // 강수량 데이터
  const getRainfallData = () => {
    switch (condition) {
      case 'sunny':
        return [
          { time: '11시', amount: 0 },
          { time: '12시', amount: 0 },
          { time: '1시', amount: 0 },
          { time: '2시', amount: 0 },
          { time: '3시', amount: 0 },
          { time: '4시', amount: 0 },
          { time: '5시', amount: 0 },
        ];
      case 'cloudy':
        return [
          { time: '11시', amount: 0 },
          { time: '12시', amount: 0.2 },
          { time: '1시', amount: 0.1 },
          { time: '2시', amount: 0 },
          { time: '3시', amount: 0 },
          { time: '4시', amount: 0 },
          { time: '5시', amount: 0 },
        ];
      case 'rainy':
        return [
          { time: '11시', amount: 0 },
          { time: '12시', amount: 4.9 },
          { time: '1시', amount: 2.5 },
          { time: '2시', amount: 0.6 },
          { time: '3시', amount: 0 },
          { time: '4시', amount: 0 },
          { time: '5시', amount: 0 },
        ];
      default:
        return [
          { time: '11시', amount: 0 },
          { time: '12시', amount: 0 },
          { time: '1시', amount: 0 },
          { time: '2시', amount: 0 },
          { time: '3시', amount: 0 },
          { time: '4시', amount: 0 },
          { time: '5시', amount: 0 },
        ];
    }
  };

  // 옷차림 추천 (온도 기반)
  const getOutfitData = () => {
    const temp = weatherData?.temp || 20;
    let items = [];
    let tip = '';

    if (temp >= 28) {
      items = [
        { icon: '👕', name: '반팔 티셔츠' },
        { icon: '🩳', name: '반바지' },
        { icon: '🕶️', name: '선글라스' },
        { icon: '🧴', name: '자외선 차단제' },
      ];
      tip = '매우 더운 날씨입니다. 가벼운 옷차림을 추천합니다.';
    } else if (temp >= 23) {
      items = [
        { icon: '👕', name: '반팔 티셔츠' },
        { icon: '👖', name: '긴바지' },
        { icon: '👟', name: '운동화' },
      ];
      tip = '야외 활동하기 좋은 날씨입니다.';
    } else if (temp >= 20) {
      items = [
        { icon: '👕', name: '긴팔 티셔츠' },
        { icon: '👖', name: '청바지' },
        { icon: '🧥', name: '가벼운 겉옷' },
      ];
      tip = '아침저녁으로 쌀쌀할 수 있습니다.';
    } else if (temp >= 17) {
      items = [
        { icon: '👔', name: '니트/맨투맨' },
        { icon: '👖', name: '청바지' },
        { icon: '🧥', name: '가디건' },
      ];
      tip = '환절기 날씨입니다. 겉옷을 챙기세요.';
    } else if (temp >= 12) {
      items = [
        { icon: '👔', name: '니트/후드' },
        { icon: '👖', name: '긴바지' },
        { icon: '🧥', name: '자켓' },
      ];
      tip = '쌀쌀한 날씨입니다. 따뜻하게 입으세요.';
    } else if (temp >= 5) {
      items = [
        { icon: '🧥', name: '코트' },
        { icon: '👖', name: '기모 바지' },
        { icon: '🧣', name: '목도리' },
        { icon: '🧤', name: '장갑' },
      ];
      tip = '추운 날씨입니다. 두툼한 외투를 입으세요.';
    } else {
      items = [
        { icon: '🧥', name: '패딩/두꺼운 코트' },
        { icon: '👖', name: '기모 바지' },
        { icon: '🧣', name: '목도리' },
        { icon: '🧤', name: '장갑' },
      ];
      tip = '매우 추운 날씨입니다. 완전 방한을 하세요.';
    }

    // 비/눈일 때 우산 추가
    if (condition === 'rainy' || condition === 'snowy') {
      const hasUmbrella = items.some(item => item.name === '우산');
      if (!hasUmbrella) {
        items.push({ icon: '☂️', name: '우산' });
      }
    }

    return { items, tip };
  };

  const theme = {
    text: condition === 'cloudy' ? '#1F2937' : '#FFFFFF',
    textSecondary: condition === 'cloudy' ? 'rgba(31, 41, 55, 0.8)' : 'rgba(255, 255, 255, 0.8)',
    cardBg: 'rgba(255, 255, 255, 0.2)',
    primary: condition === 'rainy' ? 'rgba(34, 211, 238, 0.6)' : 'rgba(255, 255, 255, 0.4)',
  };

  if (loading) {
    return (
      <LinearGradient colors={getGradientColors()} style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color="#FFFFFF" />
        <Text style={styles.loadingText}>날씨 정보를 불러오는 중...</Text>
      </LinearGradient>
    );
  }

  const outfitData = getOutfitData();
  const temp = weatherData?.temp || 0;
  const highTemp = temp + 3;
  const lowTemp = temp - 2;

  return (
    <LinearGradient colors={getGradientColors()} style={styles.container}>
      <StatusBar barStyle={condition === 'cloudy' ? 'dark-content' : 'light-content'} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 상단 상태바 */}
        <View style={styles.statusBar}>
          <Text style={[styles.statusTime, { color: theme.text }]}>10:52</Text>
          <Text style={[styles.statusBattery, { color: theme.text }]}>70%</Text>
        </View>

        {/* 헤더 - 위치 */}
        <View style={styles.header}>
          <MapPin color={theme.text} size={16} />
          <Text style={[styles.locationText, { color: theme.text }]}>
            서울, {locationName}
          </Text>
        </View>

        {/* 메인 날씨 정보 */}
        <View style={styles.mainWeather}>
          {/* 왼쪽: 온도 */}
          <View style={styles.tempSection}>
            <View style={styles.tempRow}>
              <Text style={[styles.tempText, { color: theme.text }]}>{temp}</Text>
              <Text style={[styles.tempDegree, { color: theme.text }]}>°</Text>
            </View>
            <Text style={[styles.weatherDesc, { color: theme.text }]}>
              {getWeatherDescription()}
            </Text>
            <View style={styles.tempDetails}>
              <Text style={[styles.tempRange, { color: theme.textSecondary }]}>
                {lowTemp}° / {highTemp}°
              </Text>
              <Text style={[styles.feelsLike, { color: theme.textSecondary }]}>
                체감 {weatherData?.feels_like}°
              </Text>
            </View>
          </View>

          {/* 오른쪽: 옷차림 추천 */}
          <View style={[styles.outfitCard, { backgroundColor: theme.cardBg }]}>
            <View style={styles.outfitHeader}>
              <Shirt color={theme.text} size={16} />
              <Text style={[styles.outfitTitle, { color: theme.text }]}>추천 옷차림</Text>
            </View>
            <View style={styles.outfitGrid}>
              {outfitData.items.slice(0, 4).map((item, index) => (
                <View key={index} style={[styles.outfitItem, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                  <Text style={styles.outfitIcon}>{item.icon}</Text>
                  <Text style={[styles.outfitName, { color: theme.text }]}>{item.name}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* 시간대별 예보 */}
        <View style={[styles.forecastCard, { backgroundColor: theme.cardBg }]}>
          <Text style={[styles.forecastMessage, { color: theme.text }]}>
            {getForecastMessage()}
          </Text>
          <HourlyForecast data={getHourlyData()} theme={theme} />
        </View>

        {/* 강수량 차트 (비/흐림일 때만) */}
        {(condition === 'rainy' || condition === 'cloudy') && (
          <View style={styles.rainfallSection}>
            <RainfallChart data={getRainfallData()} theme={theme} />
          </View>
        )}

        {/* 추가 정보 */}
        <View style={[styles.detailsCard, { backgroundColor: theme.cardBg }]}>
          <View style={styles.detailItem}>
            <Wind color={theme.textSecondary} size={20} />
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>풍속</Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {weatherData?.wind} m/s
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Droplets color={theme.textSecondary} size={20} />
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>습도</Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>
              {weatherData?.humidity}%
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Eye color={theme.textSecondary} size={20} />
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>가시거리</Text>
            <Text style={[styles.detailValue, { color: theme.text }]}>10 km</Text>
          </View>
        </View>

        {/* 옷차림 팁 */}
        <View style={[styles.tipCard, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
          <Text style={[styles.tipText, { color: theme.text }]}>{outfitData.tip}</Text>
        </View>

        {/* 하단 여백 */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#FFFFFF',
  },

  // 상태바
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  statusTime: {
    fontSize: 12,
    opacity: 0.8,
  },
  statusBattery: {
    fontSize: 12,
    opacity: 0.8,
  },

  // 헤더
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 8,
  },
  locationText: {
    fontSize: 14,
  },

  // 메인 날씨
  mainWeather: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 16,
  },
  tempSection: {
    flex: 1,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tempText: {
    fontSize: 64,
    fontWeight: '300',
  },
  tempDegree: {
    fontSize: 32,
    marginTop: 8,
  },
  weatherDesc: {
    fontSize: 18,
    marginTop: -4,
  },
  tempDetails: {
    marginTop: 8,
    gap: 2,
  },
  tempRange: {
    fontSize: 12,
  },
  feelsLike: {
    fontSize: 12,
  },

  // 옷차림 카드
  outfitCard: {
    flex: 1,
    borderRadius: 24,
    padding: 12,
  },
  outfitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  outfitTitle: {
    fontSize: 14,
  },
  outfitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  outfitItem: {
    width: '46%',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
  },
  outfitIcon: {
    fontSize: 24,
    marginBottom: 2,
  },
  outfitName: {
    fontSize: 10,
    textAlign: 'center',
  },

  // 시간대별 예보
  forecastCard: {
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 24,
    padding: 16,
  },
  forecastMessage: {
    fontSize: 14,
    marginBottom: 12,
  },

  // 강수량
  rainfallSection: {
    marginHorizontal: 24,
    marginBottom: 16,
  },

  // 상세 정보
  detailsCard: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 24,
    padding: 16,
    justifyContent: 'space-around',
  },
  detailItem: {
    alignItems: 'center',
    gap: 4,
  },
  detailLabel: {
    fontSize: 12,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
  },

  // 팁 카드
  tipCard: {
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 16,
  },
  tipText: {
    fontSize: 14,
    textAlign: 'center',
  },

  bottomSpacer: {
    height: 20,
  },
});

export default HomeScreen;
