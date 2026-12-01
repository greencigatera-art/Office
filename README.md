# Pickle Office · 지연 님 비서실

지연 님의 피클 비서실 한 화면 — 아카보사 숍, 모델·독이어드 매거진, 루틴과 정기 감시를 모아 둔 페이지입니다.

- **열기: https://greencigatera-art.github.io/Office/**
- 아이폰 홈 화면 추가: 사파리에서 위 주소를 연 뒤 공유 → "홈 화면에 추가"
- `index.html` 하나로 동작합니다(일러스트·매니페스트 내장). `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `favicon.png`는 홈 화면·파비콘용 파일입니다.

## 배포 구조

- GitHub Pages 게시 소스: **`gh-pages` 브랜치 / root** (`main`에도 같은 내용이 있습니다)
- 이 저장소에 Pages를 켜 둔 것이 `gh-pages` 브랜치 푸시라서, 이후 내용을 고칠 때도 **`gh-pages`에 올라가야 사이트에 반영**됩니다.
- 배포 명령(작업 환경): `bash pickle-office/deploy/deploy.sh` — `pickle-office/deploy/index.html`과 아이콘을 두 브랜치에 함께 올립니다.
- 원본 빌드: `python3 pickle-office/build.py` (`office.template.html` + `assets/` → `pickle-office/pickle-office.html`) → `pickle-office/deploy/index.html`로 복사.
