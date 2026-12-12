---
title: "물량 디펜스게임의 최적화"
titleEn: "Optimizing a Large-Scale Defense Game"
summary: "2026학년도 2학기 연구과제. Unity 게임 Overkill Factory에서 포탑의 표적 탐색과 적의 이동 경로 저장 비용을 비교했습니다."
year: "2026"
phase: "Ongoing"
members:
  - "lim-seth"
tags:
  - "Unity"
  - "디펜스"
  - "성능 최적화"
visual: "grid"
cover:
  src: "/images/research/overkill-factory-title.webp"
  alt: "기지와 샌드웜이 마주한 Overkill Factory 타이틀 이미지"
  width: 757
  height: 426
featured: false
---

## 연구 질문

**Overkill Factory**는 자원을 채굴하고 벨트와 철도로 생산 시설을 연결해 기지를 방어하는 공장 자동화 디펜스 게임입니다. 대규모 공세에서 포탑의 표적 탐색과 적의 이동 경로 저장 방식을 바꾸면 전투 처리 시간과 메모리 할당이 얼마나 달라지는지 살펴봤습니다.

## 접근 방법

같은 적 배치와 표적 판정 규칙으로 공간 격자 조회와 생존 적 순회를 비교했습니다. 경로 저장 실험에서는 연결마다 객체를 만들던 방식을 바꿔 다음 지점, 통과 경계, 이동 비용을 값으로 저장하고 저장 공간을 재사용했습니다.

## 진행 현황 및 결과

표적 탐색 실험에서는 8개 조건 중 7개에서 격자 조회로 줄어든 부분 전투 시간이 프레임당 1µs 미만이었습니다. 게임에는 기존 2m 격자를 유지했습니다.

별도의 경로 저장 실험은 Mac의 Unity Editor에서 초기 적 4만 마리로 각 방식 1,200스텝을 계측했습니다. 측정 스레드의 메모리 할당 횟수가 224,562건에서 33,066건으로 약 85% 줄었습니다. 전투 스텝 시간 차이는 반복 측정의 편차 범위 안이었습니다.

## 후속 과제

자유 카메라로 전장을 이동할 때와 한 구역에 교전이 집중될 때의 프레임 시간을 측정합니다.

## 게임 보기

[Overkill Factory 스토브 스토어 페이지](https://store.onstove.com/games/107377)
