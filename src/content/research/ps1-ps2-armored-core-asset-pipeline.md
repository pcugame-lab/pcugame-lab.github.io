---
title: "PS1/PS2 Armored Core 바이너리 리버스 엔지니어링"
titleEn: "PS1/PS2 Armored Core Reverse Engineering & 3D Asset Conversion Pipeline"
summary: "레거시 콘솔 게임의 바이너리 데이터를 분석해 .tmd 포맷을 현대 엔진용 .fbx 3D 에셋으로 자동 변환하는 C++ 파이프라인 연구."
year: "2026"
phase: "Ongoing"
members:
  - "22-junyong-shin"
tags:
  - "Reverse Engineering"
  - "C++"
  - "3D Pipeline"
  - "Graphics"
visual: "orbit"
featured: false
---

## 연구 질문

PlayStation 1·2 세대의 독자 바이너리 포맷으로 저장된 메카 지오메트리 및 데이터를 손실 없이 파싱하여, Unreal Engine·Unity·웹 뷰어 등 현대 그래픽스 환경에서 재활용할 수 있는가?

## 접근 방법

- **바이너리 포맷 분석:** PS1/PS2 Armored Core의 메시·버텍스·텍스처 구조(`.tmd` 등)를 역공학으로 분석해 파서를 설계했습니다.
- **C++ 변환 파이프라인 구현:** 추출한 레거시 지오메트리를 현대 3D 엔진 표준 포맷(`.fbx`)으로 변환하는 자동화 도구를 C++로 개발하고 있습니다.

## 진행 현황 및 결과

- 핵심 바이너리 구조 파싱 및 `.tmd` → `.fbx` 변환 파이프라인 프로토타입을 구축하여 엔진 임포트 호환성을 검증 중입니다.

## 후속 과제

- 머티리얼·UV 매핑 정밀도 개선 및 웹 기반 실시간 3D 뷰어 연동 확장.
