# GitHub Pages 배포 안내

이 프로젝트는 빌드된 CSS와 일반 HTML·JavaScript를 저장소에 포함하는 정적 사이트입니다. 현재 기본 배포 방식은 GitHub Pages의 `main` 브랜치 `/(root)` 게시이며, 런타임 서버가 필요하지 않습니다.

## 배포 전 준비

```bash
npm install
npm run build
```

빌드 후 다음을 확인합니다.

- `assets/css/app.css`가 생성되었고 최신 상태인지
- `npm run check`가 통과하는지
- `tmp/`, `.cache/`, `.work/`와 개인정보가 있는 이미지가 Git 대상에 포함되지 않았는지
- `assets/js/content-data.js`의 `instructor.visible`과 `instructor.contactVisible`이 공개 의도와 일치하는지
- HTML의 로컬 경로가 `/assets/...`가 아닌 `./assets/...` 형식인지
- `index.html`을 정적 서버로 열었을 때 콘솔 오류가 없는지

GitHub Pages는 배포 서버에서 `npm install`이나 Tailwind 빌드를 자동으로 수행한다고 가정하면 안 됩니다. branch/root 방식에서는 로컬에서 만든 `assets/css/app.css`도 함께 커밋합니다.

## 권장: 브랜치 루트에서 게시

1. 정적 파일을 GitHub 저장소의 `main` 브랜치에 푸시합니다.
2. 저장소에서 **Settings → Pages**를 엽니다.
3. **Build and deployment**의 **Source**를 **Deploy from a branch**로 선택합니다.
4. Branch는 **main**, 폴더는 **/(root)**를 선택합니다.
5. **Save**를 누르고 Pages 배포가 끝날 때까지 기다립니다.
6. `https://<사용자명>.github.io/<저장소명>/`에서 운영 경로 A/B, 복사, 저장 상태와 모바일 화면을 다시 확인합니다.

이 사이트는 프로젝트 경로 아래에서도 동작하도록 로컬 리소스에 상대 경로를 사용합니다. 배포 후에는 저장소 루트 주소가 아니라 위의 프로젝트 사이트 주소로 확인합니다.

공식 절차: [GitHub Pages 게시 원본 구성](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 대안: 공식 GitHub Pages Actions

배포 때마다 CSS 빌드와 검사를 자동 실행해야 할 때만 Actions 방식을 고려합니다.

1. **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
2. GitHub가 제안하는 정적 HTML 워크플로 템플릿을 기준으로 워크플로를 만듭니다.
3. checkout 뒤에 Node 설정, `npm ci`, `npm run build` 단계를 둡니다.
4. 빌드된 저장소 루트를 `actions/upload-pages-artifact`로 업로드합니다.
5. `actions/deploy-pages`로 `github-pages` 환경에 배포합니다.

`npm ci`에는 커밋된 lock 파일이 필요합니다. 현재처럼 결과 CSS를 저장소에 포함하고 별도 빌드 제어가 필요하지 않다면 Actions보다 branch/root 방식이 단순합니다.

공식 절차: [GitHub Pages 사용자 지정 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 사용자 도메인과 Docker

- GitHub Pages에 사용자 도메인을 연결하는 것만으로는 Docker가 필요하지 않습니다.
- 향후 사용자 도메인을 쓸 경우 GitHub Pages 설정에서 도메인을 등록하고, 도메인 제공업체의 DNS를 GitHub 안내에 맞게 설정합니다. 하위 도메인은 일반적으로 `CNAME` DNS 레코드와 저장소의 `CNAME` 파일을 사용해 연결할 수 있습니다.
- 현재는 사용자 도메인을 사용하지 않으므로 `CNAME` 파일을 만들지 않습니다.
- Docker는 GitHub Pages가 아니라 별도의 자체 서버나 컨테이너 플랫폼에서 호스팅하기로 결정했을 때만 고려합니다.
- 현재 버전에는 Dockerfile, Docker Compose, Nginx 설정 또는 다른 서버 환경을 포함하지 않습니다.

사용자 도메인 공식 안내: [GitHub Pages 사용자 지정 도메인 관리](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## 게시 후 점검

- 프로젝트 하위 경로에서 CSS와 JavaScript가 모두 200 응답인지 확인합니다.
- 경로 A/B 전환과 선택 값의 새로고침 후 유지 여부를 확인합니다.
- 프롬프트 복사, 토스트, 완료 체크, 전체 초기화가 동작하는지 확인합니다.
- 360px, 768px, 1440px 화면에서 가로 스크롤이나 겹침이 없는지 확인합니다.
- 외부 CDN을 차단해도 핵심 콘텐츠와 상호작용이 동작하는지 확인합니다.
- 존재하지 않는 주소에서 `404.html` 안내가 표시되는지 확인합니다.
- 공개 사이트의 강사 이름·연락처가 검색될 수 있음을 고려해 연수 종료 후에도 노출을 유지할지 다시 검토합니다.
