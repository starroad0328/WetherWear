import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 앱 시작 시 저장된 사용자 정보 불러오기
  useEffect(() => {
    loadUser();
  }, []);

  /**
   * AsyncStorage에서 사용자 정보 불러오기
   */
  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Failed to load user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 회원가입
   * @param {Object} userData - 사용자 정보 (email, password, name)
   */
  const signup = async (userData) => {
    try {
      // TODO: 실제 백엔드 API 호출로 대체해야 함
      // 현재는 로컬 저장소에만 저장
      const newUser = {
        id: Date.now().toString(),
        email: userData.email,
        name: userData.name,
        createdAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
      return { success: true, user: newUser };
    } catch (error) {
      console.error('Signup failed:', error);
      return { success: false, error: error.message };
    }
  };

  /**
   * 로그인
   * @param {string} email - 이메일
   * @param {string} password - 비밀번호
   */
  const login = async (email, password) => {
    try {
      // TODO: 실제 백엔드 API 호출로 대체해야 함
      // 현재는 간단한 로컬 검증
      const userData = await AsyncStorage.getItem('user');

      if (!userData) {
        return { success: false, error: '등록된 사용자가 없습니다.' };
      }

      const existingUser = JSON.parse(userData);

      if (existingUser.email === email) {
        setUser(existingUser);
        return { success: true, user: existingUser };
      } else {
        return { success: false, error: '이메일 또는 비밀번호가 일치하지 않습니다.' };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: error.message };
    }
  };

  /**
   * 로그아웃
   */
  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setUser(null);
      return { success: true };
    } catch (error) {
      console.error('Logout failed:', error);
      return { success: false, error: error.message };
    }
  };

  /**
   * 사용자 정보 업데이트
   * @param {Object} updatedData - 업데이트할 사용자 정보
   */
  const updateUser = async (updatedData) => {
    try {
      const updatedUser = { ...user, ...updatedData };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (error) {
      console.error('Update user failed:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    isLoading,
    signup,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
