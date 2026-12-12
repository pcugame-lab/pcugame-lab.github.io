---
title: "게임공학과 아카이브"
titleEn: "Game Engineering Project Archive"
summary: "배재대학교 게임공학과의 역대 산출물을 모은 온라인 아카이브. 작품과 제작자, 전시 포스터부터 실제 게임 파일까지 함께 보관한다."
code: "P—01"
year: "2026"
phase: "Ongoing"
members:
  - "song-jihan"
tags:
  - "Web Development"
  - "Digital Archive"
  - "Vibe Coding"
  - "Full Stack"
visual: "grid"
cover:
  src: "/images/projects/game-engineering-archive/home-2x.webp"
  alt: "게임공학과 프로젝트 아카이브의 메인 화면과 연도별 졸업작품 전시회 목록"
  width: 2048
  height: 1152
featured: true
links:
  - label: "아카이브 바로가기"
    href: "https://pcugame.github.io/"
    kind: "demo"
  - label: "소스 코드 저장소"
    href: "https://github.com/pcugame/pcugame.github.io-infra"
    kind: "repo"
  - label: "설치·운영 가이드"
    href: "https://github.com/pcugame/pcugame.github.io-infra/tree/main/docs/guide"
    kind: "docs"
---

## 프로젝트 개요

배재대학교 게임공학과의 역대 산출물들을 모은 온라인 아카이브다.

사진, 동영상, Web 기반의 게임 실행환경등을 제공한다.

UCM 계정을 통해 학생의 신원을 인증하고, 업로드 / 다운로드 기능을 지원한다.

## 전시 UI

<figure>
  <img src="/images/projects/game-engineering-archive/exhibition-2x.webp" alt="2025 졸업작품 전시회의 검색창과 게임 포스터 목록" width="2048" height="1152" loading="lazy" decoding="async" />
  <figcaption>2025 졸업작품 전시회.</figcaption>
</figure>

## 기술 구성

기본적으로 AI Agent가 작성한 코드들로만 이루어져 있다.

웹은 React·TypeScript, 서버는 Node.js·Fastify로 개발하였다. 작품·전시회·제작자 정보는 PostgreSQL에서 관리하고, 용량이 큰 영상과 게임 파일은 별도 S3 호환 저장소인 Garage에 보관한다.

## 링크

- [게임공학과 아카이브 바로가기](https://pcugame.github.io/)
- [소스 코드 저장소](https://github.com/pcugame/pcugame.github.io-infra)
- [설치·운영 가이드](https://github.com/pcugame/pcugame.github.io-infra/tree/main/docs/guide)
