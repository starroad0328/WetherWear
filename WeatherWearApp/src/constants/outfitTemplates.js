/**
 * 온도대별 옷차림 템플릿
 * - 보정된 체감온도 기준
 * - 모든 연령대 공통 베이스
 */

export const OUTFIT_BY_TEMP = {
  freezing: {
    tempRange: [-Infinity, 0],
    outer: ['롱패딩', '두꺼운 패딩'],
    top: ['내복', '기모티', '니트'],
    bottom: ['기모바지', '두꺼운 청바지'],
    accessories: ['목도리', '장갑', '귀마개', '방한모자'],
    description: '완전 방한 차림이 필요해요',
    emoji: '❄️',
  },
  very_cold: {
    tempRange: [0, 4],
    outer: ['패딩', '숏패딩', '두꺼운 코트'],
    top: ['니트', '맨투맨', '기모티'],
    bottom: ['기모바지', '청바지', '두꺼운 슬랙스'],
    accessories: ['목도리', '장갑'],
    description: '패딩이 필요한 추운 날씨예요',
    emoji: '🧥',
  },
  cold: {
    tempRange: [5, 8],
    outer: ['두꺼운 코트', '패딩', '울코트'],
    top: ['니트', '맨투맨', '터틀넥'],
    bottom: ['청바지', '슬랙스', '면바지'],
    accessories: ['목도리'],
    description: '두꺼운 코트가 좋아요',
    emoji: '🧥',
  },
  chilly: {
    tempRange: [9, 11],
    outer: ['코트', '두꺼운 자켓', '야상'],
    top: ['니트', '맨투맨', '후드'],
    bottom: ['청바지', '슬랙스', '면바지'],
    accessories: [],
    description: '코트나 자켓을 챙기세요',
    emoji: '🧥',
  },
  cool: {
    tempRange: [12, 16],
    outer: ['자켓', '가디건', '가벼운 코트', '바람막이'],
    top: ['맨투맨', '니트', '후드', '긴팔티'],
    bottom: ['청바지', '면바지', '슬랙스'],
    accessories: [],
    description: '가벼운 겉옷이 필요해요',
    emoji: '👔',
  },
  mild: {
    tempRange: [17, 19],
    outer: ['얇은 가디건', '바람막이', '셔츠'],
    top: ['맨투맨', '얇은 니트', '긴팔티', '후드'],
    bottom: ['청바지', '면바지', '슬랙스'],
    accessories: [],
    description: '가볍게 걸칠 옷이면 충분해요',
    emoji: '👕',
  },
  warm: {
    tempRange: [20, 23],
    outer: ['얇은 가디건'],
    top: ['긴팔티', '얇은 맨투맨', '반팔 + 얇은 셔츠'],
    bottom: ['청바지', '면바지', '슬랙스'],
    accessories: [],
    description: '긴팔이나 얇은 겉옷 정도면 좋아요',
    emoji: '😊',
  },
  hot: {
    tempRange: [24, 27],
    outer: [],
    top: ['반팔', '얇은 긴팔', '린넨 셔츠'],
    bottom: ['청바지', '면바지', '반바지', '치마'],
    accessories: ['선글라스', '모자'],
    description: '가볍게 입기 좋은 날씨예요',
    emoji: '☀️',
  },
  very_hot: {
    tempRange: [28, Infinity],
    outer: [],
    top: ['민소매', '반팔', '얇은 셔츠'],
    bottom: ['반바지', '린넨 바지', '치마'],
    accessories: ['선글라스', '모자', '부채'],
    description: '최대한 시원하게 입으세요',
    emoji: '🥵',
  },
};

/**
 * 연령대별 스타일 템플릿
 */
