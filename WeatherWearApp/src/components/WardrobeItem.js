import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { UI_COLORS, WARDROBE_COLORS } from '../constants/colors';

/**
 * WardrobeItem - 옷장 아이템 카드 컴포넌트
 */
const WardrobeItem = ({ item, onPress, onDelete }) => {
  // 색상 정보 가져오기
  const colorInfo = Object.values(WARDROBE_COLORS).find(
    (c) => c.code === item.color
  );

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress && onPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {/* 색상 표시 */}
        <View
          style={[
            styles.colorBox,
            {
              backgroundColor: colorInfo?.hex || '#CCCCCC',
              borderWidth: item.color === 'white' ? 1 : 0,
              borderColor: '#E0E0E0',
            },
          ]}
        />

        {/* 옷 정보 */}
        <View style={styles.info}>
          <Text style={styles.typeName}>{item.typeName}</Text>
          <Text style={styles.colorName}>{colorInfo?.name || item.color}</Text>
        </View>

        {/* 삭제 버튼 */}
        {onDelete && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => onDelete(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.deleteText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  colorBox: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  typeName: {
    fontSize: 18,
    fontWeight: '600',
    color: UI_COLORS.text,
    marginBottom: 4,
  },
  colorName: {
    fontSize: 14,
    color: UI_COLORS.textLight,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: UI_COLORS.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default WardrobeItem;
