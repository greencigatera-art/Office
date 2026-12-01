# 보카로 오피스 · 지연 님 비서실

지연 님의 비서실 한 화면 — 아카보사 숍, 모델·독이어드 매거진, 루틴과 정기 감시를 모아 둔 페이지입니다.

- **열기: https://greencigatera-art.github.io/Office/**
- **앱처럼 설치**: 안드로이드 크롬 → 주소 열고 우측 상단 ⋮ → "앱 설치"(또는 홈 화면에 추가)
- **아이폰**: 사파리에서 위 주소를 연 뒤 공유 → "홈 화면에 추가"

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 본체(일러스트·아바타·아이콘 data URI 내장, 단독으로도 열림) |
| `manifest.webmanifest` | PWA 매니페스트 (`name`/`short_name` = 보카로 오피스, `display` standalone) |
| `icon-192.png`, `icon-512.png` | 앱 아이콘 (하츄네 미쿠 SD 치비 · 별밤 배경) |
| `icon-maskable-512.png` | 안드로이드 마스커블 아이콘 |
| `apple-touch-icon.png`, `favicon.png` | iOS 홈 화면·탭 아이콘 |

## 배포 구조

- GitHub Pages 게시 소스: **`gh-pages` 브랜치 / root** (`main`에도 같은 내용이 있습니다)
- Pages가 `gh-pages` 브랜치 푸시로 켜져 있어서, 이후 내용을 고칠 때도 **`gh-pages`에 올라가야 사이트에 반영**됩니다.
- 배포 명령(작업 환경): `bash pickle-office/deploy/deploy.sh` — `pickle-office/deploy/`의 파일을 두 브랜치에 함께 올립니다.
- 원본 빌드: `python3 pickle-office/build.py` (`office.template.html` + `assets/` → `pickle-office/pickle-office.html`, `manifest.webmanifest`) → `pickle-office/deploy/`로 복사.
