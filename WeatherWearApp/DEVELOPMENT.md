# WeatherWear 개발 환경 가이드

## 📋 목차
- [개발 환경 설정](#개발-환경-설정)
- [프로젝트 실행](#프로젝트-실행)
- [Claude 작업 규칙](#️-claude-작업-규칙)
- [코드 스타일](#코드-스타일)
- [디버깅](#디버깅)

---

## 🛠️ 개발 환경 설정

### 필수 요구사항
- **Node.js**: v18 이상
- **npm**: v9 이상
- **Expo CLI**: 자동 설치됨
- **Android Studio** (Android 개발용)
- **Xcode** (iOS 개발용, macOS만)

### 초기 설정

1. **저장소 클론**
```bash
git clone <repository-url>
cd WeatherWearApp
```

2. **의존성 설치**
```bash
npm install
```

3. **환경 변수 설정**
```bash
cp .env.example .env
```

`.env` 파일에 OpenWeather API 키 입력:
```
OPENWEATHER_API_KEY=your_actual_api_key_here
OPENWEATHER_API_URL=https://api.openweathermap.org/data/2.5
```

---

## 🚀 프로젝트 실행

### 개발 서버 시작
```bash
npm start
```

### 플랫폼별 실행
```bash
# Android
npm run android

# iOS (macOS만)
npm run ios

# Web
npm run web
```

### 캐시 삭제 후 실행
```bash
npm start -- --reset-cache
```

---

## ⚙️ Claude 작업 규칙

### Git 브랜치 관리

**새 기능 개발 시작 전:**
- 브랜치 생성: `git checkout -b feature/기능명`

**기능 완성 후:**
- 커밋 → 푸시 → PR 생성 (또는 사용자 요청 시)

**브랜치 네이밍 규칙:**
- `feature/기능명` (예: `feature/image-edit`, `feature/notification`)
- `bugfix/버그명` (예: `bugfix/location-error`)
- `refactor/리팩토링명` (예: `refactor/api-structure`)

**중요 원칙:**
- **main 브랜치는 완성된 기능만 머지**
- 작업 중인 불완전한 코드는 절대 main에 직접 커밋하지 않음
- PR 리뷰 후 머지 (또는 사용자가 직접 머지)

### 커밋 메시지 규칙
```
feat: 새로운 기능 추가
fix: 버그 수정
refactor: 코드 리팩토링
style: 코드 포맷팅, 세미콜론 등
docs: 문서 수정
test: 테스트 코드 추가/수정
chore: 빌드 설정, 패키지 업데이트 등
```

예시:
```bash
git commit -m "feat: 위치 기반 날씨 표시 기능 추가"
git commit -m "fix: 동 이름 표시 오류 수정"
```

### 작업 종료 시 프로세스

**사용자가 "이만 줄이지" 또는 종료 의사를 표현하면:**

1. **실행 중인 서버 종료**
   - Metro Bundler 종료 (Ctrl + C)
   - 백그라운드 프로세스 정리

2. **변경사항 커밋**
   - 작업 중인 파일들 커밋
   - 적절한 커밋 메시지 작성

3. **WORK_LOG.md 업데이트**
   - 해당 날짜 섹션에 작업 내역 기록
   - 형식:
```markdown
## YYYY-MM-DD

### 작업 내용
- 구현한 기능 1
- 구현한 기능 2
- 수정한 버그

### 브랜치
- feature/브랜치명

### 다음 작업
- 예정된 작업 1
- 예정된 작업 2
```

4. **문서 커밋**
   - WORK_LOG.md 변경사항 커밋
   - "docs: YYYY-MM-DD 작업 내역 업데이트" 형식

---

## 📝 코드 스타일

### 파일 구조
```
src/
├── components/      # 재사용 가능한 UI 컴포넌트
├── screens/         # 화면 컴포넌트
├── services/        # API 서비스
├── utils/           # 유틸리티 함수
├── constants/       # 상수 정의
└── context/         # React Context (상태 관리)
```

### 네이밍 규칙
- **컴포넌트**: PascalCase (예: `HomeScreen.js`, `WeatherCard.js`)
- **함수/변수**: camelCase (예: `getCurrentWeather`, `weatherData`)
- **상수**: UPPER_SNAKE_CASE (예: `API_KEY`, `UI_COLORS`)
- **파일명**: 컴포넌트는 PascalCase, 나머지는 camelCase

### 주석 규칙
```javascript
/**
 * 함수 설명
 * @param {type} paramName - 파라미터 설명
 * @returns {type} 반환값 설명
 */
export const functionName = (paramName) => {
  // 구현
};
```

---

## 🐛 디버깅

### 로그 확인

**Metro Bundler 로그:**
```bash
npm start
```
터미널에서 `console.log()` 출력을 확인할 수 있습니다.

**React Native Debugger:**
```
Metro Bundler에서 'd' 키 입력
```

### 일반적인 문제 해결

**1. 포트 충돌 (Port 8081 already in use)**
```bash
# Windows
taskkill /F /IM node.exe

# macOS/Linux
lsof -ti:8081 | xargs kill
```

**2. 캐시 문제**
```bash
npm start -- --reset-cache
rm -rf node_modules/.cache
```

**3. 패키지 문제**
```bash
rm -rf node_modules package-lock.json
npm install
```

**4. Expo 앱이 로드되지 않음**
- 스마트폰과 PC가 같은 WiFi에 연결되어 있는지 확인
- 방화벽 설정 확인
- Expo Go 앱 재시작

---

## 📦 주요 의존성

### 프론트엔드
- `react-native`: 모바일 프레임워크
- `expo`: 개발 도구
- `@react-navigation/native`: 네비게이션
- `axios`: HTTP 클라이언트

### 위치 및 날씨
- `expo-location`: GPS 위치 서비스
- `OpenWeather API`: 날씨 데이터

### 상태 관리
- `React Context API`: 전역 상태 관리

---

## 🔄 개발 워크플로우

### 1. 새 기능 개발
```bash
# 1. 최신 main 브랜치 업데이트
git checkout main
git pull origin main

# 2. 새 브랜치 생성
git checkout -b feature/new-feature

# 3. 개발 진행
# ... 코드 작성 ...

# 4. 커밋
git add .
git commit -m "feat: 새로운 기능 추가"

# 5. 푸시
git push origin feature/new-feature

# 6. PR 생성 (GitHub에서)
```

### 2. 버그 수정
```bash
git checkout -b bugfix/fix-issue
# ... 버그 수정 ...
git commit -m "fix: 버그 설명"
git push origin bugfix/fix-issue
```

### 3. 긴급 수정 (Hotfix)
```bash
git checkout -b hotfix/critical-bug
# ... 긴급 수정 ...
git commit -m "hotfix: 긴급 버그 수정"
git push origin hotfix/critical-bug
```

---

## 📱 테스트

### 실제 디바이스 테스트
1. Expo Go 앱 설치
2. QR 코드 스캔
3. 위치 권한 허용
4. 앱 테스트

### 에뮬레이터 테스트
```bash
# Android
npm run android

# iOS (macOS)
npm run ios
```

---

## 📚 참고 자료

- [React Native 공식 문서](https://reactnative.dev/)
- [Expo 공식 문서](https://docs.expo.dev/)
- [OpenWeather API 문서](https://openweathermap.org/api)
- [프로젝트 MVP 스펙](./MVP_SPEC.md)
- [프로젝트 구조 문서](./PROJECT_STRUCTURE.md)

---

## 🆘 도움말

문제가 발생하면:
1. 이 문서의 디버깅 섹션 확인
2. GitHub Issues 확인
3. 팀원에게 문의

---

**마지막 업데이트**: 2025-11-26
