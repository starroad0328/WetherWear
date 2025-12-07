import * as Location from 'expo-location';

/**
 * 위치 권한 요청 및 현재 위치 가져오기
 */

/**
 * 위치 권한 요청
 * @returns {Promise<boolean>} 권한 허용 여부
 */
export const requestLocationPermission = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('위치 권한 요청 실패:', error);
    return false;
  }
};

/**
 * 현재 위치 좌표 가져오기
 * @returns {Promise<Object>} { latitude, longitude }
 */
export const getCurrentLocation = async () => {
  try {
    const hasPermission = await requestLocationPermission();

    if (!hasPermission) {
      throw new Error('위치 권한이 없습니다.');
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.error('위치 정보 가져오기 실패:', error);
    throw error;
  }
};

/**
 * 좌표를 주소로 변환 (Reverse Geocoding)
 * @param {number} latitude - 위도
 * @param {number} longitude - 경도
 * @returns {Promise<string>} 주소 문자열
 */
export const getAddressFromCoordinates = async (latitude, longitude) => {
  try {
    const addresses = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    console.log('=== Reverse Geocoding Result ===');
    console.log('전체 주소 데이터:', JSON.stringify(addresses, null, 2));

    if (addresses.length > 0) {
      const address = addresses[0];
      console.log('첫 번째 주소:', address);

      // 동 이름만 추출 (간결하게 표시)
      let locationName = null;

      // 1. subLocality 체크 (상계동, 역삼동 등)
      if (address.subLocality) {
        // "서울특별시 월계3동" 형식인 경우 마지막 부분만
        const parts = address.subLocality.trim().split(/\s+/);
        locationName = parts[parts.length - 1];
      }
      // 2. street 체크 - 여기에 "월계3동" 같은 동 이름이 들어있음
      else if (address.street) {
        locationName = address.street;
      }
      // 3. district 체크 (동 정보가 없으면 구 표시)
      else if (address.district) {
        locationName = address.district;
      }
      // 4. city 체크 (구 정보도 없으면 시 표시)
      else if (address.city) {
        locationName = address.city
          .replace('특별시', '')
          .replace('광역시', '')
          .replace('특별자치시', '')
          .replace('특별자치도', '');
      }
      // 5. subregion 체크
      else if (address.subregion) {
        locationName = address.subregion;
      }
      // 6. region 체크
      else if (address.region) {
        locationName = address.region;
      }

      const result = locationName || '알 수 없음';
      console.log('최종 위치 문자열:', result);
      return result;
    }

    console.log('주소 배열이 비어있습니다');
    return '알 수 없음';
  } catch (error) {
    console.error('주소 변환 실패:', error);
    return '알 수 없음';
  }
};

/**
 * 좌표로 위치 이름 가져오기 (간단한 버전)
 * @param {number} latitude - 위도
 * @param {number} longitude - 경도
 * @returns {Promise<string>} 위치 이름
 */
export const getLocationName = async (latitude, longitude) => {
  return await getAddressFromCoordinates(latitude, longitude);
};
