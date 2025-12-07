import axios from 'axios';

/**
 * 기상청 API 서비스
 * - 현재 기온은 기상청에서 가져옴
 * - GPS 좌표를 기상청 격자 좌표로 변환 필요
 */

const KMA_API_KEY = process.env.KMA_API_KEY || '';
const KMA_BASE_URL = 'http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0';

/**
 * GPS 좌표를 기상청 격자 좌표로 변환
 * @param {number} lat - 위도
 * @param {number} lon - 경도
 * @returns {Object} { nx, ny } 격자 좌표
 */
export const convertGPStoGrid = (lat, lon) => {
  const RE = 6371.00877; // 지구 반경(km)
  const GRID = 5.0; // 격자 간격(km)
  const SLAT1 = 30.0; // 투영 위도1(degree)
  const SLAT2 = 60.0; // 투영 위도2(degree)
  const OLON = 126.0; // 기준점 경도(degree)
  const OLAT = 38.0; // 기준점 위도(degree)
  const XO = 43; // 기준점 X좌표(GRID)
  const YO = 136; // 기준점 Y좌표(GRID)

  const DEGRAD = Math.PI / 180.0;

  const re = RE / GRID;
  const slat1 = SLAT1 * DEGRAD;
  const slat2 = SLAT2 * DEGRAD;
  const olon = OLON * DEGRAD;
  const olat = OLAT * DEGRAD;

  let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
  let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sf = (Math.pow(sf, sn) * Math.cos(slat1)) / sn;
  let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
  ro = (re * sf) / Math.pow(ro, sn);

  let ra = Math.tan(Math.PI * 0.25 + lat * DEGRAD * 0.5);
  ra = (re * sf) / Math.pow(ra, sn);
  let theta = lon * DEGRAD - olon;
  if (theta > Math.PI) theta -= 2.0 * Math.PI;
  if (theta < -Math.PI) theta += 2.0 * Math.PI;
  theta *= sn;

  const x = Math.floor(ra * Math.sin(theta) + XO + 0.5);
  const y = Math.floor(ro - ra * Math.cos(theta) + YO + 0.5);

  return { nx: x, ny: y };
};

/**
 * 현재 날짜/시간을 기상청 API 형식으로 변환
 * @returns {Object} { baseDate, baseTime }
 */
const getBaseDateTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = now.getHours();

  // 기상청 API는 매시간 10분에 발표 (ex. 0210, 0510)
  // 현재 시간이 10분 이전이면 이전 시간 데이터 사용
  let baseTime;
  if (now.getMinutes() < 10) {
    baseTime = String(hours - 1).padStart(2, '0') + '00';
  } else {
    baseTime = String(hours).padStart(2, '0') + '00';
  }

  const baseDate = `${year}${month}${day}`;

  return { baseDate, baseTime };
};

/**
 * 체감온도 계산 (기온, 습도, 풍속 기반)
 * - 전세계 날씨 앱 표준 방식
 * @param {number} temp - 기온 (°C)
 * @param {number} humidity - 습도 (%)
 * @param {number} windSpeed - 풍속 (m/s)
 * @returns {number} 체감온도 (°C)
 */
const calculateFeelsLike = (temp, humidity, windSpeed) => {
  // 풍속을 km/h로 변환 (일부 공식은 km/h 기준)
  const windKmh = windSpeed * 3.6;

  // 1. 추울 때 (10℃ 이하 + 바람): Wind Chill 공식
  if (temp <= 10 && windSpeed > 1.3) {
    // 풍속 1.3 m/s (4.8 km/h) 이상일 때만 적용
    const T = temp;
    const V = windKmh;
    const windChill =
      13.12 +
      0.6215 * T -
      11.37 * Math.pow(V, 0.16) +
      0.3965 * T * Math.pow(V, 0.16);

    console.log(`Wind Chill 적용: ${temp}°C, 풍속 ${windSpeed}m/s → 체감 ${windChill.toFixed(1)}°C`);
    return windChill;
  }

  // 2. 더울 때 (27℃ 이상): Heat Index 공식 (NOAA)
  if (temp >= 27) {
    const T = temp;
    const RH = humidity;
    const heatIndex =
      -8.78469475556 +
      1.61139411 * T +
      2.33854883889 * RH +
      -0.14611605 * T * RH +
      -0.012308094 * T * T +
      -0.0164248277778 * RH * RH +
      0.002211732 * T * T * RH +
      0.00072546 * T * RH * RH +
      -0.000003582 * T * T * RH * RH;

    console.log(`Heat Index 적용: ${temp}°C, 습도 ${humidity}% → 체감 ${heatIndex.toFixed(1)}°C`);
    return heatIndex;
  }

  // 3. 중간 구간 (10~27℃): 기온 = 체감온도
  console.log(`중간 구간: ${temp}°C → 체감온도 = 기온`);
  return temp;
};

/**
 * 기상청 초단기실황 조회 (현재 기온, 습도, 풍속)
 * @param {number} latitude - 위도
 * @param {number} longitude - 경도
 * @returns {Promise<Object>} { temp, feels_like, humidity, wind } 날씨 데이터
 */
export const getKMACurrentWeather = async (latitude, longitude) => {
  try {
    if (!KMA_API_KEY) {
      console.warn('기상청 API 키가 없습니다. OpenWeather 데이터를 사용합니다.');
      return null;
    }

    const { nx, ny } = convertGPStoGrid(latitude, longitude);
    const { baseDate, baseTime } = getBaseDateTime();

    console.log('=== 기상청 API 요청 ===');
    console.log('격자 좌표:', { nx, ny });
    console.log('기준 날짜/시간:', { baseDate, baseTime });

    const response = await axios.get(`${KMA_BASE_URL}/getUltraSrtNcst`, {
      params: {
        serviceKey: KMA_API_KEY,
        numOfRows: 10,
        pageNo: 1,
        dataType: 'JSON',
        base_date: baseDate,
        base_time: baseTime,
        nx: nx,
        ny: ny,
      },
    });

    const items = response.data.response.body.items.item;
    console.log('기상청 API 응답:', items);

    // T1H: 기온, REH: 습도, WSD: 풍속
    const tempItem = items.find((item) => item.category === 'T1H');
    const humidityItem = items.find((item) => item.category === 'REH');
    const windItem = items.find((item) => item.category === 'WSD');

    if (tempItem) {
      const temp = parseFloat(tempItem.obsrValue);
      const humidity = humidityItem ? parseFloat(humidityItem.obsrValue) : 50;
      const windSpeed = windItem ? parseFloat(windItem.obsrValue) : 0;

      // 체감온도 계산
      const feelsLike = calculateFeelsLike(temp, humidity, windSpeed);

      console.log('기상청 데이터:');
      console.log('- 현재 기온:', temp, '°C');
      console.log('- 습도:', humidity, '%');
      console.log('- 풍속:', windSpeed, 'm/s');
      console.log('- 계산된 체감온도:', feelsLike.toFixed(1), '°C');

      return {
        temp,
        feels_like: feelsLike,
        humidity,
        wind: windSpeed,
      };
    }

    console.warn('기상청 API에서 기온 데이터를 찾을 수 없습니다.');
    return null;
  } catch (error) {
    console.error('기상청 API 호출 실패:', error.message);
    if (error.response) {
      console.error('API 응답 오류:', error.response.data);
    }
    return null;
  }
};

// 하위 호환성을 위한 별칭
export const getKMACurrentTemp = getKMACurrentWeather;
