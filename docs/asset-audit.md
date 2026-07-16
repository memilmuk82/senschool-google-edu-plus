# 자료 자산 감사

감사 기준일: 2026-07-16 (Asia/Seoul)

## 결론

- `tmp/`의 원본 6개를 읽기 전용으로 확인했다. 원본은 삭제·이동·이름 변경하지 않았다.
- `Screenshots.zip`은 루트에 PNG 51개가 있고 하위 디렉터리는 없다. 51개를 모두 시각 확인했다.
- PPTX 두 개는 각각 슬라이드 129장, ZIP 항목 1,604개, `ppt/media/` 이미지 162개(PNG 125, GIF 30, JPG 7)를 포함한다. 두 PPTX의 162개 미디어 SHA-256 집합은 완전히 같고 파일명 배치만 다르다.
- 내부 이미지 항목은 총 375개(화면 캡처 51 + PPTX 미디어 162 × 2), 고유 바이너리는 213개다. 화면 캡처와 PPTX 미디어 사이에 같은 해시는 없다.
- `tmp/` 원본에서 공개 `assets/images/`로 복사한 파일은 **0개**다. 실제 계정 화면에는 교사·학생 실명, 학교명, 실제 수업명과 프로필 식별 정보가 있고, 영문 가이드 PPTX는 슬라이드 마스터/레이아웃에 `Proprietary + Confidential` 표시가 있다. 사이트에서는 모두 자체 HTML·CSS 교육용 화면으로 재구성한다. 사이트가 자체 생성한 QR·도형 자산은 이 수치에 포함하지 않는다.
- 검토용 연락처 시트는 `.work/asset-audit/contact-sheets/`에만 생성했다. `.work/` 결과는 공개 자산이 아니며 사이트에 연결하지 않는다.

## 검토 방법과 한계

1. `tmp/`를 재귀 탐색하고 크기와 SHA-256을 확인했다.
2. ZIP/PPTX 경로에 절대 경로나 `..` 항목이 없는지 검사한 뒤 `.work/asset-audit/`에만 해제했다.
3. `scripts/make-contact-sheet.py`로 모든 PNG/JPG/GIF를 연락처 시트로 만들었다. GIF는 전체 프레임 수와 가운데 프레임을 확인했다.
4. 화면이 작거나 개인정보가 의심되는 파일은 원본 해상도로 다시 확인했다. 자동 OCR 도구는 환경에 없었으므로 텍스트 판단은 시각 검토와 PPTX XML/TXT 검색을 병행했다.
5. PPTX의 두 사본은 미디어 파일명이 서로 달라 SHA-256으로 대응시켰다. 두 번째 사본 표의 `동일 화면` 표기는 실제 동일 바이트임을 뜻한다.
6. 개인정보 위험은 공개 웹 게시 관점에서 보수적으로 평가했다. `낮음`도 저작권·브랜드 사용 허가를 뜻하지 않는다.

### 압축 내부 디렉터리 구조

- `Screenshots.zip`: 디렉터리 없이 루트에 PNG 51개.
- 두 PPTX: `_rels/`, `ppt/`, `ppt/_rels/`, `ppt/fonts/`, `ppt/media/`, `ppt/notesMasters/`, `ppt/notesMasters/_rels/`, `ppt/notesSlides/`, `ppt/notesSlides/_rels/`, `ppt/slideLayouts/`, `ppt/slideLayouts/_rels/`, `ppt/slideMasters/`, `ppt/slideMasters/_rels/`, `ppt/slides/`, `ppt/slides/_rels/`, `ppt/theme/`. 사이트 자산 검토 대상 이미지는 `ppt/media/`의 162개이며 아래 표에 모두 기록했다.

## 추가 참조 화면 확인

- **패들렛 접속 방법 화면:** 현재 `tmp/`, `Screenshots.zip` 51장, PPTX XML과 PPTX 미디어에서 `패들렛`, `교육연수원`, `SEN 계정` 관련 화면을 찾지 못했다. Chrome, 접속 주소, QR 2개, SEN 계정/교육연수원 ID가 함께 보이는 이미지가 나중에 추가되면 QR에 제한 URL이나 토큰이 담길 수 있으므로 공개 복사하지 않고 HTML로 재구성한다.
- **강사 소개 화면:** 경력·전화·이메일이 함께 있는 별도 소개 이미지는 현재 자료에서 찾지 못했다. 다만 `Screenshots.zip`의 `스크린샷 2026-07-16 035832.png`, `스크린샷 2026-07-16 035929.png`에서 실제 화면 내용으로 `종로산업정보학교`, 교사 `이진선`, 다수 학생 실명을 확인했다. 이 두 파일은 고위험이며 공개하지 않는다. 별도 강사 소개 이미지가 추가되면 전화·이메일·인물 사진을 제거하고 필요한 소개 문구만 HTML로 재구성한다.

## 원본 파일

| 원본 파일 | 유형 | 주요 내용 | 연수에서 사용 여부 | 사용 위치 | 개인정보 위험 | 처리 방식 |
|---|---|---|---|---|---|---|
| `tmp/100+ ways to use Gemini in K-12 Education [Shared].pdf` | PDF, 129쪽 | 2026년 6월 영문 K-12 Gemini·NotebookLM·Classroom·Workspace 활용 가이드 | 참고만 | 콘텐츠 기획 근거 | 중간: 예시 이름·아바타·인물 사진 | 화면 전체 비공개, 한국어 요약과 자체 컴포넌트만 사용 |
| `tmp/100+ ways to use Gemini in K-12 Education [Shared].txt` | TXT, 1,564줄 | 위 영문 가이드의 추출 텍스트 | 참고만 | 기능 흐름·아이디어 검토 | 낮음 | 현재 한국어 제공 여부의 근거로 단정하지 않고 요약만 사용 |
| `tmp/100+ ways to use Gemini in K-12 Education [Shared]의 사본.pptx` | PPTX, 129장 | 영문 가이드 편집본, 미디어 162개 | 참고만 | UI 구조 검토 | 중간: 예시 이름·아바타·인물 사진 | `.work/asset-audit/pptx-copy-1/`에 해제, 슬라이드/미디어 비공개 |
| `tmp/100+ ways to use Gemini in K-12 Education [Shared]의 사본의 사본.pptx` | PPTX, 129장 | 위 편집본의 다른 사본, 동일 미디어 162개 | 참고만 | 중복 검증 | 중간: 예시 이름·아바타·인물 사진 | `.work/asset-audit/pptx-copy-2/`에 해제, SHA-256 대응 후 비공개 |
| `tmp/[별책10] 실과(기술가정)정보과 교육과정.pdf` | PDF, 222쪽 | 실과(기술·가정)·정보과 교육과정 | 참고만 | 수업 예시의 교과 맥락 | 낮음 | 원문 이미지 미사용, 사용자가 제공하지 않은 성취기준은 생성하지 않음 |
| `tmp/Screenshots.zip` | ZIP | 실제 SEN스쿨·Google 계정 화면 PNG 51개 | 화면 자체는 사용 안 함 | HTML 모사 화면의 동선 참고 | 높음: 교사·학생 실명, 학교·수업명, 계정 식별 정보 | `.work/asset-audit/screenshots/`에 해제, 전부 비공개·HTML 재구성 |

