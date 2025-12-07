# WeatherWear 프로젝트 구조

## 📁 전체 디렉토리 구조

```
WeatherWearApp/
├── .expo/                          # Expo 빌드 캐시 (자동 생성)
├── .git/                           # Git 저장소
├── assets/                         # 정적 리소스
│   ├── adaptive-icon.png           # Android 적응형 아이콘
│   ├── favicon.png                 # 웹 파비콘
│   ├── icon.png                    # 앱 아이콘
│   └── splash.png                  # 스플래시 스크린
├── node_modules/                   # npm 패키지 (자동 생성)
├── src/                            # 소스 코드 루트
│   ├── components/                 # 재사용 가능한 UI 컴포넌트
│   ├── screens/                    # 화면 컴포넌트
│   ├── services/                   # 비즈니스 로직 & API
│   │   ├── weatherAPI.js           # OpenWeather API 서비스
│   │   └── recommendationEngine.js # 옷 추천 알고리즘
│   ├── utils/                      # 유틸리티 함수
│   │   ├── locationService.js      # GPS 위치 서비스
│   │   └── colorExtractor.js       # 이미지 색상 추출
│   ├── constants/                  # 상수 정의
│   │   ├── colors.js               # 색상 팔레트
│   │   ├── wardrobeItems.js        # 옷 카테고리 정의
│   │   └── userProfile.js          # 사용자 프로필 상수
│   └── context/                    # React Context (전역 상태)
│       ├── WardrobeContext.js      # 옷장 데이터 관리
│       └── UserContext.js          # 사용자 프로필 관리
├── .env.example                    # 환경 변수 템플릿
├── .gitignore                      # Git 제외 파일 목록
├── App.js                          # 앱 진입점
├── app.json                        # Expo 앱 설정
├── index.js                        # React Native 엔트리
├── package.json                    # npm 의존성 관리
├── package-lock.json               # npm 의존성 잠금
├── PROJECT_STRUCTURE.md            # 이 문서
└── README.md                       # 프로젝트 문서
```

---

## 📂 폴더별 상세 설명

### 1. `src/services/` - 비즈니스 로직 & API

#### `weatherAPI.js`
OpenWeather API와 통신하는 서비스

**주요 함수**:
```javascript
getCurrentWeather(latitude, longitude)  // 좌표 기반 날씨 조회
getWeatherByCity(cityName)              // 도시명 기반 날씨 조회
```

**반환 데이터**:
```javascript
{
  temp: 4,              // 현재 온도 (°C)
  feels_like: 1,        // 체감 온도 (°C)
  humidity: 70,         // 습도 (%)
  wind: 3.2,            // 풍속 (m/s)
  weather: "Clear",     // 날씨 상태
  description: "맑음",  // 날씨 설명 (한국어)
  icon: "01d",          // 날씨 아이콘 코드
  location: "서울"      // 위치명
}
```

**사용 예시**:
```javascript
import { getCurrentWeather } from './services/weatherAPI';

const weather = await getCurrentWeather(37.5665, 126.9780);
console.log(weather.temp); // 4
```

---

#### `recommendationEngine.js`
날씨 기반 옷 추천 로직 (MVP 룰 기반)

**주요 함수**:

1. **`getRecommendedClothingTypes(temp, sensitivityOffset)`**
   - 온도에 따른 추천 옷 타입 결정
   - 체감 민감도 반영

2. **`selectFromWardrobe(recommendedTypes, wardrobe)`**
   - 사용자 옷장에서 실제 옷 선택
   - 없는 아이템은 `missingItems`에 추가

3. **`getOutfitRecommendation(weatherData, userProfile, wardrobe)`**
   - 전체 추천 프로세스 통합

**추천 규칙**:
```javascript
온도 범위          추천 옷
-3°C 이하      → ['padding', 'knit', 'jeans']
-2 ~ 5°C       → ['coat', 'knit', 'jeans']
6 ~ 12°C       → ['jacket', 'hoodie', 'jeans']
13 ~ 18°C      → ['sweatshirt', 'light_jacket', 'cotton_pants']
19 ~ 24°C      → ['long_sleeve', 'jeans']
25°C 이상      → ['short_sleeve', 'cotton_pants']
```

