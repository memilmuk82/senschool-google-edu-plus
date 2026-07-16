(function () {
  "use strict";

  window.TRAINING_DATA = {
    meta: {
      title: "Google Education Plus와 SEN GPT를 활용한 수업 설계",
      audience: "일반고 교사 대상",
      duration: "50분",
      updatedAt: "2026-07-16"
    },

    accessGuide: {
      padlet: {
        title: "패들렛 접속 방법",
        steps: ["크롬(chrome) 클릭", "주소창에 입력"],
        shortUrl: "bit.ly/26용문고",
        targetUrl: "https://padlet.com/cdl_pad/sen-bit-ly-26-oso1pco1sn36ghnh",
        qrSrc: "./assets/images/qr/padlet.svg"
      },
      attendance: {
        title: "SEN 계정 및 교육연수원 ID 확인",
        description: "원활한 이수 처리를 위해 정보를 입력해 주세요.",
        targetUrl: "https://forms.gle/oBjCSpz12G199t7S9",
        qrSrc: "./assets/images/qr/training-id-form.svg"
      }
    },

    instructor: {
      visible: true,
      contactVisible: true,
      organization: "종로산업정보학교",
      role: "교사",
      name: "이진선",
      careers: [
        "2023-2026 종로산업정보학교 AI컴퓨터과 학과장",
        "2024-2026 AI에듀테크 선도교사단",
        "2024 교실혁명 선도교사",
        "2024 AIEDAP 마스터교원",
        "2025-2026 중부 중등AI디지털기반 역량강화 연수 기획단",
        "SEN스쿨 컨설팅단 및 지원단"
      ],
      phone: "070-4390-8235",
      phoneHref: "tel:07043908235",
      email: "memilmuk82@senedu.kr",
      emailHref: "mailto:memilmuk82@senedu.kr"
    },

    goals: [
      {
        title: "수업 초안 만들기",
        description: "Google 클래스룸의 Gemini로 내 교과 1차시 수업 계획을 작성합니다."
      },
      {
        title: "조건에 맞는 도구 선택하기",
        description: "계정과 메뉴 상태에 따라 Google Forms 또는 SEN GPT 경로를 선택합니다."
      },
      {
        title: "AI 결과 검토하기",
        description: "수업 시간, 학생 활동, 목표와 평가의 연결을 교사가 직접 확인합니다."
      }
    ],

    routes: {
      A: {
        name: "경로 A",
        label: "Google Forms 사용 가능",
        recommendation: "Classroom Gemini → Google Forms → Classroom Gem → 기타 기능 → 결과 검토",
        timeline: [
          { id: "a-login", time: "00~10분", title: "접속과 계정 확인", details: "SEN스쿨 로그인 · senedu.kr 계정 확인 · Google Classroom 진입" },
          { id: "a-map", time: "10~16분", title: "Education Plus 기능 지도", details: "오늘 사용할 기능과 소개만 할 기능 구분" },
          { id: "a-classroom", time: "16~28분", title: "Google 클래스룸의 Gemini", details: "‘수업 계획 개요 작성’ 공통 핵심 실습" },
          { id: "a-forms", time: "28~36분", title: "Google Forms", details: "‘양식 작성 도우미’로 출구표 생성" },
          { id: "a-gems", time: "36~42분", title: "Classroom Gem", details: "만들기 · 첨부 · 학생 활용 시연" },
          { id: "a-quick", time: "42~47분", title: "EDU+ 기능 빠른 소개", details: "YouTube 질문 · 연습 세트 · 원본성 보고서 · Add-ons · Docs/Slides/Vids" },
          { id: "a-close", time: "47~50분", title: "검토와 마무리", details: "AI 결과 검토 원칙과 다음 행동 정리" }
        ]
      },
      B: {
        name: "경로 B",
        label: "Google Forms 메뉴 없음",
        recommendation: "Classroom Gemini → SEN GPT 나만의 에이전트 → Classroom Gem·기타 기능 → 예약 시연",
        timeline: [
          { id: "b-login", time: "00~10분", title: "접속과 계정 확인", details: "SEN스쿨 로그인 · senedu.kr 계정 확인 · Google Classroom 진입" },
          { id: "b-map", time: "10~16분", title: "Education Plus 기능 지도", details: "오늘 사용할 기능과 소개만 할 기능 구분" },
          { id: "b-classroom", time: "16~28분", title: "Google 클래스룸의 Gemini", details: "‘수업 계획 개요 작성’ 공통 핵심 실습" },
          { id: "b-agent", time: "28~41분", title: "SEN GPT 나만의 에이전트", details: "내 교과 수업 설계 도우미 만들기 · 시험 · 수정" },
          { id: "b-quick", time: "41~47분", title: "Classroom Gem과 EDU+ 소개", details: "Gem 시연과 나머지 기능 빠른 안내" },
          { id: "b-close", time: "47~50분", title: "예약 기능과 마무리", details: "예약 작업 시연 · 결과 검토 원칙" }
        ]
      }
    },

    featureGroups: [
      { id: "lesson-design", name: "수업 설계", description: "목표·활동·자료의 초안을 빠르게 구성" },
      { id: "student-learning", name: "학생 학습", description: "학생이 질문하고 연습하며 스스로 점검" },
      { id: "assessment", name: "평가와 피드백", description: "이해도를 확인하고 근거 중심으로 검토" },
      { id: "workspace", name: "Workspace 제작 도구", description: "문서·슬라이드·영상·양식 제작 보조" }
    ],

    features: [
      {
        id: "classroom-gemini-plan",
        name: "클래스룸의 Gemini · 수업 계획 개요 작성",
        group: "lesson-design",
        status: "supported",
        sessionType: "practice",
        routePractice: ["A", "B"],
        description: "교과·학년·주제·시간·학생 수준을 바탕으로 1차시 수업 계획 초안을 만듭니다.",
        cautions: ["생성 결과는 초안", "성취기준 임의 생성 여부 확인"]
      },
      {
        id: "classroom-gemini-tools",
        name: "클래스룸의 Gemini · 다른 도구",
        group: "lesson-design",
        status: "supported",
        sessionType: "demo",
        description: "흥미로운 유인 요소, 퀴즈, 오개념, 텍스트 수준 조정 도구를 빠르게 살펴봅니다.",
        cautions: ["계정과 업데이트에 따라 도구 목록이 다를 수 있음"]
      },
      {
        id: "classroom-gems",
        name: "Classroom에서 Gem 만들기·첨부",
        group: "student-learning",
        status: "supported",
        sessionType: "demo",
        description: "학급 자료 또는 특정 과제에 맞춘 학생용 AI 도우미를 연결합니다.",
        cautions: ["학생 개인정보·세특 자료 사용 금지", "공유 범위 확인"]
      },
      {
        id: "youtube-questions",
        name: "YouTube 양방향 질문",
        group: "student-learning",
        status: "supported",
        sessionType: "intro",
        description: "동영상 중간에 질문을 넣은 활동의 학생 화면을 체험합니다.",
        cautions: ["오늘은 직접 제작하지 않음"]
      },
      {
        id: "practice-sets",
        name: "연습 세트",
        group: "student-learning",
        status: "supported",
        sessionType: "intro",
        description: "학생이 풀이 과정에서 도움과 피드백을 받는 연습 활동입니다.",
        cautions: ["기능 소개만 진행"]
      },
      {
        id: "originality-reports",
        name: "원본성 보고서",
        group: "assessment",
        status: "supported",
        sessionType: "intro",
        description: "인터넷·도서·학교 저장소와 제출물의 텍스트 일치를 확인합니다.",
        cautions: ["AI 생성 탐지 기능이라고 표현하지 않음"]
      },
      {
        id: "forms-gemini",
        name: "Google Forms · 양식 작성 도우미",
        group: "assessment",
        status: "precheck",
        sessionType: "conditional",
        routePractice: ["A"],
        description: "버튼이 보이는 계정에서는 일반 양식으로 출구표를 생성합니다.",
        cautions: ["자동 정답·점수 생성 영어 알파 기능과 구분", "2분 이상 막히면 경로 B로 전환"]
      },
      {
        id: "addons",
        name: "Classroom Add-ons",
        group: "assessment",
        status: "supported",
        sessionType: "intro",
        description: "Classroom 안에서 제3자 교육 도구를 연결합니다.",
        cautions: ["관리자 설치", "제3자 로그인", "별도 구독 가능"]
      },
      {
        id: "docs-gemini",
        name: "Google Docs의 Gemini",
        group: "workspace",
        status: "partial",
        sessionType: "intro",
        description: "문서 초안·요약 등 대표 활용 사례만 소개합니다.",
        cautions: ["모든 기능이 한국어라고 단정하지 않음"]
      },
      {
        id: "slides-gemini",
        name: "Google Slides의 Gemini",
        group: "workspace",
        status: "partial",
        sessionType: "intro",
        description: "슬라이드 제작 보조의 대표 사례만 소개합니다.",
        cautions: ["기능별 언어 제공 상태가 다를 수 있음"]
      },
      {
        id: "vids-gemini",
        name: "Google Vids의 Gemini",
        group: "workspace",
        status: "account-check",
        sessionType: "optional",
        description: "영상 초안 제작 가능성을 소개하되 실제 계정 제공 여부를 먼저 확인합니다.",
        cautions: ["계정 확인 필요", "모든 기능의 한국어 지원을 단정하지 않음"]
      }
    ],

    excludedFeatures: [
      { name: "Gemini 앱의 @Classroom", reason: "Google 클래스룸 내부의 Gemini와 혼동하지 않도록 한국어 핵심 실습에서 제외" },
      { name: "Classroom 루브릭 파일 자동 변환", reason: "영어 전용" },
      { name: "학생 서면 과제의 Gemini 피드백 초안", reason: "영어 전용" },
      { name: "Classroom 오디오 수업 생성", reason: "영어 전용" },
      { name: "Read Along의 Gemini 이야기 생성", reason: "영어 중심이며 일반고 활용도가 낮음" },
      { name: "Gemini in Meet 자동 회의록", reason: "Education Plus 본 기능이 아닌 Google AI Pro for Education 영역" },
      { name: "Gemini in Drive", reason: "Education Plus 본 기능이 아닌 Google AI Pro for Education 영역" },
      { name: "Gemini in Sheets", reason: "Education Plus 본 기능이 아닌 Google AI Pro for Education 영역" },
      { name: "Gemini in Chat", reason: "Education Plus 본 기능이 아닌 Google AI Pro for Education 영역" }
    ],

    prompts: {
      classroomPlan: `교과: 정보\n학년: 고등학교 1학년\n수업 주제: 생성형 AI의 결과를 검증해야 하는 이유\n수업 시간: 50분\n학생 수준: 초급과 중급이 섞여 있음\n학생이 보여 주어야 할 기능:\nAI가 생성한 답변에서 사실, 추론, 확인이 필요한 주장을 구분할 수 있음`,
      formsExitTicket: `고등학교 수업이 끝난 뒤 학생의 이해도와\n다음 차시 지원 요구를 확인하는 출구표를 만들어 주세요.\n\n구성:\n- 객관식 3문항\n- 5점 척도 1문항\n- 서술형 1문항\n\n학생 이름이나 민감한 개인정보는 요구하지 마세요.`,
      senAgentInstruction: `당신은 일반고 교사의 수업 준비를 돕는 수업 설계 에이전트입니다.\n\n사용자가 교과, 학년, 수업 주제, 수업 시간, 학생 수준을 입력하면\n다음 내용을 작성합니다.\n\n1. 핵심 학습 목표\n2. 도입 질문 2개\n3. 학생 활동 1개\n4. 예상되는 오개념 또는 어려움\n5. 형성평가 문항 3개\n6. 다음 차시 연결 질문 1개\n\n다음 원칙을 지킵니다.\n\n- 수업 시간 안에 실행 가능한 활동만 제안합니다.\n- 별도의 유료 서비스나 복잡한 준비물이 필요한 활동은 피합니다.\n- 학생이 직접 생각하거나 작성하는 활동을 포함합니다.\n- 성취기준은 사용자가 제공하지 않으면 임의로 만들지 않습니다.\n- 결과는 교사가 검토하고 수정할 수 있는 초안으로 제공합니다.\n- 실제 학생 개인정보를 요구하지 않습니다.`,
      senAgentTest: `교과:\n학년:\n수업 주제:\n수업 시간:\n학생 수준:\n원하는 활동:`,
      senAgentRevision: `설명이 너무 많습니다.\n학생이 직접 자료를 비교하고 판단하는 활동으로 수정해 주세요.`,
      schedule: `매주 월요일 오전 7시에\n이번 주 수업 준비 점검 항목을 정리해 주세요.\n\n- 이번 주 진도\n- 이전 차시 이해 여부\n- 학생이 어려워한 개념\n- 준비물\n- 형성평가 계획`
    }
  };
})();
