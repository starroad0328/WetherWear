/**
 * 옷장 아이템 카테고리 및 타입 정의
 * - 30종 이상 세분화
 * - 각 아이템별 설명 추가
 */

export const CLOTHING_CATEGORIES = {
  TOPS: 'tops',
  OUTER: 'outer',
  BOTTOM: 'bottom',
};

/**
 * 상의 카테고리
 */
export const TOPS_TYPES = {
  // 기본 상의
  SHORT_SLEEVE: {
    id: 'short_sleeve',
    name: '반팔티',
    description: '기본 반팔 티셔츠',
    season: ['봄', '여름'],
    gender: ['male', 'female'],
  },
  LONG_SLEEVE: {
    id: 'long_sleeve',
    name: '긴팔티',
    description: '기본 긴팔 티셔츠',
    season: ['봄', '가을', '겨울'],
    gender: ['male', 'female'],
  },
  SLEEVELESS: {
    id: 'sleeveless',
    name: '민소매',
    description: '소매 없는 티셔츠, 탱크톱',
    season: ['여름'],
    gender: ['male', 'female'],
  },

  // 캐주얼 상의
  SWEATSHIRT: {
    id: 'sweatshirt',
    name: '맨투맨',
    description: '후드 없는 기본 스웨터',
    season: ['봄', '가을', '겨울'],
    gender: ['male', 'female'],
  },
  HOODIE: {
    id: 'hoodie',
    name: '후드티',
    description: '후드가 달린 스웨터',
    season: ['봄', '가을', '겨울'],
    gender: ['male', 'female'],
  },

  // 니트/스웨터
  KNIT: {
    id: 'knit',
    name: '니트',
    description: '울이나 아크릴로 짠 따뜻한 상의',
    season: ['가을', '겨울'],
    gender: ['male', 'female'],
  },
  CARDIGAN: {
    id: 'cardigan',
    name: '가디건',
    description: '앞을 여닫을 수 있는 니트 겉옷',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },
  TURTLENECK: {
    id: 'turtleneck',
    name: '터틀넥',
    description: '목이 높은 니트',
    season: ['가을', '겨울'],
    gender: ['male', 'female'],
  },

  // 셔츠
  SHIRT: {
    id: 'shirt',
    name: '셔츠',
    description: '격식있는 셔츠',
    season: ['봄', '여름', '가을'],
    gender: ['male', 'female'],
  },
  BLOUSE: {
    id: 'blouse',
    name: '블라우스',
    description: '여성용 셔츠',
    season: ['봄', '여름', '가을'],
    gender: ['female'],
  },
  LINEN_SHIRT: {
    id: 'linen_shirt',
    name: '린넨 셔츠',
    description: '시원한 여름 셔츠',
    season: ['여름'],
    gender: ['male', 'female'],
  },
};

/**
 * 아우터 카테고리
 */
export const OUTER_TYPES = {
  // 가벼운 아우터
  WINDBREAKER: {
    id: 'windbreaker',
    name: '바람막이',
    description: '바람을 막아주는 얇은 겉옷',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },
  HOOD_ZIPUP: {
    id: 'hood_zipup',
    name: '후드집업',
    description: '지퍼가 달린 후드',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },
  FLEECE: {
    id: 'fleece',
    name: '플리스',
    description: '따뜻한 기모 소재 겉옷',
    season: ['가을', '겨울'],
    gender: ['male', 'female'],
  },
  DENIM_JACKET: {
    id: 'denim_jacket',
    name: '데님자켓',
    description: '청 소재 자켓',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },

  // 중간 아우터
  JACKET: {
    id: 'jacket',
    name: '자켓',
    description: '기본 재킷',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },
  BLAZER: {
    id: 'blazer',
    name: '블레이저',
    description: '격식있는 재킷',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },
  MA1: {
    id: 'ma1',
    name: '야상/MA-1',
    description: '밀리터리 스타일 재킷',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },

  // 두꺼운 아우터
  COAT: {
    id: 'coat',
    name: '코트',
    description: '긴 겉옷',
    season: ['가을', '겨울'],
    gender: ['male', 'female'],
  },
  WOOL_COAT: {
    id: 'wool_coat',
    name: '울코트',
    description: '울 소재 코트',
    season: ['겨울'],
    gender: ['male', 'female'],
  },
  TRENCH_COAT: {
    id: 'trench_coat',
    name: '트렌치코트',
    description: '벨트가 있는 긴 코트',
    season: ['봄', '가을'],
    gender: ['male', 'female'],
  },
  LONG_COAT: {
    id: 'long_coat',
    name: '롱코트',
    description: '무릎 아래까지 오는 긴 코트',
    season: ['겨울'],
    gender: ['male', 'female'],
  },

  // 패딩
  LIGHT_PADDING: {
    id: 'light_padding',
    name: '경량패딩',
    description: '얇은 패딩',
    season: ['가을'],
    gender: ['male', 'female'],
  },
  SHORT_PADDING: {
    id: 'short_padding',
    name: '숏패딩',
    description: '허리까지 오는 패딩',
    season: ['겨울'],
    gender: ['male', 'female'],
  },
  LONG_PADDING: {
    id: 'long_padding',
    name: '롱패딩',
    description: '무릎까지 오는 긴 패딩',
    season: ['겨울'],
    gender: ['male', 'female'],
  },
};

