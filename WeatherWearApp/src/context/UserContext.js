import React, { createContext, useState, useContext } from 'react';

/**
 * 사용자 프로필 관리를 위한 Context
 */

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState({
    gender: null,
    age: null,
    sensitivity: 'normal',
    isProfileComplete: false,
  });

  /**
   * 사용자 프로필 설정
   * @param {Object} profileData - 업데이트할 프로필 데이터
   * @returns {boolean} 성공 여부
   */
  const updateProfile = (profileData) => {
    try {
      setUserProfile((prev) => ({
        ...prev,
        ...profileData,
        isProfileComplete: true,
      }));
      return true;
    } catch (error) {
      console.error('프로필 업데이트 실패:', error);
      return false;
    }
  };

  /**
   * 프로필 초기화
   */
  const resetProfile = () => {
    setUserProfile({
      gender: null,
      age: null,
      sensitivity: 'normal',
      isProfileComplete: false,
    });
  };

  return (
    <UserContext.Provider
      value={{
        userProfile,
        profile: userProfile, // 별칭 추가 (하위 호환성)
        updateProfile,
        resetProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

/**
 * User Context 사용 Hook
 */
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
