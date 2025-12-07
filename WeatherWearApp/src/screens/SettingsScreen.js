import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function SettingsScreen({ navigation }) {
  const { user } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [weatherAlerts, setWeatherAlerts] = useState(true);

  /**
   * 알림 설정 토글
   */
  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
    Alert.alert('알림', `알림이 ${!notificationsEnabled ? '켜졌습니다' : '꺼졌습니다'}.`);
  };

  /**
   * 날씨 알림 토글
   */
  const toggleWeatherAlerts = () => {
    setWeatherAlerts(!weatherAlerts);
    Alert.alert('알림', `날씨 알림이 ${!weatherAlerts ? '켜졌습니다' : '꺼졌습니다'}.`);
  };

  /**
   * 앱 정보 표시
   */
  const showAppInfo = () => {
    Alert.alert(
      'WeatherWear v1.0.0',
      '날씨에 맞는 옷을 추천해주는 앱입니다.\n\n© 2025 WeatherWear Team'
    );
  };

  /**
   * 도움말 표시
   */
  const showHelp = () => {
    Alert.alert(
      '도움말',
      '1. 홈 화면에서 오늘의 날씨와 추천 코디를 확인하세요.\n' +
      '2. 옷장에 옷을 등록하면 더 정확한 추천을 받을 수 있습니다.\n' +
      '3. 프로필 설정에서 체감 민감도를 조절할 수 있습니다.'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>계정</Text>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => navigation.navigate('ProfileTab')}
        >
          <Text style={styles.settingLabel}>프로필 관리</Text>
          <Text style={styles.settingValue}>›</Text>
        </TouchableOpacity>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>이메일</Text>
          <Text style={styles.settingValue}>{user?.email || '없음'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>알림</Text>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>푸시 알림</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ false: '#ddd', true: '#4A90E2' }}
          />
        </View>

        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>날씨 알림</Text>
          <Switch
            value={weatherAlerts}
            onValueChange={toggleWeatherAlerts}
            trackColor={{ false: '#ddd', true: '#4A90E2' }}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>앱 정보</Text>

        <TouchableOpacity style={styles.settingRow} onPress={showAppInfo}>
          <Text style={styles.settingLabel}>버전 정보</Text>
          <Text style={styles.settingValue}>v1.0.0</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow} onPress={showHelp}>
          <Text style={styles.settingLabel}>도움말</Text>
          <Text style={styles.settingValue}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 WeatherWear Team</Text>
      </View>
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
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  settingValue: {
    fontSize: 16,
    color: '#666',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});
