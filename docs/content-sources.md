# 콘텐츠 사실 검증 및 공식 출처

- 확인 기준일: **2026-07-16 (KST)**
- 확인 범위: 이 연수에서 소개하거나 제외하는 Google 기능의 제공 버전, 지원 언어, 관리자 조건, 안전한 설명 방식
- 온라인 근거 범위: 사용자가 지정한 Google 공식 도메인인 `support.google.com`, `workspaceupdates.googleblog.com`, `edu.google.com`, `workspace.google.com`만 사용
- 확인하지 못한 범위: 실제 `senedu.kr` 테넌트의 라이선스 할당, 관리자 설정, 단계적 출시 상태, 참가자별 메뉴 노출 여부

## 판정 원칙

1. Google 공식 한국어 도움말을 우선했습니다.
2. 한국어 문서가 없거나 새 기능의 출시 범위를 보완해야 할 때만 Google 공식 영문 도움말·Workspace Updates를 사용했습니다.
3. 공식 문서에서 제품 수준으로 제공된다고 해도 실제 학교 계정에서 메뉴가 보인다고 단정하지 않습니다. 라이선스 할당, 관리자 설정, 연령 설정, 단계적 출시 상태가 모두 영향을 줄 수 있습니다.
4. `한국어 지원`은 해당 기능 전체가 한국어라는 뜻으로 쓰지 않습니다. 기능별 언어표에 한국어가 명시된 기능만 구체적으로 적습니다.
5. 실제 `senedu.kr` 화면에서 확인하지 못한 메뉴명은 **“계정·관리자 설정에 따라 다름”**, **“연수 전 실제 계정 확인 필요”**로 표시합니다.
6. AI가 만든 결과는 학생에게 제공하기 전에 교사가 사실성, 수업 맥락, 학교 정책에 맞게 검토·수정해야 한다고 안내합니다.

## 사이트 공통 주의 문구

다음 문구를 기능 카드와 모사 화면에 공통으로 사용할 수 있습니다.

> 공식 문서에서 지원되는 기능이라도 실제 메뉴 노출은 계정의 라이선스 할당, 관리자 설정, 연령 설정 및 단계적 출시에 따라 다를 수 있습니다.

> AI가 만든 결과는 초안입니다. 학생에게 제공하기 전에 사실, 수업 맥락, 개인정보 및 학교 정책을 확인하세요.

## 기능별 검증 요약

