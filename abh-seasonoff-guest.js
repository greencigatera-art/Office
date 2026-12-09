/* abh-seasonoff-guest.js — 아카이브보사하우스 SEASON OFF 30% 비회원 안내 (2026-12-05)
   1) 상품상세의 'BLACK FRIDAY' 표시문구를 'SEASON OFF'로 바꾼다(전체 사용자).
   2) 비회원(게스트)에게 SEASON OFF 30% 상품의 로그인 안내를 띄운다.
      - 목록/카테고리/검색/메인 진열: 상품 카드 가격 아래 짧은 태그
      - 상품 상세: 가격표 아래 로그인 안내 박스 + 로그인 링크
   회원에게는 아무것도 추가하지 않는다(서버가 이미 30% 할인가를 내려줌). */
(function () {
  "use strict";

  /* Season Off (cate_no=151) 318개 상품번호 — 2026-12-05 가을·겨울 상품 19개 제외 후 카테고리 전체 페이지 기준 */
  var MEMBERS = [39,44,45,69,127,129,130,136,150,163,180,181,229,230,231,237,272,273,277,278,279,280,319,320,324,325,326,328,329,331,344,346,348,352,353,362,363,366,387,390,391,397,402,420,421,425,428,429,430,453,454,455,456,457,458,459,460,461,470,471,498,518,520,529,531,532,533,534,535,536,537,538,539,540,541,542,543,551,552,554,555,556,557,562,563,565,566,567,568,569,571,572,573,577,578,579,580,581,582,583,593,594,595,599,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,660,661,662,663,679,680,683,684,685,686,687,688,690,692,693,694,696,700,701,702,706,707,708,709,710,714,715,717,719,720,721,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,745,746,747,749,750,751,753,754,755,756,757,758,759,760,761,762,767,768,769,770,771,772,773,776,781,783,785,786,844,845,846,847,848,849,850,851,852,853,854,857,858,862,863,864,865,866,868,869,886,887,888,889,892,893,894,895,896,898,899,900,901,902,903,904,906,907,909,910,911,912,913,914,915,916,917,923,924,925,926,932,933,934,935,936,937,938,959,961,962,963,964,965,966,967,968,969,985,987,988,1003,1004,1005,1006,1007,1009,1010,1011,1012,1014,1016,1017,1018,1019,1020,1021,1022,1024,1027,1034,1035,1036,1037,1066,1067,1068,1069,1070,1071,1072,1087,1089,1115,1117,1129,1176,1183,1184,1189,1190,1191,1192,1204,1207];
  var IN = {};
  for (var i = 0; i < MEMBERS.length; i++) IN[MEMBERS[i]] = 1;

  var LOGIN_PATH = "/member/login.html";

  function isGuest() {
    if (document.querySelector(".xans-layout-statelogon")) return false;
    return !!document.querySelector(".xans-layout-statelogoff");
  }

  function productNo(li) {
    var m = /anchorBoxId_(\d+)/.exec(li.id || "");
    return m ? parseInt(m[1], 10) : 0;
  }

  function loginHref() {
    var back = location.pathname + location.search;
    return LOGIN_PATH + "?returnUrl=" + encodeURIComponent(back);
  }

  function won(text) {
    var m = /([\d,]+)\s*원/.exec(text || "");
    return m ? parseInt(m[1].replace(/,/g, ""), 10) : 0;
  }

  /* 화면에 내려온 실제 결제가(ec-data-price)가 판매가보다 낮으면
     이미 회원 할인이 적용된 화면이다 → 안내를 붙이지 않는다. */
  function alreadyDiscounted(container, orgText) {
    var eff = parseInt(String(container.getAttribute("ec-data-price") || "").replace(/,/g, ""), 10);
    var org = won(orgText);
    if (!eff || !org) return false;
    return eff < org;
  }

  /* ---- 1) 'BLACK FRIDAY' → 'SEASON OFF' (모든 사용자, 가격 표시 자리만) ---- */
  function fixLabel(scope) {
    var nodes = (scope || document).querySelectorAll("#span_product_price_sale span, .spec span");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.children.length === 0 && /^BLACK\s*FRIDAY$/i.test(n.textContent.trim())) {
        n.textContent = "SEASON OFF";
      }
    }
  }

  /* ---- 2) 상품 카드(목록·카테고리·검색·메인) 짧은 안내 태그 ---- */
  var TAG_CLASS = "abh-so-tag";

  function tagList() {
    var items = document.querySelectorAll('li[id^="anchorBoxId_"]');
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      var no = productNo(li);
      if (!no || !IN[no]) continue;
      if (li.querySelector("." + TAG_CLASS)) continue;
      var desc = li.querySelector(".description") || li.querySelector(".prdList__item > .description") || li;
      var spec = desc.querySelector("ul.spec") || desc.querySelector(".spec");
      if (spec && alreadyDiscounted(desc, spec.textContent)) continue;
      var tag = document.createElement("span");
      tag.className = TAG_CLASS;
      tag.innerHTML = "\uD83D\uDD12 로그인 시 30% 세일가";
      if (spec && spec.parentNode) {
        spec.parentNode.insertBefore(tag, spec.nextSibling);
      } else {
        desc.appendChild(tag);
      }
    }
  }

  /* ---- 상품 상세가 '지금 실제 SEASON OFF 할인 화면'인지 판정 ----
     아래 3가지를 모두 만족할 때만 true다. 하나라도 아니면 이 스크립트는
     가격을 손대지 않는다(신상·일반 상품, 품절, 할인 미적용).
       1) 상품번호가 Season Off 목록(IN)에 있거나 cate_no=151 경로로 들어옴
       2) 할인판매가(#span_product_price_sale)에 숫자가 실제로 내려옴
       3) 품절(.sub_sold)이 화면에 노출되지 않음 */
  function detailProductNo() {
    var no = 0;
    var input = document.querySelector('input[name="product_no"]');
    if (input && input.value) no = parseInt(input.value, 10) || 0;
    if (!no) {
      var m = /\/product\/[^\/]*\/(\d+)/.exec(location.pathname);
      if (m) no = parseInt(m[1], 10);
    }
    return no;
  }

  function seasonSaleActive() {
    var detail = document.querySelector(".xans-product-detail");
    if (!detail) return false;

    var no = detailProductNo();
    if (!no) return false;

    // Season Off 상품이면 표시 (카테고리 경로로 들어온 경우도 포함)
    var inSeason = !!IN[no] || /\/category\/[^\/]*\/151\//.test(location.pathname);
    if (!inSeason) return false;

    // 할인판매가가 실제로 내려온 경우에만 (품절/미적용 상품 제외)
    var sale = document.getElementById("span_product_price_sale");
    if (!sale || !/\d/.test(sale.textContent)) return false;
    var subSold = detail.querySelector(".action_button .sub_sold");
    if (subSold && subSold.offsetParent !== null && window.getComputedStyle(subSold).display !== "none") return false;

    return true;
  }

  /* ---- 3) 상품 상세 안내 박스 ---- */
  function detailNotice() {
    var detail = document.querySelector(".xans-product-detail");
    if (!detail || document.getElementById("abh-so-notice")) return;
    if (!seasonSaleActive()) return;

    // 회원에게는 서버가 이미 세일가를 적용해 내려준다 → 안내를 붙이지 않는다
    var info = document.getElementById("ec-product-price-info");
    var orgEl = document.getElementById("span_product_price_text");
    if (info && orgEl && alreadyDiscounted(info, orgEl.textContent)) return;

    var box = document.createElement("div");
    box.id = "abh-so-notice";
    box.innerHTML =
      '<span class="abh-so-badge">SEASON OFF 30%</span>' +
      '<p class="abh-so-msg"><b>로그인</b>하시면 이 <b>SEASON OFF 30% 세일가</b>로 구매하실 수 있어요</p>' +
      '<a class="abh-so-btn" href="' + loginHref() + '">로그인하고 세일가로 보기 →</a>' +
      '<p class="abh-so-sub">비회원은 정가로 결제됩니다</p>';

    var anchor = detail.querySelector(".xans-product-detaildesign") ||
                 detail.querySelector(".detailArea") || detail;
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }

  /* ---- 4) 판매가 취소선 (상세, 설정 저장이 안 되는 항목 보정) ----
     실제 Season Off 할인 상품에만 긋는다. 그 밖의 상품(신상 27건 등)의
     판매가에는 절대 취소선을 남기지 않는다. */
  function strikeOriginal() {
    var org = document.getElementById("span_product_price_text");
    if (!org) return;

    if (!seasonSaleActive()) {
      // 이 스크립트가 그었던 취소선만 되돌린다(사이트 자체 스타일은 건드리지 않음)
      if (org.getAttribute("data-abh-so-struck") === "1") {
        org.style.textDecoration = "";
        org.removeAttribute("data-abh-so-struck");
      }
      return;
    }

    // 실제 할인 화면이면 정가(#span_product_price_text)에 취소선을 긋고 표시해 둔다
    org.style.textDecoration = "line-through";
    org.setAttribute("data-abh-so-struck", "1");
  }

  /* ---- 스타일 ---- */
  var css =
    ".abh-so-tag{display:block;margin:3px 0 0;font-size:10.5px;line-height:1.4;font-weight:700;color:#E4177A!important;letter-spacing:-.2px;word-break:keep-all}" +
    "#abh-so-notice{margin:14px 0 6px;padding:18px 18px 16px;background:#EDFBF5;border:2px solid #7AE2C5;border-radius:16px;text-align:center;font-family:'Apple SD Gothic Neo','Malgun Gothic',sans-serif}" +
    "#abh-so-notice .abh-so-badge{display:inline-block;font-family:'Courier New',monospace;font-size:9.5px;letter-spacing:.14em;color:#0D936C!important;background:#fff;border:1px solid #A8F3D8;border-radius:999px;padding:4px 11px}" +
    "#abh-so-notice .abh-so-msg{margin:10px 0 13px;font-size:14px;line-height:1.6;font-weight:500;color:#2C4A2E!important;word-break:keep-all}" +
    "#abh-so-notice .abh-so-msg b{color:#E4177A!important;font-weight:700}" +
    "#abh-so-notice .abh-so-btn{display:inline-block;background:#FF4D9A!important;border-radius:11px;color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:13.5px;font-weight:700;line-height:1.35;padding:12px 22px;text-decoration:none!important;box-shadow:0 3px 0 #E4177A;word-break:keep-all}" +
    "#abh-so-notice .abh-so-sub{margin:9px 0 0;font-size:10.5px;color:#96AEA0!important}" +
    "@media all and (max-width:767px){#abh-so-notice{margin:12px 0 4px;padding:15px 12px 13px}#abh-so-notice .abh-so-msg{font-size:13px}#abh-so-notice .abh-so-btn{display:block;font-size:13px;padding:11px 14px}}";

  /* ---- 실행 ---- */
  function build(root) {
    try { fixLabel(root); } catch (e) {}
    var guest = isGuest();
    if (!guest) return;
    try { tagList(); } catch (e) {}
    try { detailNotice(); } catch (e) {}
    try { strikeOriginal(); } catch (e) {}
  }

  function start() {
    if (!document.getElementById("abh-so-style")) {
      var st = document.createElement("style");
      st.id = "abh-so-style";
      st.appendChild(document.createTextNode(css));
      (document.head || document.documentElement).appendChild(st);
    }
    build(document);
    // 동적으로 그려지는 목록(더보기·슬라이드) 대응
    var t = null;
    try {
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(function () { build(document); }, 250);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

/* ── 브랜드 순위 탭 줄: 모바일에서 손가락으로 밀어 넘기기 (2026-12-10) ──
   iOS 인앱 브라우저에서 .bsh-tabbar 의 overflow-x 스크롤이 먹지 않는 경우가 있어,
   가로 방향 드래그를 직접 감지해 scrollLeft 를 움직인다. 세로 스크롤은 건드리지 않고,
   실제로 끌었을 때만 뒤따르는 click 을 막아 탭 선택이 엉뚱하게 바뀌지 않게 한다. */
(function () {
  "use strict";
  function bind(bar) {
    if (!bar || bar.__abDragBound) return;
    bar.__abDragBound = 1;
    var sx = 0, sy = 0, sl = 0, locked = null, moved = false;
    bar.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      sl = bar.scrollLeft; locked = null; moved = false;
    }, { passive: true });
    bar.addEventListener("touchmove", function (e) {
      if (e.touches.length !== 1) return;
      var x = e.touches[0].clientX, y = e.touches[0].clientY;
      var dx = x - sx, dy = y - sy;
      if (locked === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }
      if (locked !== "x") return;
      if (e.cancelable) e.preventDefault();
      if (Math.abs(dx) > 8) moved = true;
      bar.scrollLeft = sl - dx;
    }, { passive: false });
    bar.addEventListener("touchend", function () {
      if (moved) {
        bar.__abNoClick = true;
        setTimeout(function () { bar.__abNoClick = false; }, 350);
      }
      locked = null; moved = false;
    }, { passive: true });
    bar.addEventListener("touchcancel", function () { locked = null; moved = false; }, { passive: true });
    bar.addEventListener("click", function (e) {
      if (bar.__abNoClick) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  function scan() {
    var bars = document.querySelectorAll(".bsh-tabbar");
    for (var i = 0; i < bars.length; i++) bind(bars[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
  else scan();
  setTimeout(scan, 1200);
  setTimeout(scan, 4000);
})();
