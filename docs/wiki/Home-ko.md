<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/hero.svg?v=f85c23d8fe64" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="언어">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/scout.svg?v=d9d832110049" width="270" alt="원스카우트"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/squad.svg?v=bb56ad17eab1" width="270" alt="함께 움직이다"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/control.svg?v=e92b919fce71" width="270" alt="당신은 통제력을 유지합니다"></a>
</p>

<!-- presentation:end -->

# Auto Explorer 위키

Auto Explorer는 **0 A.D. 0.28.0**에서 소유한 기병과 정찰선에 대한 자동 탐색을 추가합니다. 한 명의 스카우트를 보내거나 여러 명을 선택하여 함께 탐색하세요. 이 독립 커뮤니티 모드는 MIT에 따라 라이센스가 부여되었습니다.

## 여기서 시작하세요

| 문서 | 목적 |
| --- | --- |
| [설치](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ko) | 모드를 설치하고 종속성을 활성화하십시오. |
| [사용방법](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko) | 혼자 탐색하고, 분대를 사용하고, 수동 제어를 재개하세요. |
| [자동 업데이트](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ko) | 선택적 Linux Flatpak 실행기 통합. |
| [문제 해결](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ko) | 누락된 명령, 호환되지 않는 모드 및 중단된 탐색. |
| [현지화](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ko) | 게임 번역 및 번역된 Wiki 페이지. |
| [개발](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko) | 아키텍처, 테스트, 기여 및 릴리스. |

## 지원되는 동작

소유한 기병대와 `Ship` 및 `ScoutShip` 클래스를 모두 갖춘 선박만 탐색할 수 있습니다. 탑재된 무역선, 어선, 무역선, 기타 군함, 외국 부대는 제외됩니다. 혼합 선택은 별도의 육상 및 해군 분대를 생성하고 부적격 유닛을 기존 임무에 남겨 둡니다. 수동 명령은 수신자에 대해서만 탐색을 취소합니다.

지상 분대는 게임의 폐쇄형 열 구성을 사용합니다. 해군 분대는 자국 선박 이동을 통해 목적지를 공유하고 함께 머물기 위해 기다리거나 재편성합니다. 정찰병은 숨겨진 정보를 공개하지 않고 이미 탐색한 지형 경계를 따릅니다. 선박은 접근 가능한 바다, 강, 호수를 포함하여 탐험된 해안선 경계가 있는 최소 1미터 깊이의 물을 목표로 합니다. 기본 경로 찾기는 경로와 장애물을 처리합니다. 차단된 대상은 재시도됩니다. 소유한 치유 가능 부대와 주민은 체력이 30%일 때 가장 가까운 호환 가능한 치유사에게 자동으로 후퇴하고 85%일 때 이전 작업을 재개할 수 있습니다. 제한과 기능을 모두 구성할 수 있습니다. 탐험가는 회복 중에 탐험을 일시 중지한 다음 분대에 다시 합류합니다. 세 가지 라우팅 모드, 선택 상태, 눈에 보이는 검색 알림은 스카우트 관리에 도움이 됩니다. 멀티플레이어는 아직 검증되지 않았으며 일치하는 모드가 필요합니다.

활동적인 탐험가에게는 자동 보물 수집이 활성화됩니다. 분대원은 원주민 이동이 접근할 수 있는 근처의 눈에 보이는 상자, 화물 및 난파선 보물을 수집한 다음 다시 탐사에 참여합니다. AutoExplorer 옵션에서 수집을 비활성화합니다. 장식용 난파선과 일반 자원 매장지는 보물이 아닙니다.

손상 메모리와 눈에 보이는 적 위험 평가는 탐험가가 위험한 지역과 보물 우회를 피하는 데 도움이 됩니다. 둘 다 AutoExplorer 옵션에서 구성할 수 있습니다. 알려진 안전한 목적지가 없으면 분대는 탐색을 종료하는 대신 기다렸다가 재시도합니다.

보완 경로는 별도의 분대가 다양한 지역을 커버하는 데 도움이 됩니다. 육상 및 해상 분대는 현재 목적지, 경로 통로 및 최근 관찰된 움직임을 사용하여 독립적으로 조정합니다. 조정은 기본적으로 구성 가능한 분리 및 적용 범위 메모리와 함께 활성화됩니다. 좁은 통로와 제한된 안전 경계선은 여전히 ​​공유될 수 있습니다.

## 문서 언어

영어가 기본이며 표준 문서입니다. 언어 선택기는 미국 영어로 동일한 7가지 문서 주제를 제공하고 영국 영어를 포함하여 모드에서 지원하는 27가지 번역 로케일을 모두 제공합니다. Wiki 에디션은 실제 모드 카탈로그와 비교하여 확인된 `docs/wiki-locales.json`의 로케일 목록을 사용합니다. 페이지는 GitHub 또는 게임 언어에 따라 자동으로 전환되지 않습니다.

새로운 번역판은 자동 번역을 통해 제작되었으며 유창한 사용자의 검토가 필요합니다. 적용 범위 및 탐색 확인은 언어적 정확성을 입증하지 않습니다.

[출시](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [소스코드](https://github.com/ItsAnunesS/0ad-autoexplorer) | [문제 신고](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
