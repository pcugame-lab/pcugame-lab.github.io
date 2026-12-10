---
title: "유니티를 활용한 유튜브 쇼츠 제작"
titleEn: "Creating YouTube Shorts using Unity"
summary: "유니티 타임라인 및 레코더를 사용하여 유튜브 쇼츠를 제작한다. "
code: "P—04"
year: "2026"
phase: "Archive"
members:
  - "23-han-jisung"
tags:
  - "Timeline"
  - "Recorder"
  - "YouTube Shorts"
visual: "grid"
cover:
  src: "/images/projects/2026-2-23-han-jisung-2-Thumbnail.webp"
  alt: "2026-2-23-han-jisung-2-Thumbnail"
  width: 1800
  height: 600
featured: false
---

## 개발 목표

별도의 동영상 편집 프로그램 없이, 유니티로도 동영상을 제작할 수 있음을 보여준다.

## 구현 내용

### 유튜브 쇼츠의 화면 및 썸네일을 분석하고 세이프존을 구성한다.
유튜브 쇼츠 UI를 고려하여, 화면을 10행 6열로 쪼개었을 때, 1행과 10행, 6열은 최대한 비운다.<br/>
유튜브 쇼츠 썸네일은 9:16을 요구하나, 2:3로 표시될 수 있으므로, 위아래에 여백을 설정한다.
### 타임라인을 이용하여 장면 및 자막을 표시한다.
Activation 트랙 대신 Control 트랙을 이용하여 장면 및 자막의 활성화 여부를 제어한다.<br/>
오디오 믹서는 내장 타임라인에 제공되는 기능이 없으므로, 필요 시 별도로 스크립트를 작성한다.<br/>
### 레코더를 이용하여 화면을 녹화한다.
타임라인 길이에 맞추어 녹화하고자 하는 장면의 구간을 설정한다. (예: 0초부터 72초까지)<br/>
출력 화면 크기는 최소 1080x1920px로 설정한다.<br/>

## 결과물 (유튜브 쇼츠)

<iframe width="225" height="400" src="https://www.youtube.com/embed/JLGuEtRLJho" title="하루 유니티 쇼츠 - Unity로 만든 모바일 게임, 입력이 없으면 화면이 꺼진다?" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
