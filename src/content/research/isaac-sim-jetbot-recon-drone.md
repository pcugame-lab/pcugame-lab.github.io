---
title: "NVIDIA Isaac Sim"
titleEn: "Autonomous Reconnaissance Drone Sim-to-Real Simulation in NVIDIA Isaac Sim"
summary: "NVIDIA Isaac Sim 환경에서 HAL 추상화 계층과 SLAM 기반 자율 정찰 스택을 구축하고, Jetson Nano 실기 이식을 검증하는 연구입니다."
year: "2026"
phase: "Ongoing"
members:
  - "22-junyong-shin"
tags:
  - "Isaac Sim"
  - "Robotics"
visual: "grid"
featured: true
---

## 연구 질문

시뮬레이터(NVIDIA Isaac Sim)와 실제 임베디드 보드(Jetson Nano) 간의 하드웨어 제어 차이를 최소화하면서, 미지 환경에서 자율 정찰·매핑을 수행하는 제어 스택을 어떻게 모듈화할 수 있는가?

## 접근 방법

- **HAL 추상화 계층 분리:** 시뮬레이션용 `IsaacSimHAL`과 실기용 `JetsonNanoHAL`을 분리하고, 상위 의사결정 로직(`ReconDroneBrain`)이 동일한 인터페이스로 동작하도록 설계했습니다.
- **가상 테스트베드 구축:** `Demo_Showcase.usd`와 `Maze.usd` 환경을 구성해 장애물 회피 및 SLAM 기반 경로 탐색을 반복 검증했습니다.

## 진행 현황 및 결과

- 리팩토링된 JetBot Sim-to-Real HAL 및 SLAM 정찰 스택의 Isaac Sim 라이브 스모크 검증을 완료하고 메인 브랜치에 통합했습니다.

## 후속 과제

- 머신러닝과 딥러닝 그리고 강화학습, Isaac Sim과 Jetson Nano에 대한 기본 원리 탐구.
