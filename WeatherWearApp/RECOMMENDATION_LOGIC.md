# WeatherWear 추천 로직 설계

## 개요

**연령대 + 체감 민감도** 기반 옷 추천 시스템
- MVP: 규칙 기반(rule-based)
- 향후: 사용 로그 수집 후 ML로 업그레이드 가능

---

## 1. 전체 구조 (입력 → 출력)

### 입력 데이터

#### 날씨 정보
- 기온 (°C)
- 체감온도 (°C)
- 풍속 (m/s)
- 강수 여부
- 습도 (%)
- 시간대 (아침/낮/밤)

#### 유저 프로필
- **연령대**: 10대 / 20대 / 30대 / 40대 / 50대 / 60대 이상
- **성별**: 남성 / 여성 (선택)
- **체감 민감도**: 추위 많이 탐 / 살짝 추움 / 보통 / 더위 탐 / 더위 많이 탐
- **활동 타입** (선택 옵션): 실내 위주 / 실외 활동 많음

### 내부 로직 흐름

1. **기준 체감온도 결정** → `기준_체감온도`
2. **민감도에 따른 온도 보정** → `보정_체감온도`
3. **보정된 온도 → "기본 옷 레벨" 선택**
4. **연령대/활동타입에 따라 아이템 미세 조정**

### 출력
- 상의/하의/아우터/악세사리(목도리, 장갑 등) 추천
- "조금 덥게 입고 싶으면 +1단계", "조금 시원하게는 -1단계" 옵션 텍스트

---

## 2. 체감 민감도 설계

### 민감도 레벨 정의 (5단계)

```javascript
const SENSITIVITY_LEVELS = {
  VERY_COLD: -2,    // 추위 많이 탐
  COLD: -1,         // 살짝 추위 탐
  NORMAL: 0,        // 보통
  HOT: 1,           // 더위 살짝 탐
  VERY_HOT: 2,      // 더위 많이 탐
};
```

### UI 표현
- 슬라이더 또는 라디오 버튼
- 이모지로 직관적 표시: 🥶 ❄️ 😊 🔥 🥵

### 온도 보정 로직

```javascript
보정_체감온도 = 기준_체감온도 + (민감도_레벨 * 2°C)
```

**예시:**
- 오늘 체감온도: 10°C
- 민감도: 추위 많이 탐(-2)
- 보정_체감온도 = 10 + (-2 × 2) = **6°C**
- → 이 유저에게는 "6도에 맞는 옷차림" 추천

---

## 3. 기본 온도-옷차림 테이블 (모든 유저 공통)

보정_체감온도 기준:

