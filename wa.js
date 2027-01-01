/* [KIL 0101] 안드로이드에서 WhatsApp 열기 — 일반·Business 어느 쪽만 있어도.
 * wa.me 는 삼성 인터넷 등에서 Business 로 안 넘어가고 "WhatsApp 내려받기" 웹페이지가 뜸(회사폰 실측).
 * whatsapp:// 주소는 두 앱이 다 받으므로 intent 로 부르고, 둘 다 없으면 원래 wa.me 쪽으로 감.
 * 안드로이드가 아니거나 앱 안 브라우저(인스타·QR 앱 등)면 아무것도 안 바꿈. */
(function () {
  var u = navigator.userAgent || '';
  var on = /Android/i.test(u) && !/; wv\)|FBAN|FBAV|FB_IAB|Instagram|Line\/|KAKAOTALK|musical_ly|TikTok/.test(u);
  /** 'https://wa.me/55…?text=…' → intent 주소. 바꿀 것이 아니면 그대로 */
  function intent(url) {
    if (!on) return url;
    var m = /^https:\/\/(?:wa\.me\/(\d*)|api\.whatsapp\.com\/send\/?)(?:\?([^#]*))?$/i.exec(url || '');
    if (!m) return url;
    var q = m[2] || '', phone = m[1] || (/(?:^|&)phone=(\d+)/.exec(q) || [])[1] || '', text = (/(?:^|&)text=([^&]*)/.exec(q) || [])[1] || '';
    if (!phone && !text) return url;
    var p = [];
    if (phone) p.push('phone=' + phone);
    if (text) p.push('text=' + text);
    return 'intent://send?' + p.join('&') + '#Intent;scheme=whatsapp;S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
  }
  /** intent 로 염. stuck(intent): 1.8초 뒤에도 이 화면 그대로면 부름(브라우저가 "누른 지 오래됨"으로 막은 때) */
  function open(url, stuck) {
    var t = intent(url);
    if (t === url) return false;
    var left = false, mark = function () { left = true; };
    window.addEventListener('blur', mark); window.addEventListener('pagehide', mark); document.addEventListener('visibilitychange', mark);
    location.href = t;
    setTimeout(function () {
      window.removeEventListener('blur', mark); window.removeEventListener('pagehide', mark); document.removeEventListener('visibilitychange', mark);
      if (stuck && !left && document.visibilityState === 'visible') stuck(t);
    }, 1800);
    return true;
  }
  // 손으로 누르는 wa.me 링크(공개 페이지·kit 의 알리기/의견 단추)
  if (on) document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]'); if (!a) return;
    if (open(a.href)) e.preventDefault();
  }, true);
  window.WA = { on: on, intent: intent, open: open };
})();