export const OUTFIT_BY_AGE = {
  teen_20: {
    very_cold: {
      outer: ['숏패딩', '롱패딩', '오버사이즈 패딩'],
      top: ['후드', '맨투맨', '니트'],
      bottom: ['청바지', '조거팬츠', '트레이닝팬츠'],
      shoes: ['스니커즈', '부츠'],
      accessories: ['비니', '목도리', '장갑'],
      style: 'casual_street',
    },
    cool: {
      outer: ['바람막이', '후드집업', '플리스', '데님자켓'],
      top: ['후드', '맨투맨', '긴팔티'],
      bottom: ['청바지', '조거팬츠', '면바지'],
      shoes: ['스니커즈', '캔버스화'],
      accessories: ['볼캡', '비니'],
      style: 'casual_street',
    },
    hot: {
      outer: [],
      top: ['반팔', '민소매', '크롭티'],
      bottom: ['반바지', '청반바지', '미니스커트'],
      shoes: ['스니커즈', '샌들', '슬리퍼'],
      accessories: ['선글라스', '볼캡'],
      style: 'casual_cool',
    },
  },
  age_30_40: {
    very_cold: {
      outer: ['롱패딩', '울코트', '캐시미어 코트'],
      top: ['니트', '터틀넥', '셔츠'],
      bottom: ['청바지', '슬랙스', '울바지'],
      shoes: ['부츠', '로퍼', '운동화'],
      accessories: ['머플러', '장갑'],
      style: 'smart_casual',
    },
    cool: {
      outer: ['트렌치코트', '자켓', '가디건'],
      top: ['셔츠', '니트', '맨투맨'],
      bottom: ['청바지', '슬랙스', '치노팬츠'],
      shoes: ['로퍼', '부츠', '운동화'],
      accessories: [],
      style: 'smart_casual',
    },
    hot: {
      outer: [],
      top: ['반팔', '린넨 셔츠', '폴로티'],
      bottom: ['면바지', '치노팬츠', '반바지'],
      shoes: ['로퍼', '샌들', '운동화'],
      accessories: ['선글라스'],
      style: 'casual_neat',
    },
  },
  age_50_plus: {
    very_cold: {
      outer: ['롱패딩', '두꺼운 울코트'],
      top: ['내복', '터틀넥', '니트'],
      bottom: ['기모바지', '울바지', '두꺼운 슬랙스'],
      shoes: ['방한화', '부츠'],
      accessories: ['목도리', '장갑', '모자'],
      style: 'warm_comfortable',
    },
    cool: {
      outer: ['울코트', '두꺼운 자켓', '조끼'],
      top: ['니트', '터틀넥', '셔츠'],
      bottom: ['슬랙스', '면바지', '청바지'],
      shoes: ['편한 운동화', '로퍼'],
      accessories: ['스카프'],
      style: 'comfortable_neat',
    },
    hot: {
      outer: [],
      top: ['반팔', '얇은 긴팔', '린넨 셔츠'],
      bottom: ['면바지', '린넨 바지', '슬랙스'],
      shoes: ['편한 운동화', '샌들'],
      accessories: ['모자', '선글라스'],
      style: 'comfortable_cool',
    },
  },
};

/**
 * 추천 메시지 템플릿
 */
export const RECOMMENDATION_MESSAGES = {
  freezing: {
    main: '오늘은 롱패딩을 꺼내야 하는 날이에요!',
    detail: '방한 아이템을 모두 챙기세요.',
    tips: ['내복 착용 권장', '목/귀/손 보온 필수'],
  },
  very_cold: {
    main: '패딩이 필요한 추운 날씨예요',
    detail: '두꺼운 겉옷과 니트를 챙기세요.',
    tips: ['목도리 추천', '따뜻한 신발 착용'],
  },
  cold: {
    main: '두꺼운 코트가 좋아요',
    detail: '니트와 함께 입으면 따뜻합니다.',
    tips: ['목도리 추천', '바람 조심'],
  },
  chilly: {
    main: '코트나 자켓을 챙기세요',
    detail: '겉옷 없이는 쌀쌀할 수 있어요.',
    tips: ['일교차 주의'],
  },
  cool: {
    main: '가벼운 겉옷 하나 챙기면 좋아요',
    detail: '자켓이나 가디건을 준비하세요.',
    tips: ['일교차 대비', '실내에서 벗을 수 있는 옷'],
  },
  mild: {
    main: '가볍게 걸칠 옷이면 충분해요',
    detail: '긴팔이나 얇은 겉옷을 준비하세요.',
    tips: ['외출하기 좋은 날씨'],
  },
  warm: {
    main: '날씨가 참 좋네요!',
    detail: '긴팔 하나면 충분합니다.',
    tips: ['가벼운 차림', '걷기 좋은 날씨'],
  },
  hot: {
    main: '반팔 입기 좋은 날씨예요',
    detail: '시원한 옷차림을 준비하세요.',
    tips: ['자외선 차단', '수분 섭취'],
  },
  very_hot: {
    main: '더운 날씨! 최대한 시원하게 입으세요',
    detail: '통풍 잘 되는 얇은 옷을 선택하세요.',
    tips: ['양산/모자 필수', '땀 흡수 잘 되는 소재'],
  },
};

/**
 * 민감도 매핑
 */
export const SENSITIVITY_MAP = {
  very_cold: -2,
  cold: -1,
  normal: 0,
  hot: 1,
  very_hot: 2,
};

/**
 * 연령대 온도 오프셋
 */
export const AGE_TEMP_OFFSET = {
  teen_20: 0,
  age_30_40: 0,
  age_50_plus: -1, // 1도 더 춥게 느낌
};

/**
 * 연령대 그룹 정의
 */
export const AGE_GROUPS = {
  TEEN_20: ['10s', '20s'],
  AGE_30_40: ['30s', '40s'],
  AGE_50_PLUS: ['50s', '60s'],
};
