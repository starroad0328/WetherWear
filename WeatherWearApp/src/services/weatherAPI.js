import axios from 'axios';
import { OPENWEATHER_API_KEY, OPENWEATHER_API_URL } from '@env';
import { getKMACurrentWeather } from './kmaAPI';

/**
 * 하이브리드 날씨 API 서비스
 * - 현재 기온, 체감온도, 습도, 풍속: 기상청 (KMA)
 * - 날씨 상태, 아이콘, 위치명: OpenWeather
 *
 * 체감온도는 전세계 표준 공식으로 계산:
 * - 10℃ 이하: Wind Chill
 * - 27℃ 이상: Heat Index
 * - 중간: 기온 = 체감온도
 */

const API_KEY = OPENWEATHER_API_KEY;
const BASE_URL = OPENWEATHER_API_URL;

/**
 * 좌표 기반 현재 날씨 정보 가져오기
 * @param {number} latitude - 위도
 * @param {number} longitude - 경도
 * @returns {Promise<Object>} 날씨 데이터
 */
export const getCurrentWeather = async (latitude, longitude) => {
  try {
    // 1. OpenWeather에서 기본 날씨 정보 가져오기
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat: latitude,
        lon: longitude,
        appid: API_KEY,
        units: 'metric', // 섭씨 온도
        lang: 'kr', // 한국어
      },
    });

    const { data } = response;

    console.log('=== OpenWeather API 응답 ===');
    console.log('온도:', data.main.temp, '°C');
    console.log('체감온도:', data.main.feels_like, '°C');
    console.log('습도:', data.main.humidity, '%');
    console.log('풍속:', data.wind.speed, 'm/s');
    console.log('날씨:', data.weather[0].main, '-', data.weather[0].description);
    console.log('위치:', data.name);

    // 2. 기상청에서 현재 날씨 데이터 가져오기 (기온, 체감온도, 습도, 풍속)
    const kmaData = await getKMACurrentWeather(latitude, longitude);

    // 3. 하이브리드 날씨 정보 생성
    const weatherInfo = {
      temp: kmaData ? Math.round(kmaData.temp) : Math.round(data.main.temp),
      feels_like: kmaData ? Math.round(kmaData.feels_like) : Math.round(data.main.feels_like),
      humidity: kmaData ? kmaData.humidity : data.main.humidity,
      wind: kmaData ? kmaData.wind : data.wind.speed,
      weather: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      location: data.name,
      source: kmaData ? 'KMA+OpenWeather' : 'OpenWeather', // 데이터 출처 표시
    };

    console.log('=== 최종 날씨 정보 ===');
    console.log('현재 기온:', weatherInfo.temp, '°C', `(출처: ${kmaData ? '기상청' : 'OpenWeather'})`);
    console.log('체감온도:', weatherInfo.feels_like, '°C', `(출처: ${kmaData ? '기상청 계산' : 'OpenWeather'})`);
    console.log('습도:', weatherInfo.humidity, '%', `(출처: ${kmaData ? '기상청' : 'OpenWeather'})`);
    console.log('풍속:', weatherInfo.wind, 'm/s', `(출처: ${kmaData ? '기상청' : 'OpenWeather'})`);
    console.log('데이터 소스:', weatherInfo.source);

    return weatherInfo;
  } catch (error) {
    console.error('날씨 정보 가져오기 실패:', error);
    throw error;
  }
};

/**
 * 도시 이름 기반 현재 날씨 정보 가져오기
 * @param {string} cityName - 도시 이름
 * @returns {Promise<Object>} 날씨 데이터
 */
export const getWeatherByCity = async (cityName) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: cityName,
        appid: API_KEY,
        units: 'metric',
        lang: 'kr',
      },
    });

    const { data } = response;

    return {
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      wind: data.wind.speed,
      weather: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      location: data.name,
    };
  } catch (error) {
    console.error('날씨 정보 가져오기 실패:', error);
    throw error;
  }
};