```javascript
const OUTFIT_BY_TEMP = {
  freezing: {        // 0°C 이하
    temp: -Infinity,
    maxTemp: 0,
    outer: ['롱패딩', '두꺼운 패딩'],
    top: ['내복', '기모티', '니트'],
    bottom: ['기모바지', '두꺼운 청바지'],
    accessories: ['목도리', '장갑', '귀마개', '방한모자'],
    description: '완전 방한 차림이 필요해요',
  },
  very_cold: {       // 0–4°C
    temp: 0,
    maxTemp: 4,
    outer: ['패딩', '숏패딩', '두꺼운 코트'],
    top: ['니트', '맨투맨', '기모티'],
    bottom: ['기모바지', '청바지', '두꺼운 슬랙스'],
    accessories: ['목도리', '장갑'],
    description: '패딩이 필요한 추운 날씨예요',
  },
  cold: {            // 5–8°C
    temp: 5,
    maxTemp: 8,
    outer: ['두꺼운 코트', '패딩', '울코트'],
    top: ['니트', '맨투맨', '터틀넥'],
    bottom: ['청바지', '슬랙스', '면바지'],
    accessories: ['목도리'],
    description: '두꺼운 코트가 좋아요',
  },
  chilly: {          // 9–11°C
    temp: 9,
    maxTemp: 11,
    outer: ['코트', '두꺼운 자켓', '야상'],
    top: ['니트', '맨투맨', '후드'],
    bottom: ['청바지', '슬랙스', '면바지'],
    accessories: [],
    description: '코트나 자켓을 챙기세요',
  },
  cool: {            // 12–16°C
    temp: 12,
    maxTemp: 16,
    outer: ['자켓', '가디건', '가벼운 코트', '바람막이'],
    top: ['맨투맨', '니트', '후드', '긴팔티'],
    bottom: ['청바지', '면바지', '슬랙스'],
    accessories: [],
    description: '가벼운 겉옷이 필요해요',
  },
  mild: {            // 17–19°C
    temp: 17,
    maxTemp: 19,
    outer: ['얇은 가디건', '바람막이', '셔츠'],
    top: ['맨투맨', '얇은 니트', '긴팔티', '후드'],
    bottom: ['청바지', '면바지', '슬랙스'],
    accessories: [],
    description: '가볍게 걸칠 옷이면 충분해요',
  },
  warm: {            // 20–23°C
    temp: 20,
    maxTemp: 23,
    outer: ['얇은 가디건'],
    top: ['긴팔티', '얇은 맨투맨', '반팔 + 얇은 셔츠'],
    bottom: ['청바지', '면바지', '슬랙스'],
    accessories: [],
    description: '긴팔이나 얇은 겉옷 정도면 좋아요',
  },
  hot: {             // 24–27°C
    temp: 24,
    maxTemp: 27,
    outer: [],
    top: ['반팔', '얇은 긴팔', '린넨 셔츠'],
    bottom: ['청바지', '면바지', '반바지', '치마'],
    accessories: ['선글라스', '모자'],
    description: '가볍게 입기 좋은 날씨예요',
  },
  very_hot: {        // 28°C 이상
    temp: 28,
    maxTemp: Infinity,
    outer: [],
    top: ['민소매', '반팔', '얇은 셔츠'],
    bottom: ['반바지', '린넨 바지', '치마'],
    accessories: ['선글라스', '모자', '부채'],
    description: '최대한 시원하게 입으세요',
  },
};
```

---

## 4. 연령대별 로직 (스타일 + 보수성)

### 연령대 그룹 정의

```javascript
const AGE_GROUPS = {
  TEEN_20: ['10s', '20s'],         // 10대, 20대
  AGE_30_40: ['30s', '40s'],       // 30대, 40대
  AGE_50_PLUS: ['50s', '60s'],     // 50대, 60대 이상
};
```

### 연령대별 특성

#### 10대–20대
- **노출/트렌드 허용 ↑**
- 같은 온도에서도:
  - 크롭티, 반바지, 미니스커트 더 많이 등장
  - 아우터: 바람막이, 후드집업, 플리스
- 액세서리: 볼캡, 비니, 백팩, 스니커즈

#### 30–40대
- **실용 + 깔끔**
- 17–19°C: 자켓 + 셔츠 or 니트, 청바지/슬랙스
- 12–16°C: 트렌치코트, 울 코트, 스웨터
- 무난한 색상 위주 (블랙/네이비/베이지)

#### 50대 이상
- **한 단계 더 따뜻하게**
- 온도 보정: -1°C (더 춥게 느낀다고 가정)
- 신체 보호 강조:
  - 바람 많은 날 → 목 보호, 스카프
  - 미끄러운 날 → 운동화/부츠 권장

### 연령대 온도 보정

```javascript
const AGE_TEMP_OFFSET = {
  teen_20: 0,
  age_30_40: 0,
  age_50_plus: -1,  // 1도 더 춥게 느낌
};

최종_체감온도 = 보정_체감온도 + AGE_TEMP_OFFSET[연령대];
```

---

## 5. 활동 타입 보정 (선택 기능)

### 활동 타입 정의

```javascript
const ACTIVITY_TYPES = {
  INDOOR: 'indoor',   // 실내 위주 (사무실, 학교)
  OUTDOOR: 'outdoor', // 실외 활동 많음 (산책, 야외)
};
```

### 보정 로직

```javascript
if (activityType === 'indoor') {
  최종_체감온도 += 1;  // 한 단계 가볍게
}

if (activityType === 'outdoor') {
  최종_체감온도 -= 1;  // 한 단계 더 무겁게
}
```

