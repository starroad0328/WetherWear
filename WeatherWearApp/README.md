# WeatherWear App

날씨 기반 옷 추천 모바일 앱

## 프로젝트 구조

```
WeatherWearApp/
├── src/
│   ├── components/     # 재사용 가능한 UI 컴포넌트
│   ├── screens/        # 화면 컴포넌트
│   ├── services/       # API 서비스
│   │   ├── weatherAPI.js           # OpenWeather API 연동
│   │   └── recommendationEngine.js # 추천 로직
│   ├── utils/          # 유틸리티 함수
│   │   ├── locationService.js      # 위치 정보 서비스
│   │   └── colorExtractor.js       # 색상 추출 기능
│   ├── constants/      # 상수 정의
│   │   ├── colors.js               # 색상 팔레트
│   │   ├── wardrobeItems.js        # 옷 카테고리 정의
│   │   └── userProfile.js          # 사용자 프로필 상수
│   └── context/        # React Context (상태 관리)
│       ├── WardrobeContext.js      # 옷장 데이터 관리
│       └── UserContext.js          # 사용자 프로필 관리
├── assets/             # 이미지, 폰트 등 리소스
├── App.js              # 앱 진입점
└── package.json        # 의존성 관리
```

## 설치 및 실행

### 1. 의존성 설치
```bash
cd WeatherWearApp
npm install
```

### 2. 환경 변수 설정
`.env.example`을 복사하여 `.env` 파일 생성:
```bash
cp .env.example .env
```

OpenWeather API 키 발급 후 `.env` 파일에 입력:
```
OPENWEATHER_API_KEY=your_actual_api_key_here
```

### 3. 앱 실행

#### Android
```bash
npm run android
```

#### iOS (macOS 필요)
```bash
npm run ios
```

#### Expo Go로 실행 (권장)
```bash
npx expo start
```
그 후 Expo Go 앱에서 QR 코드 스캔

## 주요 기능

### Phase 1 (MVP - 현재)
- ✅ 사용자 프로필 설정 (성별, 연령, 체감 민감도)
- ✅ 6가지 기본 색상 기반 가상 옷장
- ✅ 룰 기반 날씨 추천 로직
- ⏳ 홈 화면 UI (개발 예정)
- ⏳ 점진적 옷 등록 플로우 (개발 예정)

### Phase 2 (개선)
- 📸 사진 기반 색상 추출
- 🔄 추천 알고리즘 고도화
- 📊 착용 이력 기반 학습

### Phase 3 (확장)
- 🖼️ 위젯 기능
- 👥 소셜 기능
- 🛍️ 쇼핑몰 연동

## 기술 스택

- **프론트엔드**: React Native (Expo)
- **상태 관리**: React Context API
- **네비게이션**: React Navigation
- **HTTP 클라이언트**: Axios
- **위치 서비스**: expo-location
- **날씨 API**: OpenWeather API

## 주요 파일 설명

### Services

#### `weatherAPI.js`
OpenWeather API를 통해 날씨 정보를 가져옵니다.
- `getCurrentWeather(lat, lon)`: 좌표 기반 날씨 조회
- `getWeatherByCity(cityName)`: 도시명 기반 날씨 조회

#### `recommendationEngine.js`
날씨와 사용자 프로필을 기반으로 옷을 추천합니다.
- `getRecommendedClothingTypes(temp)`: 온도별 추천 옷 타입
- `selectFromWardrobe(types, wardrobe)`: 옷장에서 추천 옷 선택
- `getOutfitRecommendation()`: 전체 추천 프로세스

### Utils

#### `locationService.js`
GPS 위치 정보를 관리합니다.
- `requestLocationPermission()`: 위치 권한 요청
- `getCurrentLocation()`: 현재 위치 좌표 가져오기
- `getAddressFromCoordinates()`: 좌표 → 주소 변환

#### `colorExtractor.js`
이미지에서 색상을 추출하고 6가지 기본 색상으로 매핑합니다.
- `extractDominantColor(imageUri)`: dominant color 추출
- `mapToWardrobeColor(color)`: 기본 6색으로 매핑

### Context

#### `WardrobeContext.js`
사용자의 옷장 데이터를 전역 상태로 관리합니다.
```javascript
const { wardrobe, addItem, removeItem } = useWardrobe();
```

#### `UserContext.js`
사용자 프로필을 전역 상태로 관리합니다.
```javascript
const { userProfile, updateProfile } = useUser();
```

## 개발 가이드

### 새 화면 추가
1. `src/screens/` 폴더에 새 파일 생성
2. React Navigation에 등록
3. Context에서 필요한 데이터 가져오기

### 새 컴포넌트 추가
1. `src/components/` 폴더에 새 파일 생성
2. 재사용 가능하도록 props 설계
3. UI_COLORS를 사용하여 일관된 스타일 유지

### API 연동
OpenWeather API 키는 반드시 `.env` 파일에 저장하고, Git에 커밋하지 마세요.

## 라이선스

MIT

## 팀

WeatherWear Development Team
