/* M2.20 (1205) — 글 모양 손질: 앱·손님 페이지·공개 페이지가 같이 씀(공용 후보).
 * 1) 끊기면 안 되는 덩어리를 <span class="nw">(white-space:nowrap)로 묶는다 — 글자는 그대로(innerText·시험 문구 안 바뀜).
 *    금액 "R$ 29,25" · 날짜 "2026. 12. 04." "12. 07." "05/12/2026" · 시각 "오후 08:48" · 번호 "nº 0036" "번호 0030"
 *    · 점으로 잇는 줄의 "앞 낱말 ·"(점이 다음 줄 맨 앞으로 떨어지지 않게).
 * 2) 버튼·칩·배지 글이 칸보다 길면 글자를 1px 씩 줄여 한 줄에 맞춘다(12px 까지). 두 줄로 깨지지 않게 하는 마지막 그물.
 * 화면이 바뀔 때마다(MutationObserver) 새로 붙은 곳만 본다. */
(function (root) {
  'use strict';
  var RE = new RegExp([
    'R\\$\\s?-?[\\d.]+,\\d{2}',                                        // 금액
    '\\d{4}\\.\\s?\\d{1,2}\\.\\s?\\d{1,2}\\.?',                        // 2026. 12. 04.
    '\\d{1,2}\\.\\s\\d{1,2}\\.',                                       // 12. 07.
    '\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?',                                 // 05/12/2026
    '(?:오전|오후|上午|下午)\\s?\\d{1,2}:\\d{2}',                      // 오후 08:48
    '\\d{1,2}:\\d{2}(?:\\s?[AaPp]\\.?[Mm]\\.?)?',                       // 20:48 · 8:48 PM
    '(?:nº|n°|N°|No\\.|번호|编号|第)\\s?\\d+',                          // 번호
    '[\\uAC00-\\uD7A3]+(?:·[\\uAC00-\\uD7A3]+)+(?:\\s·(?=\\s))?',     // 케이크·디저트(가운뎃점으로 붙은 한 낱말)
    '[^\\s·]+\\s·(?=\\s)'                                              // "앞 낱말 ·"
  ].join('|'), 'g');
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|svg|SVG|CANVAS)$/;
  function wrapText(n) {
    var s = n.data; if (!s || s.length < 3 || !/\d|·/.test(s)) return;
    var p = n.parentNode; if (!p || p.nodeType !== 1 || SKIP.test(p.nodeName) || (p.classList && p.classList.contains('nw')) || p.nodeName === 'X-NW' || p.isContentEditable) return;
    RE.lastIndex = 0; var m, last = 0, frag = null;
    while ((m = RE.exec(s))) {
      if (m[0] === s && p.childNodes.length === 1 && p.children.length === 0 && /^(SPAN|B|SMALL|STRONG)$/.test(p.nodeName)) { p.classList.add('nw'); return; } // 덩어리 하나뿐이면 그 칸을 묶음
      frag = frag || document.createDocumentFragment();
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var sp = document.createElement('x-nw'); sp.textContent = m[0]; frag.appendChild(sp);
      last = m.index + m[0].length;
    }
    if (!frag) return;
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    // flex·grid 칸 안에서는 조각마다 따로 칸이 되어 띄어쓰기가 사라지므로, 한 span 으로 감싸 한 덩어리로 둔다
    var d = getComputedStyle(p).display;
    if (/flex|grid/.test(d)) { var box = document.createElement('x-nb'); box.appendChild(frag); frag = box; }
    p.replaceChild(frag, n);
  }
  function wrap(el) {
    if (!el) return;
    if (el.nodeType === 3) return wrapText(el);
    if (el.nodeType !== 1 || SKIP.test(el.nodeName)) return;
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(wrapText);
  }
  // ---- 버튼 글 맞추기 ----
  var FIT = '.seg button,.btn,.pill,.chip-s,.lchip,.pop-chip,.news-b,.fair-b,.fd-b,.link,.dk-btn,.dk-p,.dk-s';
  function fit(scope) {
    var els = (scope && scope.querySelectorAll ? scope : document).querySelectorAll(FIT);
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (!e.offsetWidth) continue;
      if (e.dataset.fit) { e.style.fontSize = ''; delete e.dataset.fit; }
      if (e.scrollWidth <= e.clientWidth + 1) continue;
      var fs = parseFloat(getComputedStyle(e).fontSize) || 15, k = 0;
      while (e.scrollWidth > e.clientWidth + 1 && fs > 12 && k++ < 8) { fs -= 1; e.style.fontSize = fs + 'px'; }
      e.dataset.fit = '1';
    }
  }
  var raf = 0, pend = [];
  function later(el) { pend.push(el); if (!raf) raf = requestAnimationFrame(run); }
  function run() { raf = 0; var l = pend; pend = []; obs.disconnect(); try { l.forEach(wrap); fit(document); } finally { start(); } }
  var obs = new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) later(ms[i].addedNodes[j]); });
  function start() { if (document.body) obs.observe(document.body, { childList: true, subtree: true }); }
  function boot() { start(); later(document.body); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { fit(document); }, 150); });
  root.Typo = { wrap: wrap, fit: fit };
})(this);
