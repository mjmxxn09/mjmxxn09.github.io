# 미니게임

브라우저에서 바로 하는 미니게임 모음입니다. 빌드 과정 없이 HTML·CSS·JS 파일만으로 동작해요.

| 게임 | 내용 |
|---|---|
| 오목 | 컴퓨터와 대결 · 흑/백 선택 · 초급/중급/상급 · 무르기 · 힌트 |
| 오델로 | 컴퓨터와 대결 · 흑/백 선택 · 초급/중급/상급 · 무르기 · 힌트 · 패스 처리 |
| 지뢰찾기 | 초급 9×9 / 중급 16×16 / 상급 30×16 · 첫 칸 안전 · 깃발 모드 · 무르기 · 논리 힌트 · 최고 기록 |
| 틱택토 | 컴퓨터와 대결 · 흑/백 선택 · 초급/중급/상급(상급은 지지 않음) · 무르기 · 힌트 |
| 카드 짝 맞추기 | 초급 12장 / 중급 16장 / 상급 30장 · 시간·횟수 · 힌트 · 최고 기록 |
| 만칼라 | 컴퓨터와 대결 · 먼저/나중 선택 · 초급/중급/상급 · 칼라 규칙(한 번 더, 잡기) · 무르기 · 힌트 |
| 벽돌깨기 | 초급/중급/상급 · 스테이지 5개(이후 더 빠르게 반복) · 단단한 벽돌 · 아이템 7종 · 일시정지 · 난이도별 진행 저장(이어서 하기) · 최고 점수 |
| 블록 쌓기 | 떨어지는 블록 퍼즐 · 9×18 판 · 초급/중급/상급 · 다음 블록·보관·착지 그림자 · 키보드·터치 조작 · 진행 저장 · 최고 점수 |
| 2048 | 초급 5×5 / 중급 4×4 / 상급 3×3(목표 256) · 무르기 · 방향 힌트 · 진행 저장 · 최고 점수 |
| 스도쿠 | 답이 하나인 문제를 매번 새로 생성 · 초급/중급/상급 · 메모 · 겹침 표시 · 무르기 · 논리 힌트 · 진행 저장 · 최고 기록 |
| 동글 합치기 | 같은 공끼리 합쳐지는 물리 낙하 퍼즐 · 11단계 얼굴 공 · 통 너비로 난이도 · 다음 공 · 무르기 · 위치 힌트 · 진행 저장 · 최고 점수 |
| 노노그램 | 초급 5×5 / 중급 10×10 / 상급 15×15 그림 퍼즐 16개 + 무작위 퍼즐 · 칠하기/X 모드 · 끌어서 칠하기 · 무르기 · 힌트 |

전적과 최고 기록은 브라우저의 localStorage(`mg-` 로 시작하는 키)에 저장됩니다.

## 웹앱으로 설치하기

GitHub Pages처럼 `https` 주소에 올리면 휴대폰·컴퓨터에 앱처럼 설치할 수 있어요.

- **안드로이드(크롬)**: 목록 화면의 "앱으로 설치하기" 배너에서 설치를 누르거나, 크롬 메뉴 → 앱 설치
- **아이폰·아이패드(사파리)**: 아래쪽 공유 버튼 → 홈 화면에 추가
- **컴퓨터(크롬·엣지)**: 주소창 오른쪽의 설치 아이콘

설치하면 홈 화면 아이콘으로 열리고 주소창 없이 전체 화면으로 보여요. 한 번 열어 두면 인터넷이 없어도 할 수 있어요.

**업데이트**: 파일 내용을 고쳐서 올리면 다음 실행 때 자동으로 새 버전으로 바뀌어요. 게임 폴더처럼 파일을 새로 추가하거나 지웠다면 `sw.js`의 `GAMES` 목록과 `VERSION` 숫자(`mg-v1` → `mg-v2`)를 함께 고쳐 주세요.

## 폴더 구조

```
mini-games/
├─ index.html            # 게임 목록
├─ manifest.webmanifest  # 웹앱 설치 정보 (이름, 아이콘, 색)
├─ sw.js                 # 오프라인 저장 (서비스 워커)
├─ assets/
│  ├─ style.css          # 공통 스타일 (색, 버튼, 시작·결과 창)
│  ├─ common.js          # 공통 도우미 (돌 얼굴 SVG, 기록 저장, 선택 버튼, 웹앱 등록)
│  └─ icons/             # 앱 아이콘
├─ omok/index.html
├─ othello/index.html
├─ minesweeper/index.html
├─ tictactoe/index.html
├─ memory/index.html
├─ nonogram/index.html
├─ mancala/index.html
├─ breakout/index.html
├─ blocks/index.html
├─ 2048/index.html
├─ sudoku/index.html
└─ merge/index.html
```

## GitHub Pages에 올리기

**방법 1. 새 저장소로 올리기**

1. GitHub에서 새 저장소를 만듭니다 (예: `mini-games`).
2. 이 폴더 안의 파일을 저장소 맨 위에 올립니다.
   ```bash
   cd mini-games
   git init
   git add .
   git commit -m "미니게임 첫 버전"
   git branch -M main
   git remote add origin https://github.com/<아이디>/mini-games.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`, 브랜치를 `main` / `/ (root)`로 정하고 저장합니다.
4. 잠시 뒤 `https://<아이디>.github.io/mini-games/` 에서 열립니다.

**방법 2. 이미 있는 GitHub Pages 사이트(예: 블로그) 안에 넣기**

- 사이트 저장소에 `mini-games/` 폴더째로 넣으면 `https://<아이디>.github.io/mini-games/` 로 열립니다.
- Jekyll 사이트라면 이 파일들은 front matter가 없어서 가공 없이 그대로 복사됩니다.
- 블로그 메뉴에 링크를 걸려면 `/mini-games/` 주소를 쓰면 됩니다.

## 새 게임 추가하기

1. `새게임폴더/index.html`을 만들고 `<head>`에 `../assets/style.css`를, 본문 끝에 `../assets/common.js`를 넣습니다.
2. 맨 위에 `<a class="back" href="../index.html">← 목록</a>`을 넣으면 목록으로 돌아갈 수 있어요.
3. `<head>`에 다른 게임과 같은 `manifest`·아이콘 줄을 복사해 넣고, `sw.js`의 `GAMES` 목록에 폴더 이름을 더하고 `VERSION`을 올립니다.
4. `index.html`의 `.grid` 안에 카드(`<a class="card" href="새게임폴더/index.html">…</a>`)를 하나 추가합니다.
5. 대전 게임은 끝날 때 `MG.record('게임이름', 난이도, 'w' | 'l' | 'd')`를 부르면 전적이 저장됩니다.
