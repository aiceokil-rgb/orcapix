/* [iOS 1212] 앱 안 브라우저(QR 읽기 앱·인스타·페북 등 WKWebView) 도우미 — 손님·공개·업체 찾기 페이지가 씀(업체 앱은 app.js 안에 같은 것).
 * 1 새 창 링크(target=_blank)는 그런 브라우저에서 아무 일도 안 일어남 → 같은 탭으로 엶.
 * 2 복사: clipboard → 아이폰용 선택 복사 → 둘 다 안 되면 false(부른 쪽이 글을 골라 두고 "길게 눌러 복사" 안내).
 * 홈 화면 앱·사파리·크롬에서는 아무것도 바꾸지 않음. */
(function () {
  var u = navigator.userAgent || '', on = false;
  try {
    var sa = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    var ios = /iPhone|iPad|iPod/.test(u) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!sa) on = ios ? (!/Safari\//.test(u) || /GSA\/|FBAN|FBAV|FB_IAB|Instagram|Line\/|OPiOS|KAKAOTALK|musical_ly|TikTok/.test(u))
      : (/Android/i.test(u) && /; wv\)|FBAN|FBAV|FB_IAB|Instagram|Line\/|KAKAOTALK|musical_ly|TikTok/.test(u));
  } catch (e) { on = false; }
  function oldCopy(v) {
    var ta = document.createElement('textarea'); ta.value = v; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; document.body.appendChild(ta);
    ta.contentEditable = 'true'; ta.readOnly = false; ta.focus();
    try { var r = document.createRange(); r.selectNodeContents(ta); var s = getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) { /* nada */ }
    ta.setSelectionRange(0, v.length); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); return ok;
  }
  function copy(v) {
    var p = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(v) : Promise.reject(new Error('no clipboard'));
    return p.then(function () { return true; }, function () { return oldCopy(v); });
  }
  function open(href) { if (on) location.href = href; else { var w = null; try { w = window.open(href, '_blank'); } catch (e) { /* nada */ } if (!w) location.href = href; } }
  if (on) document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    var a = e.target.closest && e.target.closest('a[target=_blank]'); if (!a) return;
    var h = a.getAttribute('href') || ''; if (!/^(https?:|mailto:|tel:|\.|\/)/.test(h)) return;
    e.preventDefault(); location.href = a.href;
  });
  window.InApp = { on: on, copy: copy, open: open };
})();