## `Screenshots.zip` 내부 이미지 51개

분류는 파일명이 아니라 실제 화면 내용을 보고 작성했다. `사용 위치`는 원본 이미지가 아니라 해당 내용을 바탕으로 만든 HTML 교육용 재구성 화면을 뜻한다.

| 원본 파일 | 유형 | 주요 내용 | 연수에서 사용 여부 | 사용 위치 | 개인정보 위험 | 처리 방식 |
|---|---|---|---|---|---|---|
| `Screenshots.zip/스크린샷 2026-07-15 134633.png` | PNG | Gemini 앱 메인과 최근 대화 목록 | 아니요 | Gemini 앱과 Classroom Gemini 구분 안내 | 중간: 실제 계정 대화 목록·아바타 | 원본 비공개, 텍스트 설명으로 대체 |
| `Screenshots.zip/스크린샷 2026-07-15 134657.png` | PNG | Gemini 앱 모델·도구 선택 메뉴 | 아니요 | 제외 기능 안내 | 중간: 실제 계정 대화 목록 | 원본 비공개, HTML 메뉴 예시 |
| `Screenshots.zip/스크린샷 2026-07-15 134903.png` | PNG | Gemini 앱에 수업 관련 입력문을 실행한 화면 | 아니요 | 프롬프트 작성 참고 | 중간: 실제 대화 내용 | 입력문만 새로 작성해 사용 |
| `Screenshots.zip/스크린샷 2026-07-15 134937.png` | PNG | Gemini 앱의 수업 관련 생성 결과 | 아니요 | 결과 검토 원칙 | 중간: 실제 대화 내용 | 결과 구조만 HTML로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-15 135010.png` | PNG | 긴 수업 설계 생성 결과와 후속 입력 영역 | 아니요 | 결과 검토 원칙 | 중간: 실제 대화 내용 | 화면 비공개, 체크리스트로 대체 |
| `Screenshots.zip/스크린샷 2026-07-15 140310.png` | PNG | Google Gem 이름·지침·지식 파일·미리보기 편집 화면 | 아니요 | Classroom Gem 시연 | 중간: 계정 아바타·업로드 파일 | 단순화 HTML 모사 화면 |
| `Screenshots.zip/스크린샷 2026-07-15 140322.png` | PNG | Google Gem 지침과 지식 파일 설정 화면 | 아니요 | Classroom Gem 시연 | 중간: 계정·파일 정보 | 단순화 HTML 모사 화면 |
| `Screenshots.zip/스크린샷 2026-07-15 140536.png` | PNG | Google Gem 시험 대화의 생성 결과 | 아니요 | Gem 학생 경험 | 중간: 실제 대화·파일 맥락 | 교육용 샘플 결과로 재작성 |
| `Screenshots.zip/스크린샷 2026-07-15 140545.png` | PNG | Google Gem 응답 생성 중 화면 | 아니요 | Gem 시험 실행 | 낮음 | CSS 로딩 상태로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-15 142925.png` | PNG | Google Gem 관리자와 사용자 Gem 목록 | 아니요 | Gem 개요 | 중간: 실제 Gem 이름·계정 | 가상 Gem 이름으로 HTML 재구성 |
| `Screenshots.zip/스크린샷 2026-07-15 143025.png` | PNG | 과학 수업 도우미 Gem 편집·미리보기 | 아니요 | Gem 사례 | 중간: 실제 Gem·파일 이름 | 수행평가 자기점검 코치 사례로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-15 143059.png` | PNG | 수업 도우미 Gem 편집과 첨부 지식 파일 | 아니요 | Gem 사례 | 중간: 실제 파일·계정 정보 | HTML 모사 화면 |
| `Screenshots.zip/스크린샷 2026-07-16 035735.png` | PNG | SEN스쿨 공개 시작 화면 | 아니요 | SEN스쿨 로그인 | 낮음 | 로고를 복제하지 않고 교육용 시작 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035742.png` | PNG | SEN스쿨 학생·교사·관리자 역할 선택 로그인 | 아니요 | 시작 전 확인 | 낮음 | 역할 선택 UI를 HTML로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035752.png` | PNG | 서울특별시교육청 통합 인증 시스템 안내 | 아니요 | 로그인 문제 해결 | 낮음 | 기관 화면을 복제하지 않고 경로만 설명 |
| `Screenshots.zip/스크린샷 2026-07-16 035801.png` | PNG | AI 교수학습 플랫폼 사용자 로그인 카드 | 아니요 | SEN스쿨 로그인 | 낮음 | HTML 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035807.png` | PNG | 통합 인증 ID·비밀번호 입력 화면 | 아니요 | 로그인 문제 해결 | 중간: 실제 인증 화면 | 빈 교육용 입력 폼으로 재구성, 자격 증명 미표시 |
| `Screenshots.zip/스크린샷 2026-07-16 035832.png` | PNG | SEN스쿨 교사 대시보드, 종로산업정보학교·이진선 교사·수업·학생 실명 목록 | 아니요 | SEN스쿨 진입 동선 | **높음**: 실명, 학교명, 학생 명단, 실제 수업 | 공개 금지, 개인정보 없는 HTML 화면으로 전면 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035847.png` | PNG | SEN스쿨의 Classroom·whaleclass 수업 도구 버튼 | 아니요 | Classroom 진입 | 낮음 | 도구 버튼만 HTML로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035851.png` | PNG | SEN스쿨 수업 도구 앱 목록, SenGPT 포함 | 아니요 | SEN GPT 기능 지도 | 중간: 실제 계정 화면 일부 | 일반 아이콘 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035929.png` | PNG | SEN스쿨 교사 대시보드 확대, 학교·교사·학생·수업 정보 | 아니요 | SEN스쿨 진입 동선 | **높음**: 실명, 학교명, 학생 명단, 실제 수업 | 공개 금지, 개인정보 없는 HTML 화면으로 전면 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035934.png` | PNG | Classroom·whaleclass 진입 버튼 확대 | 아니요 | Classroom 진입 | 낮음 | HTML 버튼으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 035940.png` | PNG | SEN스쿨 도구 목록과 SenGPT 버튼 확대 | 아니요 | SEN GPT 진입 | 낮음 | HTML 도구 목록으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041004.png` | PNG | Google Classroom 홈, 실제 수업 카드와 계정 프로필 | 아니요 | Classroom 메인 | **높음**: 실제 수업명·프로필 식별 정보 | 가상 수업명과 익명 프로필로 HTML 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041009.png` | PNG | Classroom 왼쪽 탐색의 Gemini 메뉴 | 아니요 | Classroom Gemini 진입 | 중간: 계정 프로필 일부 | 메뉴 구조만 HTML 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041020.png` | PNG | Classroom 리소스 목록과 실제 수업 콘텐츠 | 아니요 | 기타 기능 소개 | 높음: 실제 수업 자료·프로필 | 샘플 리소스명으로 HTML 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041102.png` | PNG | 한국어 Classroom Gemini 도구 전체 화면 | 아니요 | Education Plus 기능 지도 | 낮음 | 기능명만 데이터 구조에 반영, 화면은 HTML 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041112.png` | PNG | 한국어 Classroom Gemini 도구 목록과 사례 카드 | 아니요 | 기능 지도 | 중간: 계정 아바타 | 기능 카드만 HTML 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041116.png` | PNG | 한국어 Classroom Gemini 도구 목록 확대 | 아니요 | 기능 지도 | 낮음 | 기능명 검토에만 사용 |
| `Screenshots.zip/스크린샷 2026-07-16 041120.png` | PNG | 한국어 Classroom Gemini 추천·계획·평가 도구 분류 | 아니요 | 기능 지도 | 낮음 | 분류를 자체 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041123.png` | PNG | Google AI 도구 더보기, Gems·NotebookLM 등 카드 | 아니요 | Gem과 기타 도구 소개 | 낮음 | 핵심 문구만 요약하고 HTML 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041142.png` | PNG | `수업 계획 개요 작성` 대상 학년 입력 단계 | 아니요 | 실습 1 단계 1 | 낮음 | 교육용 단계 화면으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041217.png` | PNG | 수업 계획용 관련 교육 자료 Drive 선택 창 | 아니요 | 실습 1 선택 자료 | 중간: 실제 Drive 계정 맥락 | 빈 파일 선택 UI로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041302.png` | PNG | 대상 학년·주제·교육과정 PDF가 입력된 수업 계획 화면 | 아니요 | 실습 1 입력 | 중간: 실제 파일명 | 교과 공통 입력 양식으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041338.png` | PNG | 수업 주제 입력을 수정하는 수업 계획 화면 | 아니요 | 실습 1 입력 | 중간: 실제 파일명 | 기본 예시 입력으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041417.png` | PNG | 첨부 교육과정 파일과 수업 계획 생성 버튼 | 아니요 | 실습 1 실행 | 중간: 실제 파일명 | HTML 파일 칩·실행 버튼으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041430.png` | PNG | 생성 직전의 완성된 수업 계획 입력 폼 | 아니요 | 실습 1 실행 | 중간: 실제 파일명 | 교과 공통 예시로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041443.png` | PNG | 수업 계획 추가 지침과 입력 항목 | 아니요 | 실습 1 프롬프트 | 중간: 실제 파일명 | 새 프롬프트와 HTML 텍스트 영역으로 대체 |
| `Screenshots.zip/스크린샷 2026-07-16 041510.png` | PNG | 수업 계획 생성 중 상태 | 아니요 | 실습 1 생성 단계 | 낮음 | CSS 상태 화면으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041619.png` | PNG | 한국어 50분 수업 계획 생성 결과 상단 | 아니요 | 실습 1 결과 검토 | 낮음 | 구조만 참고해 짧은 가상 결과로 재작성 |
| `Screenshots.zip/스크린샷 2026-07-16 041626.png` | PNG | 수업 계획 결과의 활동·평가 세부 내용 | 아니요 | 실습 1 결과 검토 | 낮음 | 체크리스트와 가상 결과로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041634.png` | PNG | 결과 하단, 후속 수정 프롬프트 영역 | 아니요 | 결과 수정 | 낮음 | 자체 수정 요청 예시로 대체 |
| `Screenshots.zip/스크린샷 2026-07-16 041656.png` | PNG | 관련 YouTube 동영상 선택과 리소스 생성 영역 | 아니요 | YouTube 양방향 질문 소개 | 중간: 채널·썸네일·저작물 | 썸네일 없이 HTML 목록으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041712.png` | PNG | `흥미로운 유인 요소 만들기` 입력 폼 | 아니요 | 빠른 시연 기능 카드 | 낮음 | HTML 폼으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041733.png` | PNG | 흥미로운 유인 요소 생성 결과 카드 | 아니요 | 빠른 시연 기능 카드 | 낮음 | 자체 샘플 카드로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041807.png` | PNG | Classroom Gemini `퀴즈 생성` 입력 폼 | 아니요 | 빠른 시연 기능 카드 | 낮음 | HTML 폼으로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041821.png` | PNG | 생성된 퀴즈 문항과 후속 수정 칩 | 아니요 | 빠른 시연 기능 카드 | 낮음 | 자체 샘플 결과로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 041833.png` | PNG | 생성된 퀴즈 결과와 Google Forms 내보내기 흐름 | 아니요 | Classroom 퀴즈 소개 | 낮음 | 기능 흐름만 텍스트로 설명 |
| `Screenshots.zip/스크린샷 2026-07-16 042006.png` | PNG | Google Forms로 내보낸 생성형 AI 한국어 객관식 퀴즈 | 아니요 | Google Forms와 혼동 방지 | 중간: 실제 계정에서 만든 양식 | Forms Gemini 일반 양식 실습과 구분해 HTML 예시로 재구성 |
| `Screenshots.zip/스크린샷 2026-07-16 042512.png` | PNG | 한국어 Classroom Gemini 도구 목록 | 아니요 | 기능 지도 | 낮음 | 기능 카드 데이터에 반영 |
| `Screenshots.zip/스크린샷 2026-07-16 042525.png` | PNG | `수업 계획서 초안 작성` 생성 준비 상태 | 아니요 | 실습 1 생성 단계 | 낮음 | CSS 상태 화면으로 재구성 |

