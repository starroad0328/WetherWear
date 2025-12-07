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
import { useUser } from '../context/UserContext';
import { UI_COLORS, WARDROBE_COLORS, COLORS_BY_CATEGORY, getColorByCode } from '../constants/colors';
import {
  CLOTHING_CATEGORIES,
  TOPS_TYPES,
  OUTER_TYPES,
  BOTTOM_TYPES,
  getTypesByCategory,
} from '../constants/wardrobeItems';

/**
 * AddItemScreen - 옷 추가 화면
 */
const AddItemScreen = ({ navigation }) => {
  const { addItem } = useWardrobe();
  const { profile } = useUser();

  const [selectedCategory, setSelectedCategory] = useState(
    CLOTHING_CATEGORIES.TOPS
  );
  const [selectedType, setSelectedType] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  /**
   * 카테고리별 옷 타입 가져오기 (성별 필터링)
   */
  const getTypesForCategory = (category) => {
    const userGender = profile?.gender || null;
    const types = getTypesByCategory(category, userGender);

    // 배열을 객체로 변환 (기존 코드 호환성)
    const typesObj = {};
    types.forEach((type) => {
      typesObj[type.id] = type;
    });

    return typesObj;
  };

  /**
   * 옷 추가
   */
  const handleAddItem = () => {
    if (!selectedType || !selectedColor) {
      Alert.alert('알림', '옷 종류와 색상을 모두 선택해주세요.');
      return;
    }

    const colorInfo = getColorByCode(selectedColor);

    const newItem = {
      id: Date.now().toString(),
      type: selectedType.id,
      typeName: selectedType.name,
      color: selectedColor,
      colorName: colorInfo.name,
    };

    addItem(selectedCategory, newItem);

    Alert.alert('성공', '옷이 추가되었습니다!', [
      {
        text: '확인',
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  const categoryTypes = getTypesForCategory(selectedCategory);

  return (
    <ScrollView style={styles.container}>
      {/* 성별 정보 표시 */}
      {profile?.gender && (
        <View style={styles.genderInfoBox}>
          <Text style={styles.genderInfoText}>
            {profile.gender === 'male' ? '👨 남성용 옷만 표시' : '👩 여성용 옷만 표시'}
          </Text>
        </View>
      )}

      {/* 카테고리 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>카테고리</Text>
        <View style={styles.optionRow}>
          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === CLOTHING_CATEGORIES.TOPS &&
                styles.categoryButtonActive,
            ]}
            onPress={() => {
              setSelectedCategory(CLOTHING_CATEGORIES.TOPS);
              setSelectedType(null);
            }}
          >
            <Text
              style={[
                styles.categoryButtonText,
                selectedCategory === CLOTHING_CATEGORIES.TOPS &&
                  styles.categoryButtonTextActive,
              ]}
            >
              상의
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === CLOTHING_CATEGORIES.OUTER &&
                styles.categoryButtonActive,
            ]}
            onPress={() => {
              setSelectedCategory(CLOTHING_CATEGORIES.OUTER);
              setSelectedType(null);
            }}
          >
            <Text
              style={[
                styles.categoryButtonText,
                selectedCategory === CLOTHING_CATEGORIES.OUTER &&
                  styles.categoryButtonTextActive,
              ]}
            >
              아우터
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === CLOTHING_CATEGORIES.BOTTOM &&
                styles.categoryButtonActive,
            ]}
            onPress={() => {
              setSelectedCategory(CLOTHING_CATEGORIES.BOTTOM);
              setSelectedType(null);
            }}
          >
            <Text
              style={[
                styles.categoryButtonText,
                selectedCategory === CLOTHING_CATEGORIES.BOTTOM &&
                  styles.categoryButtonTextActive,
              ]}
            >
              하의
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 옷 종류 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>옷 종류</Text>
        {selectedType && (
          <View style={styles.descriptionBox}>
            <Text style={styles.descriptionText}>
              {selectedType.description}
            </Text>
          </View>
        )}
        <View style={styles.typeGrid}>
          {Object.values(categoryTypes).map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.typeButton,
                selectedType?.id === type.id && styles.typeButtonActive,
              ]}
              onPress={() => setSelectedType(type)}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  selectedType?.id === type.id && styles.typeButtonTextActive,
                ]}
              >
                {type.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 색상 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>색상</Text>

        {/* 베이직 컬러 */}
        <Text style={styles.colorCategoryTitle}>베이직 컬러</Text>
        <View style={styles.colorGrid}>
          {COLORS_BY_CATEGORY.basic.map((colorCode) => {
            const color = getColorByCode(colorCode);
            return (
              <TouchableOpacity
                key={color.code}
                style={[
                  styles.colorButton,
                  selectedColor === color.code && styles.colorButtonActive,
                ]}
                onPress={() => setSelectedColor(color.code)}
              >
                <View
                  style={[
                    styles.colorBox,
                    {
                      backgroundColor: color.hex,
                      borderWidth: color.code === 'white' ? 1 : 0,
                      borderColor: '#E0E0E0',
                    },
                  ]}
                />
                <Text style={styles.colorName}>{color.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 중간톤 */}
        <Text style={styles.colorCategoryTitle}>중간톤</Text>
        <View style={styles.colorGrid}>
          {[...COLORS_BY_CATEGORY.neutral, ...COLORS_BY_CATEGORY.dark].map((colorCode) => {
            const color = getColorByCode(colorCode);
            return (
              <TouchableOpacity
                key={color.code}
                style={[
                  styles.colorButton,
                  selectedColor === color.code && styles.colorButtonActive,
                ]}
                onPress={() => setSelectedColor(color.code)}
              >
                <View
                  style={[
                    styles.colorBox,
                    { backgroundColor: color.hex },
                  ]}
                />
                <Text style={styles.colorName}>{color.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 포인트 컬러 */}
        <Text style={styles.colorCategoryTitle}>포인트 컬러</Text>
        <View style={styles.colorGrid}>
          {COLORS_BY_CATEGORY.point.map((colorCode) => {
            const color = getColorByCode(colorCode);
            return (
              <TouchableOpacity
                key={color.code}
                style={[
                  styles.colorButton,
                  selectedColor === color.code && styles.colorButtonActive,
                ]}
                onPress={() => setSelectedColor(color.code)}
              >
                <View
                  style={[
                    styles.colorBox,
                    { backgroundColor: color.hex },
                  ]}
                />
                <Text style={styles.colorName}>{color.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* 추가 버튼 */}
      <TouchableOpacity
        style={[
          styles.addButton,
          (!selectedType || !selectedColor) && styles.addButtonDisabled,
        ]}
        onPress={handleAddItem}
        disabled={!selectedType || !selectedColor}
      >
        <Text style={styles.addButtonText}>옷 추가하기</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
  },
  genderInfoBox: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    margin: 20,
    marginBottom: 0,
    borderRadius: 8,
    alignItems: 'center',
  },
  genderInfoText: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '600',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: 16,
  },
  descriptionBox: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  descriptionText: {
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
  colorCategoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: UI_COLORS.textLight,
    marginTop: 16,
    marginBottom: 12,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: UI_COLORS.border,
    alignItems: 'center',
  },
  categoryButtonActive: {
    borderColor: UI_COLORS.primary,
    backgroundColor: UI_COLORS.primary,
  },
  categoryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: UI_COLORS.text,
  },
  categoryButtonTextActive: {
    color: '#FFFFFF',
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  typeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: UI_COLORS.border,
  },
  typeButtonActive: {
    borderColor: UI_COLORS.primary,
    backgroundColor: UI_COLORS.primary,
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: UI_COLORS.text,
  },
  typeButtonTextActive: {
    color: '#FFFFFF',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorButton: {
    width: '30%',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: UI_COLORS.border,
  },
  colorButtonActive: {
    borderColor: UI_COLORS.primary,
  },
  colorBox: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginBottom: 8,
  },
  colorName: {
    fontSize: 14,
    color: UI_COLORS.text,
  },
  addButton: {
    margin: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: UI_COLORS.primary,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: UI_COLORS.border,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default AddItemScreen;
