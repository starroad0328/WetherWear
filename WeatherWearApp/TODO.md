# WeatherWear - TODO & 작업 메모

## 📌 다음에 할 일

### 우선순위 높음
- [ ] feature/home-screen과 feature/wardrobe 브랜치를 main에 머지
- [ ] 프로필 설정 화면 구현 (ProfileSetupScreen)
  - [ ] 성별 선택
  - [ ] 연령대 선택
  - [ ] 체감 민감도 선택
- [ ] 추천 로직 구현
  - [ ] 온도별 룰 기반 추천
  - [ ] 옷장 데이터 기반 추천
  - [ ] 누락된 옷 알림 기능

### 우선순위 중간
- [ ] UI/UX 개선
  - [ ] 날씨 아이콘 추가
  - [ ] 애니메이션 효과
  - [ ] 색상 테마 개선
- [ ] 홈 화면 추천 코디 표시
- [ ] 새로고침 버튼 기능

### 우선순위 낮음 (Phase 2)
- [ ] 사진 기반 색상 추출 기능
- [ ] 추천 알고리즘 고도화
- [ ] 착용 이력 기반 학습

---

## ⚙️ 작업 규칙

### Git 브랜치 전략
- **절대 main 브랜치에 직접 작업하지 않기**
- 새 기능: `git checkout -b feature/기능명`
- 버그 수정: `git checkout -b bugfix/버그명`
- 리팩토링: `git checkout -b refactor/리팩토링명`

### 커밋 메시지 규칙
- `feat:` 새로운 기능 추가
- `fix:` 버그 수정
- `refactor:` 코드 리팩토링
- `style:` 코드 포맷팅
- `docs:` 문서 수정
- `test:` 테스트 코드
- `chore:` 빌드 설정, 패키지 업데이트

### 작업 종료 시 체크리스트
1. [ ] 실행 중인 서버 종료
2. [ ] 변경사항 커밋
3. [ ] WORK_LOG.md 업데이트
4. [ ] 문서 커밋

### 코드 작성 규칙
- 컴포넌트: PascalCase (예: `HomeScreen.js`)
- 함수/변수: camelCase (예: `getCurrentWeather`)
- 상수: UPPER_SNAKE_CASE (예: `API_KEY`)
- 주석: JSDoc 형식 사용

---

## 💡 아이디어 메모

### 개선 아이디어
-

### 버그 노트
-

### 기술 부채
-

---

## 📝 임시 메모

<!-- 여기에 자유롭게 메모하세요 -->

