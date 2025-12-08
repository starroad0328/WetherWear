import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { Cloud, CloudRain, Sun, CloudSnow, Droplet } from 'lucide-react-native';

/**
 * 시간별 날씨 예보 컴포넌트
 * 피그마 디자인 기반
 */
const HourlyForecast = ({ data, theme }) => {
  const getWeatherIcon = (condition) => {
    const iconColor = theme?.text || '#FFFFFF';
    const iconSize = 24;

    switch (condition) {
      case 'sunny':
        return <Sun color={iconColor} size={iconSize} />;
      case 'cloudy':
        return <Cloud color={iconColor} size={iconSize} />;
      case 'rainy':
        return <CloudRain color={iconColor} size={iconSize} />;
      case 'snowy':
        return <CloudSnow color={iconColor} size={iconSize} />;
      default:
        return <Cloud color={iconColor} size={iconSize} />;
    }
  };

  // 온도 범위 찾기 (그래프용)
  const temps = data.map((d) => d.temperature);
  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);
  const tempRange = maxTemp - minTemp;

  // 각 포인트의 y 위치 계산 (0-100%, 역순으로)
  const getYPosition = (temp) => {
    if (tempRange === 0) return 50; // 모든 온도가 같으면 중앙에
    return 100 - ((temp - minTemp) / tempRange) * 100;
  };

  // SVG path 생성
  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = getYPosition(item.temperature);
    return { x, y };
  });

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const textColor = theme?.text || '#FFFFFF';
  const textSecondaryColor = theme?.textSecondary || 'rgba(255, 255, 255, 0.8)';

  return (
    <View style={styles.container}>
      {/* 시간대별 정보 */}
      <View style={styles.hourlyRow}>
        {data.map((item, index) => (
          <View key={index} style={styles.hourlyItem}>
            <Text style={[styles.timeText, { color: textSecondaryColor }]}>
              {item.time}
            </Text>
            <View style={styles.iconContainer}>
              {getWeatherIcon(item.condition)}
            </View>
            <Text style={[styles.tempText, { color: textColor }]}>
              {item.temperature}°
            </Text>
          </View>
        ))}
      </View>

      {/* 온도 그래프 */}
      <View style={styles.graphContainer}>
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <Path
            d={pathD}
            fill="none"
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="2"
          />
          {points.map((p, i) => (
            <Circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="3"
              fill="white"
            />
          ))}
        </Svg>
      </View>

      {/* 강수 확률 */}
      <View style={styles.rainRow}>
        {data.map((item, index) => (
          <View key={index} style={styles.rainItem}>
            <Droplet
              color={textColor}
              size={12}
              fill={textColor}
            />
            <Text style={[styles.rainText, { color: textColor }]}>
              {item.precipitation}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  hourlyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hourlyItem: {
    alignItems: 'center',
    flex: 1,
  },
  timeText: {
    fontSize: 10,
    marginBottom: 8,
  },
  iconContainer: {
    marginBottom: 8,
  },
  tempText: {
    fontSize: 14,
    fontWeight: '500',
  },
  graphContainer: {
    height: 48,
    marginVertical: 8,
  },
  rainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rainItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 2,
  },
  rainText: {
    fontSize: 10,
  },
});

export default HourlyForecast;
