import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useUser } from '../context/UserContext';

export default function EditProfileScreen({ navigation }) {
  const { profile, updateProfile } = useUser();

  // 현재 프로필 값 또는 기본값
  const [gender, setGender] = useState(profile?.gender || null);
  const [age, setAge] = useState(profile?.age || null);
  const [sensitivity, setSensitivity] = useState(profile?.sensitivity || null);

  /**
   * 프로필 저장
   */
  const handleSave = () => {
    // 입력 검증
    if (!gender || !age || !sensitivity) {
      Alert.alert('알림', '모든 항목을 선택해주세요.');
      return;
    }

    // 프로필 업데이트
    const result = updateProfile({
      gender,
      age,
      sensitivity,
    });

    if (result) {
      Alert.alert('성공', '프로필이 저장되었습니다!', [
        { text: '확인', onPress: () => navigation.goBack() },
      ]);
    } else {
      Alert.alert('오류', '프로필 저장에 실패했습니다.');
    }
  };

  /**
   * 선택 버튼 컴포넌트
   */
  const SelectButton = ({ selected, onPress, children }) => (
    <TouchableOpacity
      style={[styles.selectButton, selected && styles.selectButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.selectButtonText, selected && styles.selectButtonTextActive]}>
        {children}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* 성별 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>성별</Text>
        <View style={styles.optionsRow}>
          <SelectButton selected={gender === 'male'} onPress={() => setGender('male')}>
            남성
          </SelectButton>
          <SelectButton selected={gender === 'female'} onPress={() => setGender('female')}>
            여성
          </SelectButton>
        </View>
      </View>

      {/* 연령대 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>연령대</Text>
        <View style={styles.optionsGrid}>
          <SelectButton selected={age === '10s'} onPress={() => setAge('10s')}>
            10대
          </SelectButton>
          <SelectButton selected={age === '20s'} onPress={() => setAge('20s')}>
            20대
          </SelectButton>
          <SelectButton selected={age === '30s'} onPress={() => setAge('30s')}>
            30대
          </SelectButton>
          <SelectButton selected={age === '40s'} onPress={() => setAge('40s')}>
            40대
          </SelectButton>
          <SelectButton selected={age === '50s'} onPress={() => setAge('50s')}>
            50대
          </SelectButton>
          <SelectButton selected={age === '60s'} onPress={() => setAge('60s')}>
            60대 이상
          </SelectButton>
        </View>
      </View>

      {/* 체감 민감도 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>체감 민감도</Text>
        <Text style={styles.sectionDescription}>
          날씨에 대한 체감을 선택하세요 (5단계)
        </Text>

        <SelectButton selected={sensitivity === 'very_cold'} onPress={() => setSensitivity('very_cold')}>
          🥶 추위를 많이 탐
        </SelectButton>

        <SelectButton selected={sensitivity === 'cold'} onPress={() => setSensitivity('cold')}>
          ❄️ 살짝 추위 탐
        </SelectButton>

        <SelectButton selected={sensitivity === 'normal'} onPress={() => setSensitivity('normal')}>
          😊 보통
        </SelectButton>

        <SelectButton selected={sensitivity === 'hot'} onPress={() => setSensitivity('hot')}>
          🔥 더위를 살짝 탐
        </SelectButton>

        <SelectButton selected={sensitivity === 'very_hot'} onPress={() => setSensitivity('very_hot')}>
          🥵 더위를 많이 탐
        </SelectButton>
      </View>

      {/* 저장 버튼 */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>저장</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  selectButton: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    marginBottom: 10,
  },
  selectButtonActive: {
    backgroundColor: '#E3F2FD',
    borderColor: '#4A90E2',
  },
  selectButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  selectButtonTextActive: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    height: 30,
  },
});
