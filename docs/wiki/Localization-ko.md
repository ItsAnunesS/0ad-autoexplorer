<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/header.svg?v=7ea0b7e10fea" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="언어">🌐</a></p>

<!-- presentation:end -->

> 초기 자동 번역. 유창한 사용자의 검토가 여전히 필요합니다.

# 현지화

## 게임에서

런타임 명령 텍스트는 `translateWithContext("Auto Explorer", "Complete English message")`를 사용합니다. 게임은 활성 로케일을 선택하고 영어 대체를 제공합니다. 개인, 분대, 정지 조치는 별도의 완전한 메시지입니다. 번역된 단편을 결합하여 문법 문장을 구성하면 안 됩니다.

`mod/l10n/`에는 지원되는 0 A.D. 0.28.0 빌드에 제공되는 27개 번역 로케일 모두에 대한 카탈로그가 포함되어 있습니다. 미국 영어가 소스입니다. 초기 번역은 유창한 사용자의 검토가 필요합니다. 모드 선택기가 메타데이터를 그대로 표시하므로 모드 이름과 메타데이터는 영어로 유지됩니다. 호스트 업데이터 CLI 출력도 영어로 유지됩니다.

소스 메시지를 변경한 후:

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

검증 전에 모든 대상 언어 PO 파일을 업데이트하십시오. 오래된 템플릿, 누락되거나 더 이상 사용되지 않는 메시지, 빈 번역, 중복 항목 및 퍼지 항목을 거부하는지 확인합니다. `msgfmt --check`는 가능한 경우 추가 gettext 구문 검사를 제공합니다. 기본 GUI 프로브는 실제 사전 로딩 및 폴백을 확인합니다. 그것은 언어적 특성을 증명하지 않습니다.

## 위키에서

영어 페이지는 시작점으로 `Home`와 함께 접미사가 없는 이름을 사용합니다. 지원되는 다른 모든 로케일에는 로케일 접미사가 포함된 완전한 페이지 세트가 있습니다(예: `Installation-pt-BR` 및 `Installation-ja`). Wiki는 미국 영어와 영국 영어를 포함하여 `mod/l10n/`의 PO 카탈로그가 있는 모든 로케일을 다룹니다. `docs/wiki-locales.json`는 모국어 이름과 안정적인 페이지 접미사를 기록합니다. 공유 사이드바에는 영어 항목이 먼저 표시되고 그 다음에 언어 진입점이 표시됩니다.

각 콘텐츠 페이지는 영어 버전과 언어 페이지의 주제 언어 선택기로 연결됩니다. 해당 선택기는 모든 언어의 동일한 주제에 직접 연결됩니다. GitHub는 별도의 페이지를 호스팅합니다. 이 프로젝트는 자동 로케일 감지 대신 명시적인 탐색 기능을 제공합니다. Wiki 번역은 게임의 PO 메시지 텍스트와 별도로 Markdown으로 유지되며 지원되는 로케일 세트는 일치해야 합니다.

모드 로케일을 추가할 때 Wiki 로케일 매니페스트를 업데이트하고, 7개의 문서 항목을 모두 번역하고, 페이지 탐색, 언어 선택기 및 사이드바를 업데이트하세요. Wiki 테스트는 적용 범위를 실제 모드 카탈로그와 비교하고, 대상 및 기술 예제를 검증하고, 누락된 로케일 버전을 거부합니다. 페이지를 변경할 때 게시하기 전에 기존 번역을 모두 업데이트하세요. 초기 자동 번역에는 유창한 사용자의 검토가 필요합니다. 자동화된 검사는 의미나 용어가 아닌 구조와 적용 범위를 확인합니다.

소스 및 게시 지침: [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md).

## 복구, 모드 및 검색

기본 옵션 범주, 탐색 상태, 모드 레이블, 복구 상태 및 검색 알림은 탐색 명령과 동일한 상황별 카탈로그를 사용합니다. 공지사항을 번역할 때 이름이 지정된 좌표 자리 표시자를 정확하게 유지하세요. 구성 키, 네트워크 명령 식별자 및 시뮬레이션 상태 코드는 영어로 유지됩니다. 이는 사용자에게 표시되는 라벨이 아닙니다.
