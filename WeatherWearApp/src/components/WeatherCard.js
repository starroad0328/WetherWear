import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Cloud, CloudRain, CloudSnow, Sun } from 'lucide-react-native';

/**
 * 날씨 카드 컴포넌트
 * 피그마 디자인 기반
 */
const WeatherCard = ({ temperature, condition, location }) => {
  const getWeatherIcon = () => {
    const iconSize = 80;
    switch (condition) {
      case 'sunny':
        return <Sun color="#FACC15" size={iconSize} />;
      case 'cloudy':
        return <Cloud color="#9CA3AF" size={iconSize} />;
      case 'rainy':
        return <CloudRain color="#60A5FA" size={iconSize} />;
      case 'snowy':
        return <CloudSnow color="#BFDBFE" size={iconSize} />;
      default:
        return <Sun color="#FACC15" size={iconSize} />;
    }
  };

  const getWeatherText = () => {
    switch (condition) {
      case 'sunny':
        return '맑음';
      case 'cloudy':
        return '흐림';
      case 'rainy':
        return '비';
      case 'snowy':
        return '눈';
      default:
        return '맑음';
    }
  };

  const getGradientColors = () => {
    switch (condition) {
      case 'sunny':
        return ['#60A5FA', '#2563EB']; // blue-400 to blue-600
      case 'cloudy':
        return ['#9CA3AF', '#4B5563']; // gray-400 to gray-600
      case 'rainy':
        return ['#3B82F6', '#1D4ED8']; // blue-500 to blue-700
      case 'snowy':
        return ['#93C5FD', '#3B82F6']; // blue-300 to blue-500
      default:
        return ['#60A5FA', '#2563EB'];
    }
  };

  return (
    <LinearGradient
      colors={getGradientColors()}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.content}>
        {/* 상단: 위치 + 온도 & 아이콘 */}
        <View style={styles.topSection}>
          <View style={styles.leftSection}>
            <Text style={styles.location}>{location}</Text>
            <Text style={styles.temperature}>{temperature}°</Text>
          </View>
          <View style={styles.iconContainer}>
            {getWeatherIcon()}
          </View>
        </View>

        {/* 하단: 날씨 상태 */}
        <View style={styles.bottomSection}>
          <Text style={styles.weatherText}>{getWeatherText()}</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  content: {
    padding: 24,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  leftSection: {
    flex: 1,
  },
  location: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  temperature: {
    fontSize: 48,
    fontWeight: '300',
    color: '#FFFFFF',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weatherText: {
    fontSize: 20,
    color: '#FFFFFF',
  },
});

export default WeatherCard;