**사용 예시**:
```javascript
import { getOutfitRecommendation } from './services/recommendationEngine';

const recommendation = getOutfitRecommendation(
  weatherData,   // { temp: 4, feels_like: 1, ... }
  userProfile,   // { gender: 'male', age: '30s', sensitivity: 'cold' }
  wardrobe       // { tops: [...], outer: [...], bottom: [...] }
);

console.log(recommendation);
// {
//   tops: { type: 'knit', color: 'beige' },
//   outer: { type: 'coat', color: 'black' },
//   bottom: { type: 'jeans', color: 'blue' },
//   missingItems: [],
//   weather: { temp: 4, ... },
//   recommendedTypes: ['coat', 'knit', 'jeans']
// }
```

---

### 2. `src/utils/` - 유틸리티 함수

#### `locationService.js`
GPS 위치 정보 관련 유틸리티

**주요 함수**:
```javascript
requestLocationPermission()              // 위치 권한 요청
getCurrentLocation()                     // 현재 좌표 가져오기
getAddressFromCoordinates(lat, lon)      // 좌표 → 주소 변환
```

**사용 예시**:
```javascript
import { getCurrentLocation, getAddressFromCoordinates } from './utils/locationService';

const { latitude, longitude } = await getCurrentLocation();
const address = await getAddressFromCoordinates(latitude, longitude);
console.log(address); // "서울"
```

---

#### `colorExtractor.js`
이미지에서 색상 추출 및 매핑

**주요 함수**:
```javascript
extractDominantColor(imageUri)   // 이미지에서 dominant color 추출 (TODO)
mapToWardrobeColor(hexColor)     // 추출 색상 → 6색 매핑
adjustColorTemperature(color)     // 색온도 보정 (TODO)
```

**6색 매핑**:
```javascript
추출된 색상 → 가장 가까운 기본 6색
- #FFFFFF → 'white'
- #000000 → 'black'
- #808080 → 'gray'
- #000080 → 'navy'
- #F5F5DC → 'beige'
- #C3B091 → 'khaki'
```

**사용 예시**:
```javascript
import { mapToWardrobeColor } from './utils/colorExtractor';

const color = mapToWardrobeColor('#1A1A1A');
console.log(color); // 'black'
```

---

### 3. `src/constants/` - 상수 정의

#### `colors.js`
앱에서 사용하는 모든 색상 정의

**옷 색상 (6가지)**:
```javascript
export const WARDROBE_COLORS = {
  WHITE: { name: '흰색', hex: '#FFFFFF', code: 'white' },
  BLACK: { name: '검정', hex: '#000000', code: 'black' },
  GRAY: { name: '회색', hex: '#808080', code: 'gray' },
  NAVY: { name: '네이비', hex: '#000080', code: 'navy' },
  BEIGE: { name: '베이지', hex: '#F5F5DC', code: 'beige' },
  KHAKI: { name: '카키', hex: '#C3B091', code: 'khaki' },
};
```

**UI 색상**:
```javascript
export const UI_COLORS = {
  primary: '#4A90E2',      // 파란색 (주요 버튼)
  secondary: '#50C878',    // 초록색 (보조 버튼)
  background: '#F8F9FA',   // 배경색
  text: '#212529',         // 텍스트 (진한 회색)
  textLight: '#6C757D',    // 텍스트 (연한 회색)
  border: '#DEE2E6',       // 테두리
  error: '#DC3545',        // 에러 (빨간색)
  success: '#28A745',      // 성공 (초록색)
  warning: '#FFC107',      // 경고 (노란색)
};
```

---

#### `wardrobeItems.js`
옷 카테고리 및 타입 정의

**카테고리**:
```javascript
export const CLOTHING_CATEGORIES = {
  TOPS: 'tops',      // 상의
  OUTER: 'outer',    // 아우터
  BOTTOM: 'bottom',  // 하의
};
```

**상의 (8종)**:
```javascript
export const TOPS_TYPES = {
  SHORT_SLEEVE: { id: 'short_sleeve', name: '반팔', korean: '반팔' },
  LONG_SLEEVE: { id: 'long_sleeve', name: '긴팔', korean: '긴팔' },
  SWEATSHIRT: { id: 'sweatshirt', name: '맨투맨', korean: '맨투맨' },
  HOODIE: { id: 'hoodie', name: '후드', korean: '후드' },
  KNIT: { id: 'knit', name: '니트', korean: '니트' },
  SHIRT: { id: 'shirt', name: '셔츠', korean: '셔츠' },
  CARDIGAN: { id: 'cardigan', name: '가디건', korean: '가디건' },
  TURTLENECK: { id: 'turtleneck', name: '터틀넥', korean: '터틀넥' },
};
```