/**
 * 하의 카테고리
 */
export const BOTTOM_TYPES = {
  // 바지
  JEANS: {
    id: 'jeans',
    name: '청바지',
    description: '데님 소재 바지',
    season: ['봄', '가을', '겨울'],
    gender: ['male', 'female'],
  },
  COTTON_PANTS: {
    id: 'cotton_pants',
    name: '면바지',
    description: '면 소재 바지',
    season: ['봄', '여름', '가을'],
    gender: ['male', 'female'],
  },
  SLACKS: {
    id: 'slacks',
    name: '슬랙스',
    description: '정장 바지',
    season: ['봄', '여름', '가을', '겨울'],
    gender: ['male', 'female'],
  },
  CHINO_PANTS: {
    id: 'chino_pants',
    name: '치노팬츠',
    description: '면 트윌 소재 바지',
    season: ['봄', '여름', '가을'],
    gender: ['male', 'female'],
  },
  JOGGER_PANTS: {
    id: 'jogger_pants',
    name: '조거팬츠',
    description: '편한 운동 바지',
    season: ['봄', '가을', '겨울'],
    gender: ['male', 'female'],
  },
  TRAINING_PANTS: {
    id: 'training_pants',
    name: '트레이닝팬츠',
    description: '운동복 바지',
    season: ['봄', '가을', '겨울'],
    gender: ['male', 'female'],
  },
  FLEECE_PANTS: {
    id: 'fleece_pants',
    name: '기모바지',
    description: '안쪽에 기모가 있는 따뜻한 바지',
    season: ['겨울'],
    gender: ['male', 'female'],
  },
  SHORTS: {
    id: 'shorts',
    name: '반바지',
    description: '짧은 바지',
    season: ['여름'],
    gender: ['male', 'female'],
  },

  // 치마/원피스 (여성용)
  SKIRT: {
    id: 'skirt',
    name: '스커트',
    description: '일반 치마',
    season: ['봄', '여름', '가을'],
    gender: ['female'],
  },
  MINI_SKIRT: {
    id: 'mini_skirt',
    name: '미니스커트',
    description: '짧은 치마',
    season: ['봄', '여름'],
    gender: ['female'],
  },
  LONG_SKIRT: {
    id: 'long_skirt',
    name: '롱스커트',
    description: '긴 치마',
    season: ['봄', '여름', '가을'],
    gender: ['female'],
  },
  DRESS: {
    id: 'dress',
    name: '원피스',
    description: '상하의가 붙어있는 옷',
    season: ['봄', '여름'],
    gender: ['female'],
  },
};

/**
 * 전체 의류 타입 (통합)
 */
export const ALL_CLOTHING_TYPES = {
  ...TOPS_TYPES,
  ...OUTER_TYPES,
  ...BOTTOM_TYPES,
};

/**
 * 카테고리별 타입 배열 (UI 표시용)
 * @param {string} category - 카테고리
 * @param {string} gender - 성별 필터 (선택)
 * @returns {Array} 타입 배열
 */
export const getTypesByCategory = (category, gender = null) => {
  let types = [];

  switch (category) {
    case CLOTHING_CATEGORIES.TOPS:
      types = Object.values(TOPS_TYPES);
      break;
    case CLOTHING_CATEGORIES.OUTER:
      types = Object.values(OUTER_TYPES);
      break;
    case CLOTHING_CATEGORIES.BOTTOM:
      types = Object.values(BOTTOM_TYPES);
      break;
    default:
      return [];
  }

  // 성별 필터링
  if (gender) {
    types = types.filter((type) => type.gender && type.gender.includes(gender));
  }

  return types;
};

/**
 * 타입 ID로 타입 객체 가져오기
 */
export const getTypeById = (typeId) => {
  return ALL_CLOTHING_TYPES[
    Object.keys(ALL_CLOTHING_TYPES).find(
      (key) => ALL_CLOTHING_TYPES[key].id === typeId
    )
  ];
};
