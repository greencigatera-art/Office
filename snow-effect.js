/*!
 * ab-snow-effect.js — 아카이브 보사 하우스 자사몰 눈 효과
 * 서울 현재 날씨(Open-Meteo)가 눈일 때만 도트 눈송이 + 동그란 픽셀 눈을 내립니다.
 * 미리보기: ?ab_snow=1 로 날씨와 무관하게 강제 표시
 * v20261214
 */
(function () {
  "use strict";

  if (window.__abSnowEffectLoaded) return;
  window.__abSnowEffectLoaded = true;

  /* ---------- 설정 ---------- */
  var SEOUL_LAT = 37.5665;
  var SEOUL_LON = 126.978;
  var WEATHER_URL =
    "https://api.open-meteo.com/v1/forecast?latitude=" +
    SEOUL_LAT +
    "&longitude=" +
    SEOUL_LON +
    "&current=weather_code";
  var CACHE_KEY = "ab_seoul_weather_v1";
  var CACHE_MS = 1800000; /* 30분 */
  var SNOW_CODES = [71, 73, 75, 77, 85, 86];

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

  function isSnowCode(code) {
    for (var i = 0; i < SNOW_CODES.length; i++) {
      if (SNOW_CODES[i] === code) return true;
    }
    return false;
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || typeof o.t !== "number" || typeof o.code !== "number") return null;
      if (Date.now() - o.t > CACHE_MS) return null;
      return o.code;
    } catch (e) {
      return null;
    }
  }

  function writeCache(code) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ code: code, t: Date.now() }));
    } catch (e) {
      /* 저장소를 못 쓰면 매번 조회 */
    }
  }

  function fetchWeatherCode() {
    var cached = readCache();
    if (cached !== null) return Promise.resolve(cached);

    return fetch(WEATHER_URL, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("weather " + res.status);
        return res.json();
      })
      .then(function (data) {
        var code = data && data.current ? Number(data.current.weather_code) : NaN;
        if (isNaN(code)) throw new Error("no weather_code");
        writeCache(code);
        return code;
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
    if (forced()) {
      start();
      return;
    }
    fetchWeatherCode().then(function (code) {
      if (code !== null && isSnowCode(code)) start();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