**이유:**
- 실내: 난방/냉방 환경, 오래 걷지 않음
- 실외: 바람, 이동 많음, 체온 손실 ↑

---

## 6. 실제 추천 로직 (JavaScript)

```javascript
/**
 * 옷 추천 엔진
 * @param {Object} weather - 날씨 정보 { temp, feels_like, wind, humidity }
 * @param {Object} userProfile - 유저 프로필 { age, gender, sensitivity, activityType }
 * @param {Object} wardrobe - 유저 옷장 데이터
 * @returns {Object} 추천 결과
 */
function getOutfitRecommendation({ weather, userProfile, wardrobe }) {
  const { feels_like } = weather;
  const { age, sensitivity, activityType } = userProfile;

  // 1. 연령대 그룹 결정
  const ageGroup = getAgeGroup(age);

  // 2. 민감도를 숫자로 변환
  const sensitivityLevel = SENSITIVITY_MAP[sensitivity];

  // 3. 연령대 온도 오프셋
  const ageOffset = AGE_TEMP_OFFSET[ageGroup];

  // 4. 활동 타입 오프셋
  let activityOffset = 0;
  if (activityType === 'indoor') activityOffset = 1;
  if (activityType === 'outdoor') activityOffset = -1;

  // 5. 최종 체감온도 계산
  const adjustedTemp = feels_like + (sensitivityLevel * 2) + ageOffset + activityOffset;

  console.log('=== 추천 로직 ===');
  console.log('기준 체감온도:', feels_like, '°C');
  console.log('민감도 보정:', sensitivityLevel * 2, '°C');
  console.log('연령대 보정:', ageOffset, '°C');
  console.log('활동 타입 보정:', activityOffset, '°C');
  console.log('최종 조정 온도:', adjustedTemp, '°C');

  // 6. 온도대 결정
  const tempLevel = getTempLevel(adjustedTemp);

  // 7. 기본 옷차림 가져오기
  const baseOutfit = OUTFIT_BY_TEMP[tempLevel];

  // 8. 연령대별 스타일 조정
  const finalOutfit = adjustOutfitByAge(baseOutfit, ageGroup, wardrobe);

  return {
    adjustedTemp,
    tempLevel,
    outfit: finalOutfit,
    description: baseOutfit.description,
  };
}

/**
 * 연령대 그룹 결정
 */
function getAgeGroup(age) {
  if (['10s', '20s'].includes(age)) return 'teen_20';
  if (['30s', '40s'].includes(age)) return 'age_30_40';
  if (['50s', '60s'].includes(age)) return 'age_50_plus';
  return 'age_30_40'; // 기본값
}

/**
 * 온도 레벨 결정
 */
function getTempLevel(temp) {
  if (temp < 0) return 'freezing';
  if (temp < 5) return 'very_cold';
  if (temp < 9) return 'cold';
  if (temp < 12) return 'chilly';
  if (temp < 17) return 'cool';
  if (temp < 20) return 'mild';
  if (temp < 24) return 'warm';
  if (temp < 28) return 'hot';
  return 'very_hot';
}
```

---

## 3. 민감도 매핑

```javascript
const SENSITIVITY_MAP = {
  very_cold: -2,    // 추위를 많이 탐
  cold: -1,         // 살짝 추위 탐
  normal: 0,        // 보통
  hot: 1,           // 더위를 살짝 탐
  very_hot: 2,      // 더위를 많이 탐
};
```

---

## 4. 연령대별 템플릿 예시

### 10대–20대 (트렌디)

```javascript
const OUTFIT_TEEN_20 = {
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
};
```

### 30–40대 (실용적)

```javascript
const OUTFIT_AGE_30_40 = {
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
};
```

### 50대 이상 (보수적)

```javascript
const OUTFIT_AGE_50_PLUS = {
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
};
```

---

## 5. MVP 구현 우선순위

### Phase 1 (필수)
1. ✅ 체감 민감도 UI (5단계)
2. ✅ 연령대 선택 (6단계)
3. ⬜ 온도-옷차림 테이블 구현
4. ⬜ 기본 추천 로직 구현
5. ⬜ 홈 화면에 추천 결과 표시

