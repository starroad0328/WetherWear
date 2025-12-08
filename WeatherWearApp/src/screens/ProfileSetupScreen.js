import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  MapPin,
  Bell,
  Moon,
  Globe,
  ChevronRight,
  LogOut,
  Settings,
  Heart,
  Thermometer,
} from 'lucide-react-native';
import { useUser } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';

/**
 * ProfileSetupScreen - 프로필 화면
 * 피그마 디자인 기반
 */
const ProfileSetupScreen = ({ navigation }) => {
  const { profile } = useUser();
  const { user, logout } = useAuth();

  const userStats = [
    { label: '저장한 위치', value: '3개', icon: MapPin },
    { label: '선호 온도', value: '20-25°', icon: Thermometer },
    { label: '좋아요', value: '12개', icon: Heart },
  ];

  const settingsItems = [
    { label: '알림 설정', icon: Bell, badge: 'ON' },
    { label: '다크 모드', icon: Moon, badge: 'OFF' },
    { label: '언어 설정', icon: Globe, value: '한국어' },
    { label: '환경 설정', icon: Settings },
  ];

  const outfitPreferences = [
    { temp: '28°C 이상', style: '여름 캐주얼', items: ['👕', '🩳', '🕶️'] },
    { temp: '20-27°C', style: '봄/가을 데일리', items: ['👕', '👖', '🧥'] },
    { temp: '12-19°C', style: '선선한 날씨', items: ['👔', '👖', '🧥'] },
    { temp: '11°C 이하', style: '겨울 방한', items: ['🧥', '🧣', '🧤'] },
  ];

  const handleLogout = () => {
    Alert.alert(
      '로그아웃',
      '정말 로그아웃하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '로그아웃',
          style: 'destructive',
          onPress: async () => {
            const result = await logout();
            if (result.success) {
              Alert.alert('알림', '로그아웃되었습니다.');
            }
          },
        },
      ]
    );
  };

  const handleSettingPress = (label) => {
    if (label === '환경 설정') {
      navigation.navigate('Settings');
    } else if (label === '알림 설정') {
      Alert.alert('알림 설정', '알림 설정 기능은 준비 중입니다.');
    } else if (label === '다크 모드') {
      Alert.alert('다크 모드', '다크 모드 기능은 준비 중입니다.');
    } else if (label === '언어 설정') {
      Alert.alert('언어 설정', '현재 한국어만 지원합니다.');
    }
  };

  return (
    <LinearGradient
      colors={['#F3E8FF', '#EFF6FF', '#FCE7F3']}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 헤더 */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>프로필</Text>
        </View>

        {/* 프로필 정보 카드 */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            {/* 아바타 */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0)?.toUpperCase() || '?'}
                </Text>
              </View>
            </View>

            {/* 이름, 이메일, 위치 */}
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{user?.name || '김날씨'}</Text>
              <Text style={styles.userEmail}>
                {user?.email || 'weatherlover@example.com'}
              </Text>
              <View style={styles.locationRow}>
                <MapPin color="#6B7280" size={12} />
                <Text style={styles.locationText}>서울특별시</Text>
              </View>
            </View>
          </View>

          {/* 통계 */}
          <View style={styles.statsRow}>
            {userStats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <stat.icon color="#9333EA" size={16} />
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 옷 스타일 선호도 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>내 옷차림 스타일</Text>
          <View style={styles.preferencesCard}>
            {outfitPreferences.map((pref, index) => (
              <View key={index} style={styles.preferenceItem}>
                <View style={styles.preferenceLeft}>
                  <Text style={styles.preferenceTemp}>{pref.temp}</Text>
                  <Text style={styles.preferenceStyle}>{pref.style}</Text>
                </View>
                <View style={styles.preferenceIcons}>
                  {pref.items.map((item, i) => (
                    <Text key={i} style={styles.preferenceIcon}>{item}</Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* 설정 메뉴 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>설정</Text>
          <View style={styles.settingsCard}>
            {settingsItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.settingItem}
                onPress={() => handleSettingPress(item.label)}
              >
                <View style={styles.settingLeft}>
                  <View style={styles.settingIconContainer}>
                    <item.icon color="#9333EA" size={20} />
                  </View>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                </View>
                <View style={styles.settingRight}>
                  {item.badge && (
                    <View style={[
                      styles.badge,
                      item.badge === 'ON' ? styles.badgeOn : styles.badgeOff
                    ]}>
                      <Text style={[
                        styles.badgeText,
                        item.badge === 'ON' ? styles.badgeTextOn : styles.badgeTextOff
                      ]}>
                        {item.badge}
                      </Text>
                    </View>
                  )}
                  {item.value && (
                    <Text style={styles.settingValue}>{item.value}</Text>
                  )}
                  <ChevronRight color="#9CA3AF" size={20} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 로그아웃 버튼 */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut color="#DC2626" size={20} />
            <Text style={styles.logoutText}>로그아웃</Text>
          </TouchableOpacity>
        </View>

        {/* 하단 네비게이션 영역 */}
        <View style={styles.bottomNavPlaceholder}>
          <View style={styles.navItem}>
            <View style={[styles.navIcon, styles.navIconInactive]} />
            <Text style={styles.navLabelInactive}>날씨</Text>
          </View>
          <View style={styles.navItem}>
            <View style={[styles.navIcon, styles.navIconActive]} />
            <Text style={styles.navLabelActive}>프로필</Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },

  // 헤더
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },

  // 프로필 카드
  profileCard: {
    marginHorizontal: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 24,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  avatar: {
    flex: 1,
    backgroundColor: '#9333EA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#4B5563',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 2,
  },

  // 섹션
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },

  // 옷 스타일 선호도
  preferencesCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    gap: 12,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(147, 51, 234, 0.05)',
  },
  preferenceLeft: {
    flex: 1,
  },
  preferenceTemp: {
    fontSize: 12,
    color: '#9333EA',
    marginBottom: 2,
  },
  preferenceStyle: {
    fontSize: 14,
    color: '#1F2937',
  },
  preferenceIcons: {
    flexDirection: 'row',
    gap: 4,
  },
  preferenceIcon: {
    fontSize: 20,
  },

  // 설정 메뉴
  settingsCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(147, 51, 234, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    color: '#1F2937',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeOn: {
    backgroundColor: '#DCFCE7',
  },
  badgeOff: {
    backgroundColor: '#F3F4F6',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  badgeTextOn: {
    color: '#15803D',
  },
  badgeTextOff: {
    color: '#4B5563',
  },
  settingValue: {
    fontSize: 14,
    color: '#6B7280',
  },

  // 로그아웃
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  logoutText: {
    fontSize: 16,
    color: '#DC2626',
    fontWeight: '500',
  },

  // 하단 네비 (실제로는 Tab Navigator가 표시됨)
  bottomNavPlaceholder: {
    display: 'none', // Tab Navigator 사용시 숨김
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 80,
    paddingVertical: 16,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 24,
    height: 24,
    borderRadius: 4,
    marginBottom: 4,
  },
  navIconInactive: {
    backgroundColor: '#9CA3AF',
  },
  navIconActive: {
    backgroundColor: '#9333EA',
  },
  navLabelInactive: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  navLabelActive: {
    fontSize: 12,
    color: '#9333EA',
  },

  bottomSpacer: {
    height: 20,
  },
});

export default ProfileSetupScreen;
