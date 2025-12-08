import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Droplets, Wind, Eye, Thermometer } from 'lucide-react-native';

/**
 * 날씨 상세 정보 컴포넌트
 * 피그마 디자인 기반
 */
const WeatherDetail = ({ humidity, windSpeed, visibility, feelsLike }) => {
  const details = [
    {
      icon: <Droplets color="#2563EB" size={20} />,
      label: '습도',
      value: `${humidity}%`,
    },
    {
      icon: <Wind color="#2563EB" size={20} />,
      label: '풍속',
      value: `${windSpeed}m/s`,
    },
    {
      icon: <Eye color="#2563EB" size={20} />,
      label: '가시거리',
      value: `${visibility}km`,
    },
    {
      icon: <Thermometer color="#2563EB" size={20} />,
      label: '체감온도',
      value: `${feelsLike}°`,
    },
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>날씨 정보</Text>

      <View style={styles.grid}>
        {details.map((detail, index) => (
          <View key={index} style={styles.detailItem}>
            <View style={styles.labelRow}>
              {detail.icon}
              <Text style={styles.label}>{detail.label}</Text>
            </View>
            <Text style={styles.value}>{detail.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#171717', // neutral-900
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  detailItem: {
    width: '46%',
    backgroundColor: '#F9FAFB', // gray-50
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#525252', // neutral-600
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#171717', // neutral-900
  },
});

export default WeatherDetail;
