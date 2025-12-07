import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useWardrobe } from '../context/WardrobeContext';
import { UI_COLORS } from '../constants/colors';
import { CLOTHING_CATEGORIES } from '../constants/wardrobeItems';
import WardrobeItem from '../components/WardrobeItem';

/**
 * WardrobeScreen - 내 옷장 화면
 */
const WardrobeScreen = ({ navigation }) => {
  const { wardrobe, removeItem } = useWardrobe();

  const [selectedTab, setSelectedTab] = useState(CLOTHING_CATEGORIES.TOPS);

  /**
   * 옷 삭제 확인
   */
  const handleDeleteItem = (item) => {
    Alert.alert('옷 삭제', '이 옷을 삭제하시겠습니까?', [
      {
        text: '취소',
        style: 'cancel',
      },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => removeItem(selectedTab, item.id),
      },
    ]);
  };

  /**
   * 현재 탭의 옷 목록
   */
  const currentItems = wardrobe[selectedTab] || [];

  /**
   * 탭 이름 가져오기
   */
  const getTabName = (tab) => {
    switch (tab) {
      case CLOTHING_CATEGORIES.TOPS:
        return '상의';
      case CLOTHING_CATEGORIES.OUTER:
        return '아우터';
      case CLOTHING_CATEGORIES.BOTTOM:
        return '하의';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      {/* 탭 메뉴 */}
      <View style={styles.tabContainer}>
        {[
          CLOTHING_CATEGORIES.TOPS,
          CLOTHING_CATEGORIES.OUTER,
          CLOTHING_CATEGORIES.BOTTOM,
        ].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab && styles.tabTextActive,
              ]}
            >
              {getTabName(tab)}
            </Text>
            <Text
              style={[
                styles.tabCount,
                selectedTab === tab && styles.tabCountActive,
              ]}
            >
              {wardrobe[tab]?.length || 0}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 옷 목록 */}
      <ScrollView style={styles.content}>
        {currentItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              아직 등록된 {getTabName(selectedTab)}이(가) 없어요
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => navigation.navigate('AddItem')}
            >
              <Text style={styles.emptyButtonText}>
                {getTabName(selectedTab)} 추가하기
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.listContainer}>
            {currentItems.map((item) => (
              <WardrobeItem
                key={item.id}
                item={item}
                onDelete={handleDeleteItem}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* 하단 추가 버튼 */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddItem')}
        >
          <Text style={styles.addButtonText}>+ 옷 추가하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  tabActive: {
    borderBottomWidth: 3,
    borderBottomColor: UI_COLORS.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: UI_COLORS.textLight,
  },
  tabTextActive: {
    color: UI_COLORS.primary,
  },
  tabCount: {
    fontSize: 14,
    fontWeight: '600',
    color: UI_COLORS.textLight,
    backgroundColor: UI_COLORS.border,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  tabCountActive: {
    color: '#FFFFFF',
    backgroundColor: UI_COLORS.primary,
  },
  content: {
    flex: 1,
  },
  listContainer: {
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 16,
    color: UI_COLORS.textLight,
    marginBottom: 20,
  },
  emptyButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: UI_COLORS.primary,
  },
  emptyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomBar: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: UI_COLORS.border,
  },
  addButton: {
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: UI_COLORS.primary,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default WardrobeScreen;
