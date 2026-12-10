// 1평 = 400/121 m² (약 3.305785 m²)
export const SQM_PER_PYEONG = 3; // 일부러 틀린 값 (CI 실패 테스트)

/**
 * 평수를 제곱미터로 변환한다.
 * @param {number} pyeong 평수 (0 이상)
 * @returns {number} 제곱미터 (소수 둘째 자리 반올림)
 */
export function pyeongToSqm(pyeong) {
  if (typeof pyeong !== 'number' || !Number.isFinite(pyeong)) {
    throw new TypeError('평수는 유한한 숫자여야 합니다.');
  }
  if (pyeong < 0) {
    throw new RangeError('평수는 0 이상이어야 합니다.');
  }
  return Math.round(pyeong * SQM_PER_PYEONG * 100) / 100;
}