## PPTX 내부 미디어

영문 가이드의 실제 UI·브랜드 그래픽·예시 인물 화면이다. 슬라이드 마스터/레이아웃의 `Proprietary + Confidential` 표시 때문에 어떤 미디어도 공개 사이트에 복사하지 않는다. 아래 두 표는 PPTX ZIP 내부의 모든 미디어 항목을 개별 기록한다.

### 첫 번째 PPTX `ppt/media/` 162개

| 원본 파일 | 유형 | 주요 내용 | 연수에서 사용 여부 | 사용 위치 | 개인정보 위험 | 처리 방식 |
|---|---|---|---|---|---|---|
| `사본.pptx!ppt/media/image1.png` | PNG | Google Workspace 앱 아이콘 띠 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image100.png` | PNG | NotebookLM 물리 단원 계획·채팅·Studio 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image101.gif` | GIF | Gemini Career guide 심층 조사 흐름 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image102.png` | PNG | NotebookLM Audio Overview 재생 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image103.png` | PNG | NotebookLM Audio Overview 재생 옵션 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image104.png` | PNG | NotebookLM Deep Dive conversation 생성 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image105.gif` | GIF | Gemini 코드·시뮬레이션 응답 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image106.gif` | GIF | Gemini Deep Research 시작 흐름 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image107.png` | PNG | Google Gem `Lesson gamifier` 편집 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image108.gif` | GIF | NotebookLM Audio Overview 파형 재생 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image109.png` | PNG | Google Gem `Lesson gamifier` 이름·지침·파일 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image11.png` | PNG | Google Drive 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image110.png` | PNG | Gemini 역할·과제 프롬프트 생성 응답 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image111.jpg` | JPG | NotebookLM `Pinnacles` 노트북 썸네일 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image113.png` | PNG | Classroom Gemini 도구·Gems 소개 전체 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image114.jpg` | JPG | Classroom Gemini 도구·Gems 소개 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image115.gif` | GIF | 미리 만든 Gems로 시작하는 흐름 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image116.png` | PNG | Classroom Gemini 도구 목록 전체 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image117.png` | PNG | Classroom Gemini `Outline a lesson plan` 입력 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image118.png` | PNG | Classroom 물리 수업 Classwork·learning tools | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image119.png` | PNG | 흰색·검정 구분용 장식 그래픽 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image12.png` | PNG | Google Cloud 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image120.png` | PNG | NotebookLM 물리 단원 계획과 Studio | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image121.png` | PNG | NotebookLM 단원 계획 채팅·Studio | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image123.png` | PNG | Gemini 역할 기반 수업 지원 응답 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image124.png` | PNG | Classroom `Add a Gem` 선택 대화상자 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image125.png` | PNG | Google Gem `UDL Coach` 편집 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image126.png` | PNG | Classroom 수업 과제·피드백 목록 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image127.png` | PNG | Classroom 과제 생성 폼 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image128.gif` | GIF | 노란 별 아이콘 GIF | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image129.png` | PNG | NotebookLM Studio Customize 메뉴 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image13.png` | PNG | Google Workspace 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image130.png` | PNG | Classroom 과제·자료·NotebookLM·Gem 메뉴 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image131.png` | PNG | NotebookLM Double-Slit 학생 실험 노트 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image132.gif` | GIF | NotebookLM Audio Overview 생성 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image133.png` | PNG | NotebookLM 소스 작업 메뉴 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image134.gif` | GIF | NotebookLM 단원 계획과 Audio Overview GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image135.png` | PNG | Google Gem `Newton's Laws Navigator` 학생 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image136.png` | PNG | Classroom `Add NotebookLM` 소스 선택 대화상자 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image137.png` | PNG | Classroom 자료 작성과 첨부 영역 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image138.png` | PNG | Classroom `Add a Gem` 템플릿 선택 대화상자 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image140.png` | PNG | NotebookLM `Student Lab Book` 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image141.png` | PNG | Google Gem `Physics Discovery Guide` 편집 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image142.png` | PNG | Classroom 자료에 Gem을 첨부하는 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image143.gif` | GIF | NotebookLM 개념 지도 생성 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image144.png` | PNG | Classroom 학생별 학습 도구 접근 현황 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image145.png` | PNG | Classroom class learning tools 목록 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image146.png` | PNG | 학생용 `Newton's Laws Navigator` Gem | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image147.png` | PNG | NotebookLM 학생 실험 노트와 Studio | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image148.png` | PNG | Google Classroom 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image150.png` | PNG | 교육 도구를 그린 선화 일러스트 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image151.jpg` | JPG | Gemini 앱에서 `@Classroom`을 쓴 응답 예시 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image152.png` | PNG | 초록색 미소 모양 장식 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image154.gif` | GIF | Gemini 수업 지원 응답 생성 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image156.png` | PNG | 초록색 더하기 장식 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image157.png` | PNG | Google Slides 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image158.png` | PNG | Gmail 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image159.png` | PNG | Google Drive 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image160.png` | PNG | Workspace 앱 아이콘 띠 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image161.png` | PNG | Google Vids 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image162.png` | PNG | Google Docs 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image163.png` | PNG | Google Keep 계열 노란 앱 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image166.jpg` | JPG | Workspace 미디어 삽입 선택 대화상자 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image167.png` | PNG | 보라색 프로필·대화 장식 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image170.gif` | GIF | Gmail 메일 요약·답장 지원 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image171.png` | PNG | Docs 정책 초안과 Gemini 보조 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image173.gif` | GIF | Docs `Help me write` 입력 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image174.png` | PNG | 노트북 컴퓨터 선화 일러스트 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image175.gif` | GIF | Sheets 데이터 표와 Gemini 보조 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image176.png` | PNG | Gmail 메일 요약·제안 응답 화면 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image177.gif` | GIF | Vids 동영상 구성 생성 중 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image180.png` | PNG | Vids Script·voiceover 패널 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image181.png` | PNG | Vids `Let's start creating` 대화상자 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image182.gif` | GIF | Classroom Gemini 수업 계획 생성 결과 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image186.png` | PNG | Google 관리 도구 계열 파란 육각형 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image187.png` | PNG | Google for Education 시작 안내 한 장 자료 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image188.png` | PNG | Vids 스토리보드·장면 편집 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image195.png` | PNG | 검정 배경 투명 장식 이미지 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image197.gif` | GIF | Sheets와 Gemini 사이드 패널 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image198.gif` | GIF | Docs와 Gemini 생성 결과 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image199.gif` | GIF | Docs `Help me write` 생성 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image2.png` | PNG | Google Workspace 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image200.gif` | GIF | Sheets Gemini 사이드 패널 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image201.gif` | GIF | Gemini 앱 `@Classroom` 대화 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image202.gif` | GIF | Slides `Create an image with Gemini` GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image203.png` | PNG | Gemini Gem manager 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image204.png` | PNG | 빨간 손그림 장식 표시 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image205.png` | PNG | 검정색 Gemini sparkle 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image24.png` | PNG | Google Cloud Next '21 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image26.png` | PNG | 흰색 투명 장식 이미지 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image27.png` | PNG | 흰색 투명 장식 이미지 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image28.png` | PNG | 풍선을 든 인물 선화 일러스트 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image3.png` | PNG | 파란 체크·더하기 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image32.gif` | GIF | Google Education 앱 아이콘 애니메이션 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image33.png` | PNG | Google Workspace 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image35.png` | PNG | Google for Education 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image36.png` | PNG | Google Workspace 흰색 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image37.png` | PNG | Gemini 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image38.png` | PNG | 검정 점무늬 배경 그래픽 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image4.png` | PNG | 굵게·기울임·밑줄·취소선 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image41.png` | PNG | `Replace with your logo` 템플릿 자리 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image42.png` | PNG | ChromeOS 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image43.png` | PNG | Gemini sparkle 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image44.png` | PNG | Gemini 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image45.png` | PNG | Gemini 앱 시작 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image46.png` | PNG | Guided learning 메뉴 배지 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image47.png` | PNG | Classroom Gemini 리소스 생성 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image48.png` | PNG | Gemini 업로드·Notebooks 메뉴 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image49.png` | PNG | Gemini Import code·Notebooks 메뉴 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image5.png` | PNG | Google Calendar 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image50.png` | PNG | NotebookLM 과학 프로젝트 채팅·Studio | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image51.png` | PNG | Gemini 도구 메뉴와 Guided learning | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image52.png` | PNG | Gemini 앱 시작 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image53.png` | PNG | 빈 NotebookLM 노트북 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image54.png` | PNG | NotebookLM 물리 단원 계획 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image55.png` | PNG | 교육 도구를 그린 선화 일러스트 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image56.png` | PNG | Slides Gemini 데스크톱·모바일 예시 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image57.png` | PNG | Gemini 앱 `Hi Steph` 시작 화면 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image58.png` | PNG | NotebookLM 과학 노트·Studio | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image59.png` | PNG | Gemini 5일 수업 순서 생성 응답 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image6.png` | PNG | Gmail 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image60.png` | PNG | Gemini sparkle 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image61.png` | PNG | Gemini 역사 조사 응답 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image62.png` | PNG | 파란색 그라데이션 배경 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image63.jpg` | JPG | 교실의 학생 인물 사진 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image64.png` | PNG | Gemini 기술 수업 계획 응답 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image65.gif` | GIF | Gemini 수업 일정 표 생성 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image66.png` | PNG | Gemini 프로젝트 학습 응답 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image67.png` | PNG | Gemini Deep Research 보고서 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image68.png` | PNG | Gemini Deep Research 소스·조사 계획 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image69.png` | PNG | Gemini Audio Overview 재생기 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image7.png` | PNG | Google Drive 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image70.png` | PNG | Gemini Deep Research 보고서 본문 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image71.png` | PNG | Gemini Deep Research 프롬프트·결과 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image72.gif` | GIF | Gemini `Dharwas Academy` 조직 시작 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image73.png` | PNG | Gemini `Hello, Alon` 시작 화면 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image74.png` | PNG | Gemini 과학 개념 설명 응답 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image75.gif` | GIF | Gemini 조사 계획·결과 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image76.png` | PNG | Google Workspace for Education 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image77.png` | PNG | Gemini Deep Research 분할 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image78.png` | PNG | Gemini 전문화된 수업 계획 프롬프트 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image79.gif` | GIF | Gemini 포물선 운동 도해 응답 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image8.png` | PNG | Google Meet 로고 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image80.png` | PNG | Gemini `New Gem` 편집 화면 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image81.gif` | GIF | Gemini 대화·응답 생성 GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image82.png` | PNG | Gem `Standards-based lesson planner` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image83.png` | PNG | Gem `Instructional material translator` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image84.png` | PNG | Gem `Assignment rubric builder` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image85.png` | PNG | Gem `AI rollout assistant` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image86.jpg` | JPG | 성인 강사 인물 사진 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image87.gif` | GIF | Gemini `Learning coach` 어두운 UI GIF | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image88.png` | PNG | Gem `Chemistry tutor` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image89.png` | PNG | Gem `Communication assistant` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image90.gif` | GIF | Gemini Guided practice 퀴즈 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image92.gif` | GIF | Guided Learning 적용 전·후 비교 GIF | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image93.png` | PNG | NotebookLM 물리 단원 계획·Audio Overview | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image94.png` | PNG | NotebookLM 소스와 Audio Overview | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image95.png` | PNG | NotebookLM 수업 안내·Audio Overview | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image96.jpg` | JPG | 성인 발표자 인물 사진 | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본.pptx!ppt/media/image97.png` | PNG | 스피커 아이콘 | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image98.png` | PNG | NotebookLM 수업 안내와 채팅 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본.pptx!ppt/media/image99.png` | PNG | NotebookLM 개념 설명·질문 채팅 | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |

### 두 번째 PPTX `ppt/media/` 162개

| 원본 파일 | 유형 | 주요 내용 | 연수에서 사용 여부 | 사용 위치 | 개인정보 위험 | 처리 방식 |
|---|---|---|---|---|---|---|
| `사본의 사본.pptx!ppt/media/image1.png` | PNG | Google Workspace 로고 — 동일 화면: 첫 사본 `image2.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image10.png` | PNG | Google Meet 로고 — 동일 화면: 첫 사본 `image8.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image100.png` | PNG | NotebookLM 물리 단원 계획·채팅·Studio 화면 — 동일 화면: 첫 사본 `image100.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image101.gif` | GIF | Gemini 코드·시뮬레이션 응답 GIF — 동일 화면: 첫 사본 `image105.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image102.png` | PNG | Gemini 역할·과제 프롬프트 생성 응답 — 동일 화면: 첫 사본 `image110.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image103.png` | PNG | NotebookLM Audio Overview 재생 화면 — 동일 화면: 첫 사본 `image102.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image104.png` | PNG | NotebookLM Audio Overview 재생 옵션 — 동일 화면: 첫 사본 `image103.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image105.png` | PNG | NotebookLM Deep Dive conversation 생성 화면 — 동일 화면: 첫 사본 `image104.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image106.jpg` | JPG | NotebookLM `Pinnacles` 노트북 썸네일 — 동일 화면: 첫 사본 `image111.jpg` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image108.gif` | GIF | NotebookLM Audio Overview 파형 재생 GIF — 동일 화면: 첫 사본 `image108.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image109.png` | PNG | Google Gem `Lesson gamifier` 편집 화면 — 동일 화면: 첫 사본 `image107.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image11.png` | PNG | Google Drive 로고 — 동일 화면: 첫 사본 `image11.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image110.png` | PNG | NotebookLM 물리 단원 계획·Audio Overview — 동일 화면: 첫 사본 `image93.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image111.jpg` | JPG | Classroom Gemini 도구·Gems 소개 화면 — 동일 화면: 첫 사본 `image114.jpg` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image112.png` | PNG | NotebookLM 개념 설명·질문 채팅 — 동일 화면: 첫 사본 `image99.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image113.gif` | GIF | 미리 만든 Gems로 시작하는 흐름 GIF — 동일 화면: 첫 사본 `image115.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image114.png` | PNG | Classroom 물리 수업 Classwork·learning tools — 동일 화면: 첫 사본 `image118.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image115.gif` | GIF | Gemini Career guide 심층 조사 흐름 GIF — 동일 화면: 첫 사본 `image101.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image116.png` | PNG | Classroom Gemini 도구·Gems 소개 전체 화면 — 동일 화면: 첫 사본 `image113.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image117.png` | PNG | Classroom Gemini `Outline a lesson plan` 입력 — 동일 화면: 첫 사본 `image117.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image118.png` | PNG | NotebookLM Studio Customize 메뉴 — 동일 화면: 첫 사본 `image129.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image119.png` | PNG | Google Gem `UDL Coach` 편집 화면 — 동일 화면: 첫 사본 `image125.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image12.png` | PNG | Google Cloud 로고 — 동일 화면: 첫 사본 `image12.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image120.png` | PNG | Gemini 역할 기반 수업 지원 응답 — 동일 화면: 첫 사본 `image123.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image121.png` | PNG | NotebookLM 단원 계획 채팅·Studio — 동일 화면: 첫 사본 `image121.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image122.png` | PNG | 흰색·검정 구분용 장식 그래픽 — 동일 화면: 첫 사본 `image119.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image123.png` | PNG | Classroom Gemini 도구 목록 전체 화면 — 동일 화면: 첫 사본 `image116.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image124.png` | PNG | NotebookLM 소스 작업 메뉴 — 동일 화면: 첫 사본 `image133.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image126.png` | PNG | NotebookLM 물리 단원 계획과 Studio — 동일 화면: 첫 사본 `image120.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image127.png` | PNG | Classroom 과제·자료·NotebookLM·Gem 메뉴 — 동일 화면: 첫 사본 `image130.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image128.png` | PNG | Classroom `Add a Gem` 선택 대화상자 — 동일 화면: 첫 사본 `image124.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image129.gif` | GIF | 노란 별 아이콘 GIF — 동일 화면: 첫 사본 `image128.gif` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image13.png` | PNG | Google Workspace 로고 — 동일 화면: 첫 사본 `image13.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image130.png` | PNG | Classroom 과제 생성 폼 — 동일 화면: 첫 사본 `image127.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image131.png` | PNG | Classroom `Add NotebookLM` 소스 선택 대화상자 — 동일 화면: 첫 사본 `image136.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image133.png` | PNG | Classroom `Add a Gem` 템플릿 선택 대화상자 — 동일 화면: 첫 사본 `image138.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image134.gif` | GIF | Gemini 수업 지원 응답 생성 GIF — 동일 화면: 첫 사본 `image154.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image135.png` | PNG | Classroom 자료 작성과 첨부 영역 — 동일 화면: 첫 사본 `image137.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image136.png` | PNG | Classroom 자료에 Gem을 첨부하는 화면 — 동일 화면: 첫 사본 `image142.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image137.png` | PNG | NotebookLM Double-Slit 학생 실험 노트 — 동일 화면: 첫 사본 `image131.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image138.png` | PNG | NotebookLM `Student Lab Book` 화면 — 동일 화면: 첫 사본 `image140.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image139.png` | PNG | Google Gem `Physics Discovery Guide` 편집 — 동일 화면: 첫 사본 `image141.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image14.png` | PNG | Gmail 로고 — 동일 화면: 첫 사본 `image6.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image140.png` | PNG | Classroom 학생별 학습 도구 접근 현황 — 동일 화면: 첫 사본 `image144.png` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image141.png` | PNG | Classroom class learning tools 목록 — 동일 화면: 첫 사본 `image145.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image142.png` | PNG | Google Gem `Newton's Laws Navigator` 학생 화면 — 동일 화면: 첫 사본 `image135.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image143.png` | PNG | Google Classroom 로고 — 동일 화면: 첫 사본 `image148.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image144.png` | PNG | 교육 도구를 그린 선화 일러스트 — 동일 화면: 첫 사본 `image150.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image145.png` | PNG | NotebookLM 학생 실험 노트와 Studio — 동일 화면: 첫 사본 `image147.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image147.png` | PNG | 학생용 `Newton's Laws Navigator` Gem — 동일 화면: 첫 사본 `image146.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image148.jpg` | JPG | Gemini 앱에서 `@Classroom`을 쓴 응답 예시 — 동일 화면: 첫 사본 `image151.jpg` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image149.png` | PNG | Gmail 로고 — 동일 화면: 첫 사본 `image158.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image150.png` | PNG | Google Drive 로고 — 동일 화면: 첫 사본 `image159.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image152.png` | PNG | 초록색 미소 모양 장식 아이콘 — 동일 화면: 첫 사본 `image152.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image154.png` | PNG | Classroom 수업 과제·피드백 목록 — 동일 화면: 첫 사본 `image126.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image155.png` | PNG | 초록색 더하기 장식 아이콘 — 동일 화면: 첫 사본 `image156.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image156.png` | PNG | Google Slides 로고 — 동일 화면: 첫 사본 `image157.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image158.png` | PNG | Google Keep 계열 노란 앱 아이콘 — 동일 화면: 첫 사본 `image163.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image159.png` | PNG | Google Vids 로고 — 동일 화면: 첫 사본 `image161.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image160.png` | PNG | Google Docs 로고 — 동일 화면: 첫 사본 `image162.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image161.png` | PNG | Workspace 앱 아이콘 띠 — 동일 화면: 첫 사본 `image160.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image162.jpg` | JPG | Workspace 미디어 삽입 선택 대화상자 — 동일 화면: 첫 사본 `image166.jpg` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image164.gif` | GIF | NotebookLM Audio Overview 생성 GIF — 동일 화면: 첫 사본 `image132.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image165.png` | PNG | 보라색 프로필·대화 장식 아이콘 — 동일 화면: 첫 사본 `image167.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image168.gif` | GIF | Gmail 메일 요약·답장 지원 GIF — 동일 화면: 첫 사본 `image170.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image169.gif` | GIF | NotebookLM 개념 지도 생성 GIF — 동일 화면: 첫 사본 `image143.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image171.png` | PNG | Gmail 메일 요약·제안 응답 화면 — 동일 화면: 첫 사본 `image176.png` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image172.gif` | GIF | Sheets 데이터 표와 Gemini 보조 GIF — 동일 화면: 첫 사본 `image175.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image174.png` | PNG | Docs 정책 초안과 Gemini 보조 화면 — 동일 화면: 첫 사본 `image171.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image175.gif` | GIF | Vids 동영상 구성 생성 중 GIF — 동일 화면: 첫 사본 `image177.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image176.gif` | GIF | Docs `Help me write` 입력 GIF — 동일 화면: 첫 사본 `image173.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image177.gif` | GIF | Classroom Gemini 수업 계획 생성 결과 GIF — 동일 화면: 첫 사본 `image182.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image178.png` | PNG | 노트북 컴퓨터 선화 일러스트 — 동일 화면: 첫 사본 `image174.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image179.png` | PNG | Google for Education 시작 안내 한 장 자료 — 동일 화면: 첫 사본 `image187.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image180.png` | PNG | Vids 스토리보드·장면 편집 화면 — 동일 화면: 첫 사본 `image188.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image182.png` | PNG | Google 관리 도구 계열 파란 육각형 로고 — 동일 화면: 첫 사본 `image186.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image184.png` | PNG | Gemini Gem manager 화면 — 동일 화면: 첫 사본 `image203.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image187.png` | PNG | Vids Script·voiceover 패널 — 동일 화면: 첫 사본 `image180.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image191.gif` | GIF | Sheets와 Gemini 사이드 패널 GIF — 동일 화면: 첫 사본 `image197.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image192.gif` | GIF | NotebookLM 단원 계획과 Audio Overview GIF — 동일 화면: 첫 사본 `image134.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image194.png` | PNG | 검정 배경 투명 장식 이미지 — 동일 화면: 첫 사본 `image195.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image196.gif` | GIF | Gemini 앱 `@Classroom` 대화 GIF — 동일 화면: 첫 사본 `image201.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image198.gif` | GIF | Docs와 Gemini 생성 결과 GIF — 동일 화면: 첫 사본 `image198.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image199.png` | PNG | Vids `Let's start creating` 대화상자 — 동일 화면: 첫 사본 `image181.png` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image2.png` | PNG | Google Workspace 앱 아이콘 띠 — 동일 화면: 첫 사본 `image1.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image200.gif` | GIF | Sheets Gemini 사이드 패널 GIF — 동일 화면: 첫 사본 `image200.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image201.gif` | GIF | Docs `Help me write` 생성 GIF — 동일 화면: 첫 사본 `image199.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image202.gif` | GIF | Slides `Create an image with Gemini` GIF — 동일 화면: 첫 사본 `image202.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image203.png` | PNG | 빨간 손그림 장식 표시 — 동일 화면: 첫 사본 `image204.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image205.png` | PNG | 검정색 Gemini sparkle 아이콘 — 동일 화면: 첫 사본 `image205.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image23.png` | PNG | Google Cloud Next '21 로고 — 동일 화면: 첫 사본 `image24.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image24.png` | PNG | 흰색 투명 장식 이미지 — 동일 화면: 첫 사본 `image27.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image26.png` | PNG | 흰색 투명 장식 이미지 — 동일 화면: 첫 사본 `image26.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image27.png` | PNG | 풍선을 든 인물 선화 일러스트 — 동일 화면: 첫 사본 `image28.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image3.png` | PNG | 파란 체크·더하기 아이콘 — 동일 화면: 첫 사본 `image3.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image32.gif` | GIF | Google Education 앱 아이콘 애니메이션 — 동일 화면: 첫 사본 `image32.gif` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image34.png` | PNG | Google for Education 로고 — 동일 화면: 첫 사본 `image35.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image36.png` | PNG | Google Workspace 흰색 로고 — 동일 화면: 첫 사본 `image36.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image37.png` | PNG | Gemini 로고 — 동일 화면: 첫 사본 `image37.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image38.png` | PNG | 검정 점무늬 배경 그래픽 — 동일 화면: 첫 사본 `image38.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image4.png` | PNG | 굵게·기울임·밑줄·취소선 아이콘 — 동일 화면: 첫 사본 `image4.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image41.png` | PNG | `Replace with your logo` 템플릿 자리 — 동일 화면: 첫 사본 `image41.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image42.png` | PNG | ChromeOS 로고 — 동일 화면: 첫 사본 `image42.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image43.png` | PNG | Gemini Import code·Notebooks 메뉴 — 동일 화면: 첫 사본 `image49.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image44.png` | PNG | Gemini sparkle 아이콘 — 동일 화면: 첫 사본 `image43.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image45.png` | PNG | 파란색 그라데이션 배경 — 동일 화면: 첫 사본 `image62.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image46.png` | PNG | Gemini 앱 시작 화면 — 동일 화면: 첫 사본 `image45.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image47.png` | PNG | Guided learning 메뉴 배지 — 동일 화면: 첫 사본 `image46.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image48.png` | PNG | 빈 NotebookLM 노트북 화면 — 동일 화면: 첫 사본 `image53.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image49.png` | PNG | Gemini 도구 메뉴와 Guided learning — 동일 화면: 첫 사본 `image51.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image5.png` | PNG | Google Drive 로고 — 동일 화면: 첫 사본 `image7.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image50.png` | PNG | Gemini 업로드·Notebooks 메뉴 — 동일 화면: 첫 사본 `image48.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image51.png` | PNG | Classroom Gemini 리소스 생성 화면 — 동일 화면: 첫 사본 `image47.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image52.png` | PNG | NotebookLM 과학 프로젝트 채팅·Studio — 동일 화면: 첫 사본 `image50.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image53.png` | PNG | NotebookLM 물리 단원 계획 — 동일 화면: 첫 사본 `image54.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image54.png` | PNG | Gemini 로고 — 동일 화면: 첫 사본 `image44.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image55.png` | PNG | Gemini 앱 시작 화면 — 동일 화면: 첫 사본 `image52.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image56.png` | PNG | Gemini 앱 `Hi Steph` 시작 화면 — 동일 화면: 첫 사본 `image57.png` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image57.png` | PNG | NotebookLM 과학 노트·Studio — 동일 화면: 첫 사본 `image58.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image58.jpg` | JPG | 교실의 학생 인물 사진 — 동일 화면: 첫 사본 `image63.jpg` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image59.png` | PNG | Slides Gemini 데스크톱·모바일 예시 — 동일 화면: 첫 사본 `image56.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image6.png` | PNG | Google Workspace 로고 — 동일 화면: 첫 사본 `image33.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image60.png` | PNG | Gemini 5일 수업 순서 생성 응답 — 동일 화면: 첫 사본 `image59.png` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image61.png` | PNG | Gemini 기술 수업 계획 응답 — 동일 화면: 첫 사본 `image64.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image62.png` | PNG | Gemini sparkle 아이콘 — 동일 화면: 첫 사본 `image60.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image63.png` | PNG | Gemini 역사 조사 응답 — 동일 화면: 첫 사본 `image61.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image64.png` | PNG | Gemini Deep Research 보고서 본문 — 동일 화면: 첫 사본 `image70.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image65.png` | PNG | Gemini Deep Research 프롬프트·결과 — 동일 화면: 첫 사본 `image71.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image66.png` | PNG | Gemini Deep Research 소스·조사 계획 — 동일 화면: 첫 사본 `image68.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image67.png` | PNG | Gemini Audio Overview 재생기 — 동일 화면: 첫 사본 `image69.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image68.png` | PNG | Gemini 프로젝트 학습 응답 — 동일 화면: 첫 사본 `image66.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image69.png` | PNG | Gemini `Hello, Alon` 시작 화면 — 동일 화면: 첫 사본 `image73.png` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image70.png` | PNG | Gemini Deep Research 보고서 — 동일 화면: 첫 사본 `image67.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image71.gif` | GIF | Gemini `Dharwas Academy` 조직 시작 GIF — 동일 화면: 첫 사본 `image72.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image72.png` | PNG | Gemini 전문화된 수업 계획 프롬프트 — 동일 화면: 첫 사본 `image78.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image73.png` | PNG | 교육 도구를 그린 선화 일러스트 — 동일 화면: 첫 사본 `image55.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image74.png` | PNG | Gemini 과학 개념 설명 응답 — 동일 화면: 첫 사본 `image74.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image75.png` | PNG | Gemini `New Gem` 편집 화면 — 동일 화면: 첫 사본 `image80.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image76.gif` | GIF | Gemini 조사 계획·결과 GIF — 동일 화면: 첫 사본 `image75.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image78.gif` | GIF | Gemini 대화·응답 생성 GIF — 동일 화면: 첫 사본 `image81.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image79.gif` | GIF | Gemini Deep Research 시작 흐름 GIF — 동일 화면: 첫 사본 `image106.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image8.png` | PNG | Google Calendar 로고 — 동일 화면: 첫 사본 `image5.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image80.png` | PNG | Gemini Deep Research 분할 화면 — 동일 화면: 첫 사본 `image77.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image81.png` | PNG | Google Workspace for Education 로고 — 동일 화면: 첫 사본 `image76.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image82.gif` | GIF | Gemini 포물선 운동 도해 응답 GIF — 동일 화면: 첫 사본 `image79.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image83.gif` | GIF | Guided Learning 적용 전·후 비교 GIF — 동일 화면: 첫 사본 `image92.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image84.gif` | GIF | Gemini 수업 일정 표 생성 GIF — 동일 화면: 첫 사본 `image65.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image85.png` | PNG | Google Gem `Lesson gamifier` 이름·지침·파일 — 동일 화면: 첫 사본 `image109.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image86.png` | PNG | Gem `Instructional material translator` — 동일 화면: 첫 사본 `image83.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image87.png` | PNG | Gem `AI rollout assistant` — 동일 화면: 첫 사본 `image85.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image88.gif` | GIF | Gemini `Learning coach` 어두운 UI GIF — 동일 화면: 첫 사본 `image87.gif` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image89.png` | PNG | Gem `Standards-based lesson planner` — 동일 화면: 첫 사본 `image82.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image90.jpg` | JPG | 성인 발표자 인물 사진 — 동일 화면: 첫 사본 `image96.jpg` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image91.jpg` | JPG | 성인 강사 인물 사진 — 동일 화면: 첫 사본 `image86.jpg` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image92.png` | PNG | Gem `Assignment rubric builder` — 동일 화면: 첫 사본 `image84.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image93.png` | PNG | Gem `Chemistry tutor` — 동일 화면: 첫 사본 `image88.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image94.png` | PNG | Gem `Communication assistant` — 동일 화면: 첫 사본 `image89.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image95.png` | PNG | NotebookLM 소스와 Audio Overview — 동일 화면: 첫 사본 `image94.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image96.png` | PNG | NotebookLM 수업 안내와 채팅 — 동일 화면: 첫 사본 `image98.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image97.png` | PNG | 스피커 아이콘 — 동일 화면: 첫 사본 `image97.png` | 아니요 | 원본 미사용 | 낮음 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image98.png` | PNG | NotebookLM 수업 안내·Audio Overview — 동일 화면: 첫 사본 `image95.png` | 아니요 | 원본 미사용 | 중간: 예시 이름·아바타·계정 UI 가능 | 공개 복사 안 함; 한국어 요약·HTML 재구성 |
| `사본의 사본.pptx!ppt/media/image99.gif` | GIF | Gemini Guided practice 퀴즈 GIF — 동일 화면: 첫 사본 `image90.gif` | 아니요 | 원본 미사용 | 높음: 이름·계정·인물 또는 개인형 데이터 | 비공개; 개인정보 제거 후 HTML 재구성 |

## 사이트 공개 여부

- `assets/images/`에 자료 이미지를 복사하지 않았다.
- SEN스쿨 로그인·계정 선택, Classroom 메인·Gemini 도구·수업 계획, Forms 도우미, Classroom Gem, SEN GPT 에이전트·예약 화면은 모두 HTML·CSS·JavaScript로 재구성한다.
- 제공 자료에는 Google Forms의 `양식 작성 도우미`, SEN GPT `나만의 에이전트`, SEN GPT 예약 기능의 검증 가능한 실제 캡처가 없다. 이 화면들은 자료 기반 사실로 단정하지 않고 교육용 단순화 화면 및 `계정·관리자 설정에 따라 다름` 안내를 사용한다.
- `패들렛 접속 방법`과 연락처가 포함된 `강사 소개` 원본이 추후 추가돼도 공개 이미지로 쓰지 않는다.