| 기능 | 2026-07-16 공식 문서 기준 | 사이트에 쓸 안전한 표현 | 연수 전 확인/TODO | 주요 공식 근거 |
|---|---|---|---|---|
| Google 클래스룸의 Gemini | Google Workspace for Education **모든 버전**, 만 18세 이상, Gemini 앱 지원 국가, 클래스룸 지원 언어에서 제공. 웹에서 수업 계획 개요, 관심 유도 문구, 퀴즈, 텍스트 수준 조정, 오개념 대응 등을 안내함 | “클래스룸의 Gemini에서 수업 자료 초안을 만들 수 있습니다. 오늘은 ‘수업 계획 개요 작성’을 연습합니다.” | `senedu.kr`에서 `classroom.google.com/ai` 접근, 교사 역할, 18세 이상 설정, 관리자 허용 여부 확인 | [Google 클래스룸의 Gemini](https://support.google.com/edu/classroom/answer/15410566?hl=ko) |
| Google Forms의 Gemini | Education Plus, Teaching and Learning, Google AI Pro for Education 대상 기능. `양식 작성 도우미`와 `질문 추천`은 한국어 지원. 새 양식·데스크톱에서 사용하며 단계적으로 출시됨 | “새 양식에서 ‘양식 작성 도우미’가 보이면 일반 양식 형태의 출구표를 만듭니다.” | 실제 계정에서 버튼 노출 확인. 없으면 2분 이내 경로 B로 전환 | [Google Forms의 Gemini로 양식 만들기](https://support.google.com/docs/answer/16346789?hl=ko), [Gemini 기반 Google Workspace 지원 언어](https://support.google.com/docs/answer/14925782?hl=ko), [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko) |
| Forms의 자동 정답·점수 퀴즈 생성 | 공식 도움말에서 Gemini 알파/Workspace Experiments, 관리자 허용 필요, **영어 전용**으로 구분됨 | “오늘은 한국어 일반 양식 생성까지만 다룹니다. 자동 정답·점수 생성 퀴즈와는 다른 기능입니다.” | 핵심 실습에서 제외 | [Google Forms의 Gemini로 양식 만들기](https://support.google.com/docs/answer/16346789?hl=ko) |
| Classroom Gems 만들기·첨부 | Workspace for Education 계정에서 만들 수 있으며 교사·학생 모두 Gemini 액세스와 Gem 공유가 관리자에게 허용되어야 함. `수업 과제 → 만들기 → Gem` 또는 과제/자료의 `첨부 → Gem`; 기존 Gem 선택 또는 새 Gem·템플릿·수업 콘텐츠 사용 가능 | “Gem은 Gemini의 맞춤 버전입니다. 수업 학습 도구로 두거나 특정 과제·자료에 첨부할 수 있습니다.” | 교사·학생 OU의 Gemini 및 Gem 공유 설정, 소스 파일 학생 권한 확인 | [Google 클래스룸에서 NotebookLM과 Gem 생성 및 할당하기](https://support.google.com/edu/classroom/answer/16534159?hl=ko), [Educators can now create and assign NotebookLM and Gems in Google Classroom](https://workspaceupdates.googleblog.com/2025/09/educators-create-gems-notebooks-google-classroom.html) |
| YouTube 동영상용 양방향 질문 | Education Plus 또는 Teaching and Learning Upgrade 필요. 관리자가 YouTube를 사용 설정해야 함. 자동 채점과 수업 통계 지원 | “미리 만든 동영상 활동의 학생 경험을 짧게 확인합니다. 직접 제작은 오늘 생략합니다.” | 관리자 YouTube 허용 및 리소스 메뉴 노출 확인 | [Google 클래스룸의 YouTube 동영상용 양방향 질문에 관해 알아보기](https://support.google.com/edu/classroom/answer/14010140?hl=ko), [클래스룸 리소스에 대해 알아보기](https://support.google.com/edu/classroom/answer/14199523?hl=ko) |
| 연습 세트 | Education Plus 또는 Teaching and Learning Upgrade 필요. 양방향 과제, 자동 채점, 수업 통계 제공 | “반복 연습과 즉시 피드백을 위한 양방향 과제 기능입니다. 오늘은 위치와 활용 사례만 소개합니다.” | 실제 계정의 `리소스 → 새 연습 세트` 노출 확인 | [연습 세트 알아보기](https://support.google.com/edu/classroom/answer/13455950?hl=ko), [연습 세트 만들기 또는 수정, 삭제, 공유하기](https://support.google.com/edu/classroom/answer/13455315?hl=ko) |
| 원본성 보고서 | Docs, Slides, Word 파일을 인터넷 웹페이지·도서와 비교. 관리자가 교내 일치 항목을 사용 설정한 경우 학교/교육구의 이전 제출물도 확인. 한국어 계정 지원 | “인터넷, 도서, 그리고 설정된 경우 학교 저장소와의 **텍스트 일치**를 확인하는 기능입니다.” | **AI 생성 탐지 기능이라고 표현하지 않음** | [과제에 원본성 보고서 실행하기](https://support.google.com/edu/classroom/answer/9335819?hl=ko), [원본성 보고서 및 개인 정보 보호](https://support.google.com/edu/classroom/answer/9424252?hl=ko) |
| Classroom Add-ons | Education Plus 또는 Teaching and Learning Upgrade 필요. 관리자 설치/허용 목록/API 관리가 관련되며 일부 Add-on은 별도 구독 필요 | “관리자가 허용한 외부 학습 도구를 클래스룸 과제에 연결합니다. 제품에 따라 별도 구독이 필요할 수 있습니다.” | 개별 Add-on의 별도 로그인·라이선스 요구는 제공업체별로 확인 | [클래스룸 부가기능 설치 및 허용 목록에 추가하기](https://support.google.com/edu/classroom/answer/12351654?hl=ko) |
| Google Docs의 Gemini | Education Plus에 맞춤 문서, 글쓰기 도우미, 문서 요약, 작성·수정 기능이 표기됨. 한국어는 생성 도우미, 이미지 생성, 측면 패널 등에 지원되지만 모든 기능에 지원되지는 않음 | “Docs의 Gemini는 일부 기능을 한국어로 사용할 수 있습니다. 기능별 지원 언어와 계정 제공 여부가 다릅니다.” | 실제 계정에서 Gemini 아이콘 및 필요한 세부 기능 확인 | [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko), [Gemini 기반 Google Workspace 지원 언어](https://support.google.com/docs/answer/14925782?hl=ko) |
| Google Slides의 Gemini | Education Plus에 이미지 생성과 슬라이드 생성·수정이 표기됨. 측면 패널, 이미지 생성·수정, 콘텐츠 개선은 한국어 지원. 완전한 프레젠테이션 생성 등 일부 새 기능은 영어 전용 | “Slides의 Gemini도 일부 기능만 한국어를 지원합니다. 오늘은 대표 활용 사례만 소개합니다.” | 실제 계정에서 세부 기능 확인; ‘모든 기능 한국어’ 표현 금지 | [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko), [Gemini 기반 Google Workspace 지원 언어](https://support.google.com/docs/answer/14925782?hl=ko), [Google Slides의 Gemini로 슬라이드 생성하기](https://support.google.com/docs/answer/16961475?hl=ko) |
| Google Vids의 Gemini | 최신 기능별 가용성 표에 Education Plus가 포함되며 관리자가 액세스와 생성형 AI 기능을 끌 수 있음. 이미지 생성·수정, AI 내레이션, AI 아바타는 한국어 지원 목록에 포함되지만 기타 기능은 영어 전용일 수 있음 | “Vids는 일부 기능이 한국어를 지원하지만 계정·관리자 설정과 기능별 언어가 다릅니다. 실제 계정 확인이 필요합니다.” | `senedu.kr` 제공 여부와 메뉴 노출 확인. 계정 확인 전 실습 기능으로 단정하지 않음 | [Google Vids의 Gemini 기능 사용 가능 여부 알아보기](https://support.google.com/docs/answer/15609411?hl=ko), [Gemini 기반 Google Workspace 지원 언어](https://support.google.com/docs/answer/14925782?hl=ko) |

## 핵심 기능 상세 메모

### 1. Google 클래스룸의 Gemini

공식 한국어 도움말은 다음 사항을 명시합니다.

- 현재 Education Plus에만 한정되지 않고 **Google Workspace for Education 모든 버전**에서 사용할 수 있습니다.
- 만 18세 이상이며 Gemini 앱이 지원되는 국가의 사용자에게 클래스룸 지원 언어로 제공됩니다.
- 웹 기능에는 `수업 계획 개요 작성`, `흥미로운 관심 유도 문구 작성`, `퀴즈 생성`, `텍스트 수준 조정`, `어휘 목록 만들기`, `기준표 만들기`, `일반적인 오해 바로잡기`, `프로젝트 아이디어 브레인스토밍`, `텍스트 번역`, `초이스 보드 만들기`, `정보 텍스트 작성`, `이야기 작성` 등이 포함됩니다.
- 모바일과 웹의 기능 목록은 서로 다릅니다.
- 생성 결과를 학생에게 할당하기 전에 맥락과 학교 정책에 맞게 확인·수정해야 합니다.

따라서 이 사이트에서는 Education Plus 대상 연수라는 맥락은 유지하되, 이 기능을 **“Education Plus 독점 기능”이라고 쓰지 않습니다.**

권장 문구:

> 학교 계정으로 클래스룸의 Gemini 페이지를 열고 ‘수업 계획 개요 작성’을 선택하세요. 메뉴가 보이지 않으면 교사 역할, 만 18세 이상 설정 및 관리자 허용 여부를 확인한 뒤 다음 활동으로 이동하세요.

### 2. Google Forms의 Gemini

공식 문서에서 확인되는 구분은 다음과 같습니다.

- `양식 작성 도우미`: 한국어 지원 목록에 포함됩니다.
- `질문 추천`: 한국어 지원 목록에 포함됩니다.
- 대상 계정: Education Plus, Teaching and Learning, Google AI Pro for Education.
- 사용 환경: 현재 데스크톱, 새 양식에서 시작.
- 출시 상태: 단계적으로 출시되므로 요건을 충족해도 아직 보이지 않을 수 있습니다.
- 여러 섹션을 한 번에 만드는 기능과 기존 양식을 수정하는 기능에는 제한이 안내되어 있습니다.
- 자동 정답과 점수까지 생성하는 퀴즈 기능은 Gemini 알파/Workspace Experiments의 영어 전용 기능으로 별도 구분됩니다.

권장 실패 대응:

1. 새 양식인지 확인합니다.
2. 학교 계정인지 확인합니다.
3. 계정에 Education Plus 또는 대상 라이선스가 할당되었는지 확인합니다.
4. 관리자 설정과 단계적 출시 상태를 확인합니다.
5. 2분 이상 해결되지 않으면 SEN GPT 나만의 에이전트 실습으로 이동합니다.

### 3. Classroom Gems

공식 한국어 도움말에서 확인되는 경로와 제한은 다음과 같습니다.

- 경로 1: `수업 과제 → 만들기 → Gem`
- 경로 2: 과제 또는 자료 작성 화면의 `첨부 → Gem`
- 기존 Gem을 선택하거나 새 Gem을 만들 수 있습니다.
- 새 Gem에는 `학습 도우미`, `퀴즈`, `브레인스토밍 도우미`, `실제 사례와 연결하기` 템플릿이 제공됩니다.
- 게시된 수업 콘텐츠를 선택하여 지식 파일로 가져올 수 있습니다.
- Gem은 최대 10개의 소스 문서를 지원합니다.
- 교사와 학생 모두 관리자에게 Gemini 액세스와 Gem 공유를 허용받아야 합니다.
- 학생은 Gem의 소스와 요청 사항을 읽기 전용으로 볼 수 있으며, Gem이 소스 내용을 활용하려면 학생에게 소스 접근 권한이 있어야 합니다.
- 클래스룸 게시물을 삭제해도 Gemini에서 학생의 Gem 접근 권한이 바로 삭제되지는 않습니다. 접근을 제거하려면 Gemini의 Gem 공유 설정도 확인해야 합니다.
- 개인 Google 계정은 클래스룸을 통해 생성·할당된 Gem에 접근할 수 없습니다.

개인정보·공유 주의 문구:

> 실제 학생 개인정보, 세특 자료, 상담 기록을 지식 파일로 사용하지 마세요. 학생에게 보이는 소스와 요청 사항, 원본 파일 권한, Gem 공유 범위를 게시 전에 확인하세요.

### 4. 원본성 보고서

공식 문서가 설명하는 비교 대상은 인터넷상의 웹페이지와 책, 그리고 관리자가 교내 일치 항목을 사용 설정한 경우 학교·교육구의 과거 학생 제출물입니다. 따라서 다음 표현을 사용합니다.

- 사용: “텍스트 일치 확인”, “출처 누락이나 의도하지 않은 표절을 검토하는 보조 기능”
- 사용하지 않음: “AI 생성 탐지”, “AI가 쓴 글 판별”, “표절을 확정”

### 5. Docs·Slides·Vids의 한국어 범위

`Gemini 기반 Google Workspace 지원 언어` 문서는 제품 이름이 아니라 **세부 기능별로** 언어를 나눕니다. 따라서 카드에는 모두 `일부 한국어 지원` 배지를 사용합니다.

- Docs: 측면 패널·생성 도우미·이미지 생성은 한국어가 포함되지만 `글쓰기 도우미` 언어 목록에는 한국어가 포함되지 않습니다.
- Slides: 측면 패널·이미지 생성/수정·콘텐츠 개선은 한국어가 포함됩니다. 일부 알파/Experiments 기능은 영어 전용입니다.
- Vids: 이미지 생성/수정, AI 내레이션, AI 아바타에는 한국어가 포함됩니다. 문서에 따로 열거되지 않은 기타 Gemini 기능은 영어 전용일 수 있습니다.

## 오늘 연수에서 제외하는 기능 검증

| 제외 기능 | 제외 근거 | 사이트에 쓸 표현 | 공식 근거 |
|---|---|---|---|
| Gemini 앱의 `@Classroom` | Google 클래스룸 연결 앱은 현재 영어 전용이며, 관리자 허용·활동 기록 설정·만 18세 이상 조건이 있음. 클래스룸 내부 Gemini와 다른 기능 | “현재 영어 전용인 Gemini 앱 연결 기능입니다. 오늘 한국어 핵심 실습에서는 제외합니다.” | [직장 또는 학교 Google 계정으로 Gemini에 연결된 앱 사용하기](https://support.google.com/gemini/answer/14959807?co=GENIE.Platform%3DDesktop&hl=ko), [Make Gemini more helpful and relevant to your teaching goals with the Google Classroom app in Gemini](https://workspaceupdates.googleblog.com/2026/06/classroom-app-in-gemini.html) |
| Classroom 기준표 파일 자동 변환 | Classroom 전반의 Gemini 기능 중 영어 전용 목록에 포함 | “영어 전용이므로 오늘 제외합니다.” | [Google 클래스룸의 Gemini](https://support.google.com/edu/classroom/answer/15410566?hl=ko) |
| 학생 수기 과제의 Gemini 의견 초안 | Education Plus/T&L 대상이지만 영어 전용 묶음에 포함 | “영어 전용이므로 오늘 제외합니다.” | [Google 클래스룸의 Gemini](https://support.google.com/edu/classroom/answer/15410566?hl=ko) |
| Classroom 오디오 수업 만들기 | 공식 문서에 현재 영어 전용이라고 명시 | “영어 전용이므로 오늘 제외합니다.” | [Google 클래스룸의 Gemini](https://support.google.com/edu/classroom/answer/15410566?hl=ko) |
| Read Along의 Gemini 이야기 생성 | Classroom 전반의 Gemini 기능 중 영어 전용 목록에 포함. 일반고 연수 우선순위도 낮음 | “영어 전용이며 오늘 일반고 핵심 경로에서는 제외합니다.” | [Google 클래스룸의 Gemini](https://support.google.com/edu/classroom/answer/15410566?hl=ko) |
| Gemini in Meet 자동 회의록 | 한국어 자체는 지원되지만 Education Plus 기능 표에는 없고 Google AI Pro for Education에 표기됨 | “한국어 지원과 Education Plus 포함 여부는 별개입니다. 현재 EDU+ 핵심 기능 지도에서는 제외합니다.” | [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko), [Gemini 기반 Google Workspace 지원 언어](https://support.google.com/docs/answer/14925782?hl=ko) |
| Gemini in Drive | Drive의 AI 개요·Gemini에게 물어보기·PDF 오디오 오버뷰가 Education Plus가 아니라 Google AI Pro for Education에 표기됨 | “현재 EDU+ 범위가 아니라 Google AI Pro for Education 영역이므로 제외합니다.” | [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko) |
| Gemini in Sheets | AI 함수·향상된 스마트 입력·데이터 분석이 Education Plus가 아니라 Google AI Pro for Education에 표기됨 | “현재 EDU+ 범위가 아니라 Google AI Pro for Education 영역이므로 제외합니다.” | [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko) |
| Gemini in Chat | AI 개요·질문·자동 번역·대화 요약이 Education Plus가 아니라 Google AI Pro for Education에 표기됨 | “현재 EDU+ 범위가 아니라 Google AI Pro for Education 영역이므로 제외합니다.” | [Gemini 기반 Google Workspace 시작하기](https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko) |

## 미확인 항목과 연수 전 TODO

공식 제품 문서만으로 다음 항목은 확인할 수 없습니다.

- [ ] 실제 `senedu.kr` 교사 계정에 Education Plus 라이선스가 개별 할당되어 있는지
- [ ] 참가자 계정이 만 18세 이상으로 지정되어 있는지
- [ ] `classroom.google.com/ai` 및 클래스룸 Gemini 메뉴가 관리자에게 허용되어 있는지
- [ ] Google Forms 새 양식에 `양식 작성 도우미`가 실제로 노출되는지
- [ ] Classroom에서 Gem을 만들고 공유할 수 있도록 교사·학생 OU의 Gemini와 Gem 공유가 모두 켜져 있는지
- [ ] 학생이 Gem 지식 파일에 접근할 수 있도록 원본 파일 권한이 설정되어 있는지
- [ ] YouTube 서비스와 Classroom 리소스 메뉴가 허용되어 있는지
- [ ] 연습 세트, 원본성 보고서, Classroom Add-ons 메뉴가 실제 계정에 노출되는지
- [ ] Google Vids 및 필요한 세부 Gemini 기능이 실제 계정에 제공되는지
- [ ] 개별 Classroom Add-on이 별도 공급자 계정 로그인 또는 추가 라이선스를 요구하는지
- [ ] Google 제품 업데이트 이후 실제 한국어 메뉴명이 이 문서와 동일한지

권장 사전 점검은 연수 전날 또는 당일 강사 계정으로 수행하고, 화면이 다르면 사이트에 **“계정·관리자 설정에 따라 다름”** 배지를 유지합니다.

## 공식 출처 목록

모든 링크는 2026-07-16에 확인했습니다.

1. **Google 클래스룸의 Gemini**  
   <https://support.google.com/edu/classroom/answer/15410566?hl=ko>
2. **Google 클래스룸에서 NotebookLM과 Gem 생성 및 할당하기**  
   <https://support.google.com/edu/classroom/answer/16534159?hl=ko>
3. **Educators can now create and assign NotebookLM and Gems in Google Classroom**  
   <https://workspaceupdates.googleblog.com/2025/09/educators-create-gems-notebooks-google-classroom.html>
4. **Google Forms의 Gemini로 양식 만들기**  
   <https://support.google.com/docs/answer/16346789?hl=ko>
5. **Gemini 기반 Google Workspace 지원 언어**  
   <https://support.google.com/docs/answer/14925782?hl=ko>
6. **Gemini 기반 Google Workspace 시작하기 — Education**  
   <https://support.google.com/meet/answer/13952129?co=DASHER._Family%3DEducation&hl=ko>
7. **Google Vids의 Gemini 기능 사용 가능 여부 알아보기**  
   <https://support.google.com/docs/answer/15609411?hl=ko>
8. **Google Slides의 Gemini로 슬라이드 생성하기**  
   <https://support.google.com/docs/answer/16961475?hl=ko>
9. **클래스룸 리소스에 대해 알아보기**  
   <https://support.google.com/edu/classroom/answer/14199523?hl=ko>
10. **Google 클래스룸의 YouTube 동영상용 양방향 질문에 관해 알아보기**  
    <https://support.google.com/edu/classroom/answer/14010140?hl=ko>
11. **연습 세트 알아보기**  
    <https://support.google.com/edu/classroom/answer/13455950?hl=ko>
12. **연습 세트 만들기 또는 수정, 삭제, 공유하기**  
    <https://support.google.com/edu/classroom/answer/13455315?hl=ko>
13. **과제에 원본성 보고서 실행하기**  
    <https://support.google.com/edu/classroom/answer/9335819?hl=ko>
14. **원본성 보고서 및 개인 정보 보호**  
    <https://support.google.com/edu/classroom/answer/9424252?hl=ko>
15. **클래스룸 부가기능 설치 및 허용 목록에 추가하기**  
    <https://support.google.com/edu/classroom/answer/12351654?hl=ko>
16. **직장 또는 학교 Google 계정으로 Gemini에 연결된 앱 사용하기**  
    <https://support.google.com/gemini/answer/14959807?co=GENIE.Platform%3DDesktop&hl=ko>
17. **Make Gemini more helpful and relevant to your teaching goals with the Google Classroom app in Gemini**  
    <https://workspaceupdates.googleblog.com/2026/06/classroom-app-in-gemini.html>
18. **Education Plus Edition — Google for Education**  
    <https://edu.google.com/workspace-for-education/editions/education-plus/>

## 사용자 제공 영문 가이드 처리 원칙

`tmp/`의 영문 Google 교육 가이드는 화면 구조, 기능 흐름, 활용 아이디어 참고용으로만 사용합니다. 해당 자료만으로 한국어 지원, Education Plus 포함 여부, `senedu.kr`의 실제 메뉴명이나 관리자 설정을 단정하지 않습니다.

특히 `Proprietary + Confidential` 표시가 있는 PPTX/PDF 슬라이드는 공개 웹사이트에 전체 이미지로 게시하지 않습니다. 필요한 내용은 한국어로 요약하고 자체 HTML·CSS 교육용 화면으로 재구성하며, 필요한 경우 문서 제목과 해당 페이지 범위만 출처로 적습니다.