**아우터 (6종)**:
```javascript
export const OUTER_TYPES = {
  JACKET: { id: 'jacket', name: '자켓', korean: '자켓' },
  COAT: { id: 'coat', name: '코트', korean: '코트' },
  PADDING: { id: 'padding', name: '패딩', korean: '패딩' },
  LIGHT_PADDING: { id: 'light_padding', name: '경량패딩', korean: '경량패딩' },
  WINDBREAKER: { id: 'windbreaker', name: '바람막이', korean: '바람막이' },
  FLEECE: { id: 'fleece', name: '후리스', korean: '후리스' },
};
```

**하의 (5종)**:
```javascript
export const BOTTOM_TYPES = {
  JEANS: { id: 'jeans', name: '청바지', korean: '청바지' },
  SLACKS: { id: 'slacks', name: '슬랙스', korean: '슬랙스' },
  COTTON_PANTS: { id: 'cotton_pants', name: '면바지', korean: '면바지' },
  JOGGER_PANTS: { id: 'jogger_pants', name: '조거팬츠', korean: '조거팬츠' },
  TRAINING_PANTS: { id: 'training_pants', name: '트레이닝팬츠', korean: '트레이닝팬츠' },
};
```

---

#### `userProfile.js`
사용자 프로필 관련 상수

**성별**:
```javascript
export const GENDER = {
  MALE: { id: 'male', name: '남성', korean: '남' },
  FEMALE: { id: 'female', name: '여성', korean: '여' },
};
```

**연령대 (5단계)**:
```javascript
export const AGE_GROUPS = {
  TEENS: { id: 'teens', name: '10대', range: '10-19' },
  TWENTIES: { id: '20s', name: '20대', range: '20-29' },
  THIRTIES: { id: '30s', name: '30대', range: '30-39' },
  FORTIES: { id: '40s', name: '40대', range: '40-49' },
  FIFTIES_PLUS: { id: '50s+', name: '50대 이상', range: '50+' },
};
```

**체감 민감도 (3단계)**:
```javascript
export const TEMPERATURE_SENSITIVITY = {
  COLD_SENSITIVE: { id: 'cold', name: '추위를 많이 탐', offset: 2 },   // +2°C
  NORMAL: { id: 'normal', name: '보통', offset: 0 },                   // ±0°C
  HEAT_SENSITIVE: { id: 'heat', name: '더위를 많이 탐', offset: -2 },  // -2°C
};
```

---

### 4. `src/context/` - 전역 상태 관리

#### `WardrobeContext.js`
사용자 옷장 데이터 관리

**상태 구조**:
```javascript
{
  tops: [
    { id: '1', type: 'hoodie', color: 'gray' },
    { id: '2', type: 'knit', color: 'beige' }
  ],
  outer: [
    { id: '3', type: 'padding', color: 'black' }
  ],
  bottom: [
    { id: '4', type: 'jeans', color: 'blue' }
  ]
}
```

**제공 함수**:
```javascript
addItem(category, item)              // 옷 추가
removeItem(category, itemId)         // 옷 삭제
updateItem(category, itemId, data)   // 옷 수정
clearWardrobe()                      // 전체 초기화
```

**사용 예시**:
```javascript
import { useWardrobe } from './context/WardrobeContext';

function MyComponent() {
  const { wardrobe, addItem } = useWardrobe();

  const handleAddItem = () => {
    addItem('tops', { id: '5', type: 'shirt', color: 'white' });
  };

  return (
    <View>
      <Text>내 상의: {wardrobe.tops.length}개</Text>
      <Button title="추가" onPress={handleAddItem} />
    </View>
  );
}
```

---

#### `UserContext.js`
사용자 프로필 관리

**상태 구조**:
```javascript
{
  gender: 'male',              // 성별
  age: '30s',                  // 연령대
  sensitivity: 'cold',         // 체감 민감도
  isProfileComplete: true      // 프로필 완성 여부
}
```

**제공 함수**:
```javascript
updateProfile(profileData)  // 프로필 업데이트
resetProfile()              // 프로필 초기화
```

