# 직접 작성할 때

## 프로젝트를 추가할 때

1. **프로젝트 파일을 만듭니다.** 게임, 앱, 웹사이트 등 개발한 작품은 `src/content/projects/`에 등록합니다. 예를 들어 `puzzle-game.md`를 추가하면 홈페이지의 **Projects** 메뉴에 작품이 표시되고, 상세 페이지 주소는 `/projects/puzzle-game/`이 됩니다.
2. **아래 양식에 작품 정보를 적습니다.** 두 `---` 사이에 국문·영문 제목, 한 줄 소개, 연도, 진행 상태, 태그를 적습니다. `code`는 `P—02`처럼 프로젝트 폴더에서 아직 쓰지 않은 번호로 바꿉니다. `members`에는 참여자의 개인 페이지 주소에 쓰인 ID를 한 줄에 한 명씩 적습니다. 구성원 ID는 `src/content/members/`를 기준으로 파일 경로에서 `.md`를 빼고 영문을 소문자로 바꾼 값입니다. 예를 들어 송지한의 파일은 `song-jihan.md`이므로 `members`에 `song-jihan`을 적습니다.
3. **개발한 내용을 소개합니다.** 본문에 개발 목표, 구현한 기능, 참여자가 맡은 일, 현재 진행 상황을 적습니다. 마지막에는 게임을 실행하거나 영상을 보고 소스 코드를 확인할 수 있는 링크를 넣습니다.

**프로젝트 양식**

```astro
---
title: "실제 프로젝트 제목"
titleEn: "English Title"
summary: "실제 활동의 목표와 내용을 요약한다."
code: "P—01"
year: "2026"
phase: "Ongoing"
members:
  - "구성원-ID"
tags:
  - "분야"
visual: "grid"
featured: false
---

## 개발 목표

실제 내용을 기재한다.

## 구현 내용

실제 내용을 기재한다.

## 참여 내용

실제 내용을 기재한다.

## 진행 현황

실제 내용을 기재한다.

## 결과물 링크

실제 내용을 기재한다.
```

## 연구를 추가할 때

1. **연구 파일을 만듭니다.** 연구 질문과 실험 결과는 `src/content/research/`에 등록합니다. 예를 들어 `rendering-study.md`를 추가하면 홈페이지의 **Research** 메뉴에 연구가 표시되고, 상세 페이지 주소는 `/research/rendering-study/`가 됩니다.
2. **아래 양식에 연구 정보를 적습니다.** 국문·영문 제목, 한 줄 소개, 연도, 진행 상태, 태그를 채웁니다. `members`에는 참여자의 구성원 ID를 표시할 순서대로 적습니다. 연구 목록에는 파일을 처음 추가한 커밋이 최신인 연구부터 표시됩니다. 커밋 시각이 같으면 연구 페이지 주소의 ID순으로 표시됩니다.
3. **연구 질문과 결과를 작성합니다.** 본문에는 무엇을 알아보려 했는지, 어떤 방법을 썼는지, 지금까지 무엇을 확인했는지 적습니다. 이어서 살펴볼 질문이 있다면 후속 과제에 적습니다.

**연구 양식**

```astro
---
title: "실제 연구 제목"
titleEn: "English Title"
summary: "실제 활동의 목표와 내용을 요약한다."
year: "2026"
phase: "Ongoing"
members:
  - "구성원-ID"
tags:
  - "분야"
visual: "grid"
featured: false
---

## 연구 질문

실제 내용을 기재한다.

## 접근 방법

실제 내용을 기재한다.

## 진행 현황 및 결과

실제 내용을 기재한다.

## 후속 과제

실제 내용을 기재한다.
```

프로젝트와 연구 모두 홈에 소개하려면 `featured: true`로 설정합니다. 프로젝트의 표시 순서를 지정하려면 `order`를 사용합니다. 표지를 넣으려면 이미지를 `public/images/` 아래에 저장하고 `cover`에 이미지 경로, 대체 문구, 가로·세로 크기를 적습니다. 아직 프로필이 없는 참여자는 아래 절차로 등록합니다.

연구와 프로젝트의 상세 페이지 상단에 결과물 링크를 표시하려면 문서 맨 위 정보에 `links` 목록을 추가합니다. 각 항목에는 버튼에 표시할 문구(`label`)와 실제 결과물의 전체 URL(`href`)을 적습니다. 유형(`kind`)은 생략할 수 있으며, 체험판(`demo`), 논문(`paper`), 저장소(`repo`), 문서(`docs`) 중 하나를 사용합니다. 첫 링크가 강조되므로 가장 먼저 보여 줄 결과물을 목록 맨 위에 둡니다.

## 구성원을 추가할 때

1. **프로필 파일을 만듭니다.** `src/content/members/`에 `hong-gildong.md`처럼 새 파일을 만듭니다. 이 예시에서 구성원 ID는 `hong-gildong`이고 개인 페이지 주소는 `/people/hong-gildong/`입니다.
2. **아래 예시를 새 구성원의 정보로 바꿉니다.** `name`에는 한글 이름, `nameEn`에는 영문 이름, `interests`에는 관심 분야를 적습니다. `positions`에는 활동 연도와 그해의 역할을 적습니다. 다음 해에도 활동하면 같은 파일에 연도만 한 항목 더 추가합니다. 자기소개와 사진·연락처는 새 구성원이 공개할 내용으로 바꿉니다.
3. **참여한 프로젝트나 연구를 연결합니다.** 해당 프로젝트 또는 연구 파일의 `members`에 새 구성원 ID를 추가하면 개인 페이지에도 참여 이력이 표시됩니다.

**구성원 프로필 예시**

```astro
---
name: "송지한"
nameEn: "Jihan Song"
monogram: "SJH"
photo: "/images/members/song-jihan.webp"
interests:
  - "Code Agents"
  - "Web Development"
positions:
  - year: 2026
    role: "Researcher"
    group: "Undergraduate"
    level: "member"
  - year: 2025
    role: "Researcher"
    group: "Undergraduate"
    level: "member"
github: "https://github.com/bipolarrr"
---

모든 프로그램을 쉽게 만들 방법을 탐구합니다.
```

## 등록을 마칠 때

1. **이미지를 확인합니다.** 새 이미지는 파일당 **1 MiB 이하**로 준비합니다. 긴 변은 작품 이미지 **2048px 이하**, 구성원 사진 **1200px 이하**입니다. PNG는 커밋 전에 `npm run images:optimize`로 WebP로 변환합니다. 이 명령은 해상도를 유지하므로 큰 사진은 먼저 줄입니다.
2. **로컬에서 확인합니다.** 저장소를 처음 내려받았다면 `npm install`과 `npm run images:hooks`를 차례로 한 번 실행합니다. 작성한 뒤 `npm run validate`로 검사하고, `npm run dev`로 사이트를 열어 이름·사진·링크를 확인합니다.
3. **작성한 파일을 커밋하고 푸시합니다.** Markdown 파일과 실제로 사용할 이미지를 함께 올립니다. GitHub Actions는 PR에서 이미지와 사이트 전체를 검사하고, `main`에 반영되면 다시 검증한 뒤 배포합니다.
