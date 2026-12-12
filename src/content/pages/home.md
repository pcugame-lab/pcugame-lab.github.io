---
page: "home"

# 홈 첫 화면: 세 줄 제목, 소속, 연구실 이름, 한 문장 소개
hero:
  # word는 큰 글자, suffix는 조사, annotation은 작은 영문 주석입니다.
  lines:
    - word: "재미"
      suffix: "의"
      annotation: "Ludic"
    - word: "핵심"
      suffix: "을"
      annotation: "Core"
    - word: "연구하다"
      suffix: ""
      annotation: "Laboratory"
  metaPrimary: "배재대학교 게임공학과"
  metaSecondary: "Ludic Core Laboratory"
  # 연구실 소개(about.md) 본문에서 가져온 한 문장입니다.
  description: "게임 디자인, 플레이어 경험, 창의적 기술을 가로지르며\n“왜 재미있는가”라는 질문을 구체적인 설계와 실험으로 연결합니다."
  aboutLinkLabel: "연구실 더 알아보기"

# 세 가지 관점 (항목은 site/global.md의 lab.principles에서 가져옵니다)
method:
  title: "재미를 만드는 세 가지 관점을 연결합니다."

# 최근 활동: 조회할 때마다 최신 연도의 연구·프로젝트 중 하나를 대표로 소개합니다.
activity:
  title: "최근 활동"
  researchLabel: "연구"
  projectLabel: "프로젝트"
  researchLinkLabel: "모든 연구 보기"
  projectsLinkLabel: "모든 프로젝트 보기"
  detailLabel: "자세히 보기"
  emptyLabel: "홈에 표시할 활동이 아직 없습니다."

news:
  title: "최근 소식"
  items:
    - date: "2026"
      category: "논문"
      title: "「Unity SRP Batcher 활성화에 따른 텍스처 아틀라스의 성능 영향 분석」 DBpia 등재"
      href: "/research/2026-1-23-han-jisung-1/"
    - date: "2026"
      category: "연구"
      title: "자연어 기획서 기반 Unity 씬 생성 파이프라인 Design-to-Data 연구 진행"
      href: "/research/design-to-data/"
    - date: "2026"
      category: "프로젝트"
      title: "배재대학교 게임공학과 역대 산출물 아카이브 구축 진행"
      href: "/projects/game-engineering-archive/"

# 구성원: 연구실장을 먼저, 나머지 구성원은 이름과 직책만 보여 줍니다.
people:
  title: "구성원"
  description: "서로 다른 관점이 하나의 재미를 만듭니다."
  # {count}는 올해 등록된 구성원 수로 교체됩니다.
  countTemplate: "{count}명"
  linkLabel: "구성원 전체 보기"
---
