(function () {
  'use strict';

  // 좌석 구매하기 배너 클릭 시 이동할 URL (확정되면 여기만 바꾸면 됨)
  var SEAT_BUY_URL = 'javascript:;';

  var banner = document.getElementById('seatBuyLink');
  if (banner) banner.setAttribute('href', SEAT_BUY_URL);

  // 예약번호 입력 : 영문 대문자 + 숫자만, 최대 7자
  var input = document.getElementById('rsvNo');
  if (!input) return;

  var composing = false;

  function sanitize() {
    var v = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
    if (v !== input.value) input.value = v;
  }

  input.addEventListener('compositionstart', function () { composing = true; });
  input.addEventListener('compositionend', function () { composing = false; sanitize(); });
  input.addEventListener('input', function () { if (!composing) sanitize(); });
  input.addEventListener('blur', sanitize);
})();
