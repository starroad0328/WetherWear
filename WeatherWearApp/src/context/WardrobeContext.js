import React, { createContext, useState, useContext } from 'react';

/**
 * 옷장 데이터 관리를 위한 Context
 */

const WardrobeContext = createContext();

export const WardrobeProvider = ({ children }) => {
  const [wardrobe, setWardrobe] = useState({
    tops: [],
    outer: [],
    bottom: [],
  });

  /**
   * 옷 추가
   */
  const addItem = (category, item) => {
    setWardrobe((prev) => ({
      ...prev,
      [category]: [...prev[category], item],
    }));
  };

  /**
   * 옷 삭제
   */
  const removeItem = (category, itemId) => {
    setWardrobe((prev) => ({
      ...prev,
      [category]: prev[category].filter((item) => item.id !== itemId),
    }));
  };

  /**
   * 옷 수정
   */
  const updateItem = (category, itemId, updatedItem) => {
    setWardrobe((prev) => ({
      ...prev,
      [category]: prev[category].map((item) =>
        item.id === itemId ? { ...item, ...updatedItem } : item
      ),
    }));
  };

  /**
   * 전체 옷장 초기화
   */
  const clearWardrobe = () => {
    setWardrobe({
      tops: [],
      outer: [],
      bottom: [],
    });
  };

  return (
    <WardrobeContext.Provider
      value={{
        wardrobe,
        addItem,
        removeItem,
        updateItem,
        clearWardrobe,
      }}
    >
      {children}
    </WardrobeContext.Provider>
  );
};

/**
 * Wardrobe Context 사용 Hook
 */
export const useWardrobe = () => {
  const context = useContext(WardrobeContext);
  if (!context) {
    throw new Error('useWardrobe must be used within WardrobeProvider');
  }
  return context;
};
