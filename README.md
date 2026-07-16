# Google Education Plus와 SEN GPT를 활용한 수업 설계

일반고 교사를 위한 50분 연수용 정적 웹사이트입니다. 강사가 띄우는 발표 자료이면서, 참가자가 계정·권한 차이를 스스로 확인하며 따라가는 실습 안내서로 설계했습니다.

- 운영 경로 A: Google Forms의 Gemini 메뉴를 사용할 수 있을 때
- 운영 경로 B: Forms 메뉴가 없을 때 SEN GPT 나만의 에이전트 실습으로 전환
- 서버 API, 데이터베이스, SPA 라우팅 없이 `index.html`을 중심으로 동작
- Tailwind CSS를 로컬에서 빌드하고 결과물 `assets/css/app.css`를 저장소에 포함
- GitHub Pages 프로젝트 하위 경로와 직접 파일 열기를 고려한 상대 경로 사용

## 로컬 준비와 실행

Node.js 18 이상과 npm이 필요합니다. 정적 서버는 Python 3가 있으면 별도 패키지 없이 실행할 수 있습니다.

```bash
npm install
npm run build
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000/`을 여세요. 단순 내용 확인은 `index.html`을 직접 열어도 가능하지만, 브라우저의 보안 정책에 영향을 받는 클립보드 기능까지 점검하려면 로컬 정적 서버 사용을 권장합니다.

개발 중 Tailwind CSS를 계속 다시 빌드하려면 다음 명령을 별도 터미널에서 실행합니다.

```bash
npm run watch:css
```

### 빌드와 정적 검사

```bash
npm run build:qr    # Padlet·이수 확인 폼 QR SVG 생성
npm run build:css   # src/input.css → assets/css/app.css
npm run check:js    # 일반 JavaScript 문법 검사
npm run check:static # 필수 파일·상대 경로·외부 런타임 의존성 기본 검사
npm run check       # 전체 정적 검사
npm run build       # CSS 빌드 후 전체 정적 검사
```

`npm run check:static`은 브라우저 자동화의 대체물이 아닙니다. 운영 경로 전환, 복사·토스트, 체크 상태 저장, 단계 이동, 360/768/1440px 화면은 최종 브라우저 검증에서도 확인해야 합니다.

QR 이미지는 외부 QR 생성 서비스 없이 로컬 `qrcode` 패키지로 만듭니다. `npm run build:qr`를 실행하면 `assets/images/qr/padlet.svg`와 `assets/images/qr/training-id-form.svg`가 같은 설정으로 다시 생성됩니다.

## 자료 및 개인정보 정책

`tmp/`는 사용자 제공 원본 자료를 두는 읽기 전용 작업 영역입니다. 화면 캡처에는 실명, 이메일, 학교명, 학급명, 프로필 사진 등 개인정보나 비공개 표시가 포함될 수 있으므로 기본적으로 `.gitignore`에 등록되어 있습니다.

- `tmp/`의 원본은 삭제·이동·이름 변경하지 않습니다.
- 원본 자료와 압축 해제 작업물은 공개 저장소에 커밋하지 않는 것을 기본으로 합니다.
- 공개해도 되는지 파일별로 검토한 자료만 `assets/images/`에 복사합니다.
- 개인정보가 있는 화면과 비공개 슬라이드는 공개 이미지 대신 HTML·CSS 교육용 화면으로 재구성합니다.
- 검토 결과와 사용 여부는 `docs/asset-audit.md`에 기록합니다.

### 강사 연락처 공개 점검

GitHub Pages에 올린 내용은 검색 엔진과 저장소 방문자에게 노출될 수 있습니다. 강사 이름이나 연락처를 공개하지 않으려면 게시 전에 `assets/js/content-data.js`의 `instructor.visible`과 `instructor.contactVisible` 값을 확인해 `false`로 설정하세요. 연수 중 공개가 필요하더라도 연수가 끝난 뒤 계속 공개할 필요가 있는지 다시 검토하고, 불필요하면 즉시 숨긴 뒤 재배포합니다.

## 프로젝트 구조

```text
.
├── index.html
├── 404.html
├── package.json
├── tailwind.config.js
├── src/input.css
├── assets/
│   ├── css/app.css
│   ├── js/content-data.js
│   └── js/app.js
├── docs/
├── scripts/
└── tmp/                 # 로컬 원본 자료, 기본 Git 제외
```

## GitHub Pages 게시

빌드된 CSS를 포함해 정적 파일을 커밋한 뒤, 단순 정적 사이트에는 branch/root 방식을 권장합니다.

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. **Build and deployment → Source**에서 **Deploy from a branch**를 선택합니다.
3. 브랜치를 **main**, 폴더를 **/(root)**로 선택하고 저장합니다.
4. 배포가 끝나면 `https://<사용자명>.github.io/<저장소명>/`에서 확인합니다.

GitHub도 별도 빌드 제어가 필요하지 않은 사이트에는 브랜치 게시를 권장합니다. 자세한 절차는 [GitHub Pages 게시 원본 구성 공식 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)를 참고하세요.

### 공식 GitHub Pages Actions 대안

CSS를 배포 시점에 다시 빌드하거나 배포 검사를 자동화해야 한다면 **Settings → Pages → Source → GitHub Actions**를 선택하고 GitHub가 제공하는 정적 HTML 워크플로 템플릿을 사용할 수 있습니다. 일반 흐름은 checkout → 필요 시 `npm ci`와 `npm run build` → `actions/upload-pages-artifact` → `actions/deploy-pages`입니다. `npm ci`를 사용하려면 먼저 lock 파일을 생성해 커밋해야 합니다.

[GitHub Pages 사용자 지정 워크플로 공식 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)와 [상세 배포 안내](./docs/deployment.md)를 함께 확인하세요.

## 배포 전 확인

- `npm run build`가 통과하고 최신 `assets/css/app.css`가 커밋되었는지 확인합니다.
- `tmp/`, 연락처 시트, 압축 해제 결과가 커밋되지 않았는지 확인합니다.
- 모든 로컬 리소스가 `./assets/...`처럼 상대 경로인지 확인합니다.
- 외부 CSS·JavaScript CDN을 차단해도 핵심 기능이 동작하는지 확인합니다.
- Pages의 프로젝트 URL에서 새로고침, 404 안내, 모바일 화면을 확인합니다.

이 버전에는 사용자 도메인용 `CNAME`, Dockerfile, Nginx 설정 또는 런타임 서버가 포함되지 않습니다.
