import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import { getCurrentLocation, getLocationName } from '../utils/locationService';

export default function LocationScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [locationName, setLocationName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState(null);

  useEffect(() => {
    checkPermission();
    loadLocation();
  }, []);

  /**
   * 위치 권한 확인
   */
  const checkPermission = async () => {
    const { status } = await Location.getForegroundPermissionsAsync();
    setPermissionStatus(status);
  };

  /**
   * 현재 위치 불러오기
   */
  const loadLocation = async () => {
    setIsLoading(true);
    try {
      const coords = await getCurrentLocation();
      if (coords) {
        setLocation(coords);
        const name = await getLocationName(coords.latitude, coords.longitude);
        setLocationName(name);
      }
    } catch (error) {
      console.error('Failed to load location:', error);
      Alert.alert('오류', '위치를 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 위치 권한 요청
   */
  const requestPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setPermissionStatus(status);

    if (status === 'granted') {
      Alert.alert('성공', '위치 권한이 허용되었습니다.');
      loadLocation();
    } else {
      Alert.alert('알림', '위치 권한이 거부되었습니다. 설정에서 권한을 허용해주세요.');
    }
  };

  /**
   * 위치 새로고침
   */
  const refreshLocation = () => {
    loadLocation();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>📍</Text>
        <Text style={styles.headerTitle}>위치 정보</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>현재 위치</Text>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4A90E2" />
            <Text style={styles.loadingText}>위치를 불러오는 중...</Text>
          </View>
        ) : location ? (
          <View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>지역</Text>
              <Text style={styles.infoValue}>{locationName || '알 수 없음'}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>위도</Text>
              <Text style={styles.infoValue}>{location.latitude.toFixed(4)}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>경도</Text>
              <Text style={styles.infoValue}>{location.longitude.toFixed(4)}</Text>
            </View>

            <TouchableOpacity style={styles.refreshButton} onPress={refreshLocation}>
              <Text style={styles.refreshButtonText}>🔄 위치 새로고침</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>위치 정보가 없습니다.</Text>
            <TouchableOpacity style={styles.button} onPress={loadLocation}>
              <Text style={styles.buttonText}>위치 불러오기</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>위치 권한</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>권한 상태</Text>
          <Text style={styles.infoValue}>
            {permissionStatus === 'granted'
              ? '✅ 허용됨'
              : permissionStatus === 'denied'
              ? '❌ 거부됨'
              : '⚠️ 미설정'}
          </Text>
        </View>

        {permissionStatus !== 'granted' && (
          <TouchableOpacity style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>위치 권한 요청</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>안내</Text>
        <Text style={styles.infoText}>
          • 위치 권한을 허용하면 현재 위치의 날씨 정보를 확인할 수 있습니다.
        </Text>
        <Text style={styles.infoText}>
          • 위치 정보는 날씨 API 호출에만 사용되며, 외부에 공유되지 않습니다.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#4A90E2',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  refreshButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  refreshButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
});
