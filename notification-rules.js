const LOW_SIGNUP_MINIMUM = 5;
const SIGNUP_STATUS_HOUR = 9;
const SIGNUP_STATUS_MINUTE = 20;

function buildSignupStatusNotification({ hour, minute, signupCount, alreadySent = false }) {
  if (alreadySent) return null;
  if (hour !== SIGNUP_STATUS_HOUR || minute !== SIGNUP_STATUS_MINUTE) return null;

  const body = signupCount < LOW_SIGNUP_MINIMUM
    ? `현재 신청자는 총 ${signupCount}명입니다. 오전 9시 30분까지 신청자가 5명 이상 모이지 않으면 오늘 요가 수업이 취소될 수 있어요. 참여 가능하신 분은 지금 신청해 주세요!`
    : `현재 신청자는 총 ${signupCount}명입니다. 오늘도 즐거운 요가 시간 보내세요!`;

  return {
    title: '🧘 오늘 요가 신청 현황',
    body,
    url: '/'
  };
}

module.exports = {
  LOW_SIGNUP_MINIMUM,
  SIGNUP_STATUS_HOUR,
  SIGNUP_STATUS_MINUTE,
  buildSignupStatusNotification
};