**사용 예시**:
```javascript
import { useUser } from './context/UserContext';

function ProfileSetup() {
  const { userProfile, updateProfile } = useUser();

  const handleSubmit = () => {
    updateProfile({
      gender: 'male',
      age: '30s',
      sensitivity: 'cold'
    });
  };

  return (
    <Button title="완료" onPress={handleSubmit} />
  );
}
```

---

### 5. `src/components/` - UI 컴포넌트 (예정)

향후 추가될 재사용 가능한 UI 컴포넌트:

```
components/
├── WeatherCard.js              # 날씨 정보 카드
├── OutfitRecommendation.js     # 추천 코디 표시
├── WardrobeItem.js             # 옷 아이템 카드
├── ColorPicker.js              # 색상 선택기
├── CategorySelector.js         # 카테고리 선택기
└── Button.js                   # 공통 버튼
```

---

### 6. `src/screens/` - 화면 컴포넌트 (예정)

향후 추가될 화면:

```
screens/
├── ProfileSetupScreen.js       # 최초 프로필 설정
├── HomeScreen.js               # 홈 (날씨 + 추천)
├── WardrobeScreen.js           # 내 옷장
├── AddItemScreen.js            # 옷 추가
└── SettingsScreen.js           # 설정
```

---

## 📊 데이터 흐름

```
1. 앱 시작
   ↓
2. UserContext에서 프로필 확인
   ├─ 프로필 없음 → ProfileSetupScreen
   └─ 프로필 있음 → HomeScreen
       ↓
3. HomeScreen
   ├─ locationService.getCurrentLocation() → 현재 위치
   ├─ weatherAPI.getCurrentWeather(lat, lon) → 날씨 데이터
   ├─ WardrobeContext에서 옷장 데이터 가져오기
   └─ recommendationEngine.getOutfitRecommendation()
       ↓
4. 추천 결과 표시
   ├─ 옷 있음 → 코디 이미지 표시
   └─ 옷 없음 → "등록 필요" 메시지
```

---

## 🔧 확장 가능성

### Phase 2 기능 추가 시
```
src/
├── services/
│   ├── imageProcessing.js      # 이미지 전처리
│   └── mlRecommendation.js     # ML 기반 추천
├── utils/
│   ├── analytics.js            # 사용 분석
│   └── shareService.js         # 공유 기능
└── constants/
    └── mlConfig.js             # ML 설정
```

### Phase 3 기능 추가 시
```
src/
├── services/
│   ├── socialAPI.js            # 소셜 기능
│   └── shoppingAPI.js          # 쇼핑몰 연동
└── components/
    ├── widgets/                # 위젯 컴포넌트
    └── social/                 # 소셜 컴포넌트
```

---

## 📝 파일 명명 규칙

### 컴포넌트
- **PascalCase**: `WeatherCard.js`, `OutfitRecommendation.js`
- **Suffix**: 화면은 `Screen.js` (예: `HomeScreen.js`)

### 서비스/유틸
- **camelCase**: `weatherAPI.js`, `locationService.js`
- **Suffix**:
  - API는 `API.js`
  - 서비스는 `Service.js`
  - 엔진은 `Engine.js`

### 상수
- **camelCase**: `colors.js`, `wardrobeItems.js`
- **내부는 UPPER_CASE**: `WARDROBE_COLORS`, `TOPS_TYPES`

### Context
- **PascalCase + Context**: `WardrobeContext.js`, `UserContext.js`

---

## 🎯 핵심 파일 우선순위

### 필수 (현재 구현됨)
1. `services/weatherAPI.js` - 날씨 데이터 제공
2. `services/recommendationEngine.js` - 추천 로직
3. `context/WardrobeContext.js` - 옷장 관리
4. `context/UserContext.js` - 프로필 관리
5. `constants/*` - 모든 상수 정의

### 우선 개발 필요
1. `screens/HomeScreen.js` - 메인 화면
2. `screens/ProfileSetupScreen.js` - 최초 설정
3. `components/WeatherCard.js` - 날씨 카드
4. `components/OutfitRecommendation.js` - 추천 표시

### 차순위
1. `screens/WardrobeScreen.js` - 옷장 관리
2. `screens/AddItemScreen.js` - 옷 추가
3. `utils/colorExtractor.js` 완성 - 색상 추출

---

**최종 수정일**: 2025-11-24
**문서 버전**: 1.0