### Phase 2 (개선)
1. ⬜ 활동 타입 선택 추가
2. ⬜ 연령대별 템플릿 세분화
3. ⬜ 옷장에 있는 옷만 추천
4. ⬜ 누락된 옷 알림 기능

### Phase 3 (고도화)
1. ⬜ 사용자 피드백 수집 (만족/불만족)
2. ⬜ 로그 기반 민감도 자동 조정
3. ⬜ ML 모델로 업그레이드
4. ⬜ 시즌/지역별 커스터마이징

---

## 6. 추천 텍스트 예시

### 온도대별 메시지

```javascript
const RECOMMENDATION_MESSAGES = {
  freezing: {
    main: '오늘은 롱패딩을 꺼내야 하는 날이에요! ❄️',
    detail: '방한 아이템을 모두 챙기세요.',
    tips: ['내복 착용 권장', '목/귀/손 보온 필수'],
  },
  very_cold: {
    main: '패딩이 필요한 추운 날씨예요 🧥',
    detail: '두꺼운 겉옷과 니트를 챙기세요.',
    tips: ['목도리 추천', '따뜻한 신발 착용'],
  },
  cool: {
    main: '가벼운 겉옷 하나 챙기면 좋아요 👔',
    detail: '자켓이나 가디건을 준비하세요.',
    tips: ['일교차 대비', '실내에서 벗을 수 있는 옷'],
  },
  warm: {
    main: '날씨가 참 좋네요! 😊',
    detail: '긴팔 하나면 충분합니다.',
    tips: ['가벼운 차림', '걷기 좋은 날씨'],
  },
  hot: {
    main: '반팔 입기 좋은 날씨예요 ☀️',
    detail: '시원한 옷차림을 준비하세요.',
    tips: ['자외선 차단', '수분 섭취'],
  },
  very_hot: {
    main: '더운 날씨! 최대한 시원하게 입으세요 🥵',
    detail: '통풍 잘 되는 얇은 옷을 선택하세요.',
    tips: ['양산/모자 필수', '땀 흡수 잘 되는 소재'],
  },
};
```

---

## 7. 데이터 구조 예시

### 추천 결과 반환 형식

```json
{
  "adjustedTemp": 6,
  "tempLevel": "cold",
  "outfit": {
    "outer": ["두꺼운 코트", "패딩"],
    "top": ["니트", "맨투맨"],
    "bottom": ["청바지", "슬랙스"],
    "shoes": ["부츠", "운동화"],
    "accessories": ["목도리"]
  },
  "message": {
    "main": "두꺼운 코트가 좋아요",
    "detail": "니트와 함께 입으면 따뜻합니다.",
    "tips": ["목도리 추천", "바람 조심"]
  },
  "userAdjustment": {
    "warmer": "한 단계 따뜻하게 입으려면 패딩을 선택하세요",
    "cooler": "한 단계 가볍게 입으려면 자켓으로 충분해요"
  }
}
```

---

## 8. 다음 단계

### 구현해야 할 파일

1. `src/services/recommendationEngine.js` 개선
   - 위 로직을 실제 코드로 구현
   - 온도-옷차림 테이블 작성
   - 연령대별 템플릿 작성

2. `src/constants/outfitTemplates.js` 생성
   - 온도대별 옷차림 데이터
   - 연령대별 스타일 데이터
   - 추천 메시지 데이터

3. `HomeScreen.js` 수정
   - 추천 결과를 UI로 표시
   - 옷 이미지/아이콘 표시
   - 조정 옵션(+1/-1) 버튼

---

## 9. ML 업그레이드 경로 (향후)

### 로그 수집
```json
{
  "userId": "user123",
  "date": "2025-12-06",
  "weather": { "temp": 5, "feels_like": 2 },
  "recommended": ["패딩", "니트", "청바지"],
  "userFeedback": "satisfied" | "too_hot" | "too_cold",
  "actualWorn": ["코트", "맨투맨", "청바지"]
}
```

### ML 학습
- 사용자별 민감도 자동 조정
- 선호 스타일 학습
- 지역별 패턴 인식

---

**문서 버전**: 1.0
**작성일**: 2025-12-06
**작성자**: WeatherWear Team
