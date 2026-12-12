---
# 사이트 전체에서 공유하는 기본 정보입니다.
# 개별 페이지 문구는 src/content/pages/*.md에서 수정합니다.
site:
  name: "Ludic Core Laboratory"
  shortName: "LCL"
  title: "Ludic Core Laboratory"
  description: "배재대학교 게임공학과 연구실 LCL"
  url: "https://pcugame-lab.github.io"
  github: "https://github.com/pcugame-lab"
  navigation:
    - href: "/"
      label: "홈"
      index: "00"
    - href: "/about/"
      label: "연구실"
      index: "01"
    - href: "/research/"
      label: "연구"
      index: "02"
    - href: "/projects/"
      label: "프로젝트"
      index: "03"
    - href: "/people/"
      label: "구성원"
      index: "04"
    - href: "/contact/"
      label: "문의"
      index: "05"

# 모든 페이지 상단의 공통 헤더
header:
  brandLines:
    - "Ludic Core"
    - "Laboratory"
  brandAriaLabel: "Ludic Core Laboratory 홈"
  desktopNavAriaLabel: "주요 메뉴"
  menuLabel: "메뉴"
  menuOpenAriaLabel: "메뉴 열기"
  mobileNavAriaLabel: "모바일 메뉴"

# 모든 페이지 하단의 공통 푸터
footer:
  titleLines:
    - "재미의 핵심을"
    - "함께 연구합니다."
  navigationLabel: "바로가기"
  connectLabel: "참여·문의"
  githubLabel: "GitHub"
  departmentLabel: "배재대 게임공학과"
  departmentUrl: "https://hakgwa.pcu.ac.kr/game"
  contacts:
    - label: "랩실장"
      email: "2188037@pcu.ac.kr"
    - label: "학과장"
      email: "ysshime@pcu.ac.kr"
  locationNote: "배재대학교 정보과학관(C관) 302호"
  # {year}와 {shortName}은 빌드할 때 실제 값으로 교체됩니다.
  copyrightTemplate: "© {year} {shortName}"
  tagline: "Researching the core of fun."
  backToTopLabel: "맨 위로"
  backToTopAriaLabel: "페이지 맨 위로 이동"

# 화면에는 보이지 않지만 스크린 리더가 읽는 공통 문구
accessibility:
  skipLinkLabel: "본문으로 이동"
  memberInterestsLabel: "관심 연구 분야"
  # {count}는 카드에 표시되지 않은 나머지 태그 수로 교체됩니다.
  projectKeywordsLabel: "프로젝트 키워드"
  researchKeywordsLabel: "연구 키워드"
  participantsLabel: "참여자"
  projectVisualSuffix: "추상 그래픽"
  emailCopiedLabel: "이메일이 복사되었습니다!"

# 푸터 하단에 서명처럼 작게 표시되는 이름 (마지막 단어는 윤곽선으로 표시됩니다)
wordmark:
  - "Ludic"
  - "Core"
  - "Laboratory"

# 홈과 연구실 소개 페이지에서 함께 사용하는 연구실 정보
lab:
  statement: "스스로가 원하는 재미를 만들어낼 수 있을 때까지."
  principles:
    - title: "Fun"
      label: "재미"
      description: "진짜 재미란 무엇인가?"
    - title: "Engineering"
      label: "공학"
      description: "전자기기에서 실행하는 모든 것."
    - title: "Programming"
      label: "프로그래밍"
      description: "지속 가능한 개발을 위하여."
  facts:
    - label: "질문"
      value: "What makes play meaningful?"
    - label: "방법"
      value: "Observe → Build → Verify"
    - label: "결과물"
      value: "Research & Playable Things"
  join:
    title: "함께 연구하기"
    description: "배재대학교 게임공학과에서 재미의 핵심을 함께 탐구하고 직접 만들 구성원과 협업 문의를 환영합니다."
    items:
      - label: "위치"
        value: "배재대학교 정보과학관(C관) 302호"
      - label: "연구 관점"
        value: "게임 · 재미 · 창작 · 예술 · 공학"
      - label: "모집 대상"
        value: "배재대학교 게임공학과 재학생 (문의: 2188037@pcu.ac.kr)"
    primaryAction:
      label: "참여·문의 안내 보기"
      href: "/contact/"
    secondaryAction:
      label: "LCL GitHub 열기"
      href: "https://github.com/pcugame-lab"
---
