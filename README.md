# MACSTAY — 아이맥 단기·월간 렌탈 홈페이지

보유 중인 **2017년형 아이맥 A1418 21.5인치 5대(i5 7세대 · RAM 16GB · SSD 256GB · A급 리퍼)**를 즉시 대여 가능 모델로 안내하고, 전체 아이맥 라인업을 깔끔한 쇼핑몰 형태로 구성한 정적 웹사이트입니다.

## 파일 구조

```text
/Users/ryuniss/Documents/판매홈페이지/
├── index.html          # 메인 HTML (SEO 메타 태그 및 JSON-LD 포함)
├── css/
│   └── style.css       # 미니멀 에디토리얼 커머스 스타일시트
├── js/
│   ├── config.js       # 상호명, 연락처, 재고, 요금, 전체 카탈로그 데이터
│   └── app.js          # 필터, 상세/대체추천 모달, 요금표·FAQ 렌더링
├── assets/
│   └── images/         # 아이맥 스튜디오 이미지
├── .nojekyll            # GitHub Pages 정적 파일 그대로 서빙 설정
├── robots.txt          # 검색 엔진(네이버 Yeti 등) 크롤링 허용
├── sitemap.xml         # 사이트맵 템플릿
└── README.md
```

## 정보 수정 (`js/config.js`)

- **상호명 / 연락처 / 이메일 / 지역:** `SITE_CONFIG` 수정
- **보유 대수 및 요금:** `PRODUCTS`의 `imac-21-a1418-2017` 항목의 `stock`, `statusLabel`, `prices` 수정

---

## 대여 조건

- 반환형 보증금: 대당 100,000원, 정상 반납·검수 후 24시간 이내 반환.
- 본체·전원선만 제공, 키보드·마우스 대여 불가.
- 신분증 실물 확인 및 계약서 작성 필수. 사본 및 주민등록번호 미수집.
- `contract.html`: 브라우저 내 작성 및 인쇄/PDF 저장용 계약서 양식.

## GitHub Pages 무료 배포 방법

1. GitHub에서 새 공개 저장소(Repository)를 만듭니다. (예: `imac-rental`)
2. 이 폴더(`/Users/ryuniss/Documents/판매홈페이지`)의 모든 파일을 저장소에 업로드(push)합니다.
3. 저장소 상단 **Settings → Pages** 메뉴에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 선택하고 **Save**를 누릅니다.
4. 1~2분 뒤 `https://<GitHub아이디>.github.io/<저장소명>/` 주소로 사이트가 열립니다.

---

## 네이버 검색 등록 (네이버 서치어드바이저)

1. [네이버 서치어드바이저](https://searchadvisor.naver.com)에 로그인 후 **웹마스터 도구**로 이동합니다.
2. 위에서 만든 GitHub Pages URL(`https://<GitHub아이디>.github.io/<저장소명>/`)을 입력해 사이트를 등록합니다.
3. **HTML 태그 소유 확인**에서 발급된 `<meta name="naver-site-verification" content="..." />` 코드를 복사해 `index.html`의 주석 위치에 붙여넣고 다시 GitHub에 올린 뒤 소유 확인을 완료합니다.
4. `robots.txt`와 `sitemap.xml` 안의 `YOUR-GITHUB-ID` / `YOUR-REPO-NAME`을 본인 주소로 바꾼 뒤 GitHub에 반영합니다.
5. 네이버 서치어드바이저 **요청 → 사이트맵 제출**에 `sitemap.xml`을 등록하고, **웹 페이지 수집**에서 메인 주소를 수집 요청합니다.
