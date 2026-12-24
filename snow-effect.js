/*!
 * ab-snow-effect.js — 아카이브 보사 하우스 자사몰 눈 효과
 * 전국 주요 지역(14곳) 중 한 곳이라도 눈이 오거나 크리스마스 기간(12/24~25)일 때
 * 도트 눈송이 + 동그란 픽셀 눈을 내립니다.
 * 크리스마스 기간(2026-12-24 00:00 ~ 2026-12-25 23:59:59.999 KST)에는 날씨와 무관하게 강제 표시
 * 미리보기: ?ab_snow=1 로 날씨와 무관하게 강제 표시
 * v20261224xmas
 */
(function () {
  "use strict";

  if (window.__abSnowEffectLoaded) return;
  window.__abSnowEffectLoaded = true;

  /* ---------- 설정 ---------- */
  var KR_CITIES = [
    { name: "서울", lat: 37.5665, lon: 126.9780 },
    { name: "인천", lat: 37.4563, lon: 126.7052 },
    { name: "수원", lat: 37.2636, lon: 127.0286 },
    { name: "춘천", lat: 37.8813, lon: 127.7298 },
    { name: "강릉", lat: 37.7519, lon: 128.8761 },
    { name: "아산", lat: 36.7898, lon: 127.0018 },
    { name: "청주", lat: 36.6424, lon: 127.4890 },
    { name: "대전", lat: 36.3504, lon: 127.3845 },
    { name: "전주", lat: 35.8242, lon: 127.1480 },
    { name: "광주", lat: 35.1595, lon: 126.8526 },
    { name: "대구", lat: 35.8714, lon: 128.6014 },
    { name: "울산", lat: 35.5384, lon: 129.3114 },
    { name: "부산", lat: 35.1796, lon: 129.0756 },
    { name: "제주", lat: 33.4996, lon: 126.5312 }
  ];
  var WEATHER_URL =
    "https://api.open-meteo.com/v1/forecast?latitude=" +
    KR_CITIES.map(function (c) { return c.lat; }).join(",") +
    "&longitude=" +
    KR_CITIES.map(function (c) { return c.lon; }).join(",") +
    "&current=weather_code";
  var CACHE_KEY = "ab_kr_weather_v1";
  var CACHE_MS = 1800000; /* 30분 */
  var SNOW_CODES = [71, 73, 75, 77, 85, 86];
  var XMAS_START = Date.parse("2026-12-24T00:00:00+09:00");
  var XMAS_END = Date.parse("2026-12-25T23:59:59.999+09:00");

  /* ---------- 스프라이트 (미리보기와 동일) ---------- */
  var FLAKE_GRID = [
    ".............#..#..#.............",
    ".............##.#.##.............",
    ".............#######.............",
    ".......#.......###.......#.......",
    ".....#.#.....##.#.##.....#.#.....",
    "....####.....#######.....####....",
    ".....###..##.#######.##..###.....",
    "...######.##...###...##.######...",
    ".......#####....#....#####.......",
    "........####....#....####........",
    "......######....#....######......",
    "......#######...#...#######......",
    "...........###..#..###...........",
    "###.###.....###.#.###.....###.###",
    ".##.###......#######......###.##.",
    "..##.###......#####......###.##..",
    "#################################",
    "..##.###......#####......###.##..",
    ".##.###......#######......###.##.",
    "###.###.....###.#.###.....###.###",
    "...........###..#..###...........",
    "......#######...#...#######......",
    "......######....#....######......",
    "........####....#....####........",
    ".......#####....#....#####.......",
    "...######.##...###...##.######...",
    ".....###..##.#######.##..###.....",
    "....####.....#######.....####....",
    ".....#.#.....##.#.##.....#.#.....",
    ".......#.......###.......#.......",
    ".............#######.............",
    ".............##.#.##.............",
    ".............#..#..#............."
  ];

  var ROUND_8 = [
    "..####..",
    ".######.",
    "########",
    "########",
    "########",
    "########",
    ".######.",
    "..####.."
  ];

  var ROUND_5 = [
    ".###.",
    "#####",
    "#####",
    "#####",
    ".###."
  ];

  function makeSprite(grid, color) {
    var c = document.createElement("canvas");
    var n = grid.length;
    c.width = n;
    c.height = n;
    var g = c.getContext("2d");
    g.fillStyle = color;
    for (var r = 0; r < n; r++) {
      for (var col = 0; col < grid[r].length; col++) {
        if (grid[r][col] === "#") g.fillRect(col, r, 1, 1);
      }
    }
    return c;
  }

  /* ---------- 날씨 확인 ---------- */
  function forced() {
    try {
      var q = new URLSearchParams(window.location.search);
      return q.get("ab_snow") === "1";
    } catch (e) {
      return /[?&]ab_snow=1(&|$)/.test(window.location.search || "");
    }
  }

  function isChristmas() {
    var now = Date.now();
    return now >= XMAS_START && now <= XMAS_END;
  }

  function isSnowCode(code) {
    for (var i = 0; i < SNOW_CODES.length; i++) {
      if (SNOW_CODES[i] === code) return true;
    }
    return false;
  }

  function anySnow(data) {
    var items = Array.isArray(data) ? data : [data];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var code = item && item.current ? Number(item.current.weather_code) : NaN;
      if (!isNaN(code) && isSnowCode(code)) return true;
    }
    return false;
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || typeof o.t !== "number" || typeof o.snow !== "boolean") return null;
      if (Date.now() - o.t > CACHE_MS) return null;
      return o.snow;
    } catch (e) {
      return null;
    }
  }

  function writeCache(snow) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ snow: snow, t: Date.now() }));
    } catch (e) {
      /* 저장소를 못 쓰면 매번 조회 */
    }
  }

  function fetchWeatherSnow() {
    var cached = readCache();
    if (cached !== null) return Promise.resolve(cached);

    return fetch(WEATHER_URL, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("weather " + res.status);
        return res.json();
      })
      .then(function (data) {
        var items = Array.isArray(data) ? data : [data];
        var valid = 0;
        for (var i = 0; i < items.length; i++) {
          var item = items[i];
          var code = item && item.current ? Number(item.current.weather_code) : NaN;
          if (!isNaN(code)) valid++;
        }
        if (!valid) throw new Error("no weather_code");
        var snow = anySnow(data);
        writeCache(snow);
        return snow;
      })
      .catch(function () {
        return null;
      });
  }

  /* ---------- 눈 효과 ---------- */
  function start() {
    if (document.getElementById("ab-snow-canvas")) return;

    var canvas = document.createElement("canvas");
    canvas.id = "ab-snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990;image-rendering:pixelated;image-rendering:-moz-crisp-edges;image-rendering:crisp-edges;";
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx || !ctx.drawImage) {
      canvas.parentNode && canvas.parentNode.removeChild(canvas);
      return;
    }

    var flakeSprites = [
      makeSprite(FLAKE_GRID, "#81C7E9"),
      makeSprite(FLAKE_GRID, "#9ED7F2")
    ];
    var dotSprites = [
      makeSprite(ROUND_8, "#81C7E9"),
      makeSprite(ROUND_8, "#AEE0F7"),
      makeSprite(ROUND_5, "#9BD6F3"),
      makeSprite(ROUND_5, "#CBEBFA")
    ];

    var W = 0,
      H = 0,
      dpr = 1,
      particles = [],
      running = true,
      rafId = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth || document.documentElement.clientWidth || 0;
      H = window.innerHeight || document.documentElement.clientHeight || 0;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }

    function targetCount() {
      return Math.max(24, Math.min(60, Math.floor((W * H) / 14000)));
    }

    function spawn(randomY) {
      var isFlake = Math.random() < 0.36;
      var sprite = isFlake
        ? flakeSprites[Math.floor(Math.random() * flakeSprites.length)]
        : dotSprites[Math.floor(Math.random() * dotSprites.length)];
      var size = isFlake ? 15 + Math.floor(Math.random() * 12) : 6 + Math.floor(Math.random() * 6);
      return {
        x: Math.random() * W,
        y: randomY ? Math.random() * H : -size - Math.random() * 40,
        size: size,
        vy: isFlake ? 0.45 + Math.random() * 0.55 : 0.65 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        sway: isFlake ? 0.35 + Math.random() * 0.4 : 0.2 + Math.random() * 0.3,
        alpha: isFlake ? 0.78 + Math.random() * 0.22 : 0.65 + Math.random() * 0.35,
        sprite: sprite
      };
    }

    function syncCount() {
      var want = targetCount();
      while (particles.length < want) particles.push(spawn(true));
      if (particles.length > want) particles.length = want;
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.phase += 0.018;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * p.sway;
        if (p.y > H + p.size) {
          particles[i] = spawn(false);
          continue;
        }
        if (p.x < -p.size) p.x = W + p.size;
        if (p.x > W + p.size) p.x = -p.size;
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(p.sprite, Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    syncCount();

    window.addEventListener("resize", function () {
      resize();
      syncCount();
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        running = false;
        if (rafId) window.cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    });

    rafId = window.requestAnimationFrame(tick);
  }

  function boot() {
    if (forced() || isChristmas()) {
      start();
      return;
    }
    fetchWeatherSnow().then(function (snow) {
      if (snow === true) start();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
