const LOW_SIGNUP_MINIMUM = 5;
const LOW_SIGNUP_WARNING_HOUR = 9;
const LOW_SIGNUP_WARNING_MINUTE = 20;

function buildLowSignupWarning({ hour, minute, signupCount, alreadySent = false }) {
  if (alreadySent) return null;
  if (hour !== LOW_SIGNUP_WARNING_HOUR || minute !== LOW_SIGNUP_WARNING_MINUTE) return null;
  if (signupCount >= LOW_SIGNUP_MINIMUM) return null;

  return {
    title: '⚠️ 오늘 요가 수업 취소 가능 안내',
    body: '현재 신청자가 5명 미만입니다. 오전 9시 30분까지 신청자가 5명 이상 모이지 않으면 오늘 요가 수업이 취소될 수 있어요. 참여 가능하신 분은 지금 신청해 주세요!',
    url: '/'
  };
}

module.exports = {
  LOW_SIGNUP_MINIMUM,
  LOW_SIGNUP_WARNING_HOUR,
  LOW_SIGNUP_WARNING_MINUTE,
  buildLowSignupWarning
};
