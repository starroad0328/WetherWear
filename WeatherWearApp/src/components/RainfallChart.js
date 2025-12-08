import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * 강수량 차트 컴포넌트
 * 피그마 디자인 기반
 */
const RainfallChart = ({ data, theme }) => {
  const maxAmount = Math.max(...data.map((d) => d.amount), 0.1); // 최소값 방지

  const textColor = theme?.text || '#FFFFFF';
  const textSecondaryColor = theme?.textSecondary || 'rgba(255, 255, 255, 0.8)';
  const barColor = theme?.primary || 'rgba(34, 211, 238, 0.6)'; // cyan-400/60
  const cardBg = theme?.cardBg || 'rgba(255, 255, 255, 0.2)';

  return (
    <View style={[styles.container, { backgroundColor: cardBg }]}>
      {/* 시간 헤더 */}
      <View style={styles.timeRow}>
        {data.map((item, index) => (
          <View key={index} style={styles.timeItem}>
            <Text style={[styles.timeText, { color: textSecondaryColor }]}>
              {item.time}
            </Text>
          </View>
        ))}
      </View>

      {/* 바 차트 */}
      <View style={styles.chartRow}>
        {/* mm 라벨 */}
        <View style={styles.labelContainer}>
          <Text style={[styles.labelText, { color: textSecondaryColor }]}>mm</Text>
        </View>

        {/* 바들 */}
        {data.map((item, index) => {
          const heightPercent = maxAmount > 0 ? (item.amount / maxAmount) * 100 : 0;
          return (
            <View key={index} style={styles.barContainer}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${Math.max(heightPercent, 5)}%`,
                    backgroundColor: barColor,
                  },
                ]}
              />
            </View>
          );
        })}
      </View>

      {/* 수치 */}
      <View style={styles.valueRow}>
        {data.map((item, index) => (
          <View key={index} style={styles.valueItem}>
            <Text style={[styles.valueText, { color: textColor }]}>
              {item.amount.toFixed(1)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 16,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingLeft: 24, // mm 라벨 공간
  },
  timeItem: {
    flex: 1,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 10,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 64,
    marginTop: 8,
  },
  labelContainer: {
    width: 20,
    height: '100%',
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  labelText: {
    fontSize: 10,
  },
  barContainer: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  bar: {
    width: '80%',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    minHeight: 4,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
    paddingLeft: 24,
  },
  valueItem: {
    flex: 1,
    alignItems: 'center',
  },
  valueText: {
    fontSize: 10,
  },
});

export default RainfallChart;
