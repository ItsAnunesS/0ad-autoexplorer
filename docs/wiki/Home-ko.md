<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/hero.svg" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#home" aria-label="언어">🌐</a></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/scout.svg" width="270" alt="원스카우트"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/squad.svg" width="270" alt="함께 움직이다"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/control.svg" width="270" alt="당신은 통제력을 유지합니다"></a>
</p>

<!-- presentation:end -->

> 초기 자동 번역. 유창한 사용자의 검토가 여전히 필요합니다.

# Auto Explorer 위키

Auto Explorer는 **0 A.D. 0.28.0**에 소유한 기병대에 대한 자동 탐색을 추가합니다. 정찰을 위해 기병 부대 한 개를 보내거나 분대 단위로 여러 부대를 함께 보내십시오. 이것은 MIT에 따라 라이센스가 부여된 독립 커뮤니티 모드입니다.

## 여기서 시작하세요

| 문서 | 목적 |
| --- | --- |
| [설치](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ko) | 모드를 설치하고 해당 종속성을 활성화합니다. |
| [사용법](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko) | 혼자 탐색하고, 분대를 사용하고, 수동 제어를 재개합니다. |
| [자동 업데이트](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ko) | 선택적 Linux Flatpak 런처 통합. |
| [문제 해결](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ko) | 명령 누락, 모드 호환 안 됨, 탐색 중단. |
| [현지화](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-ko) | 게임 번역 및 번역된 위키 페이지. |
| [개발](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko) | 아키텍처, 테스트, 기여 및 릴리스. |

## 지원되는 동작

소유한 기병만 탐험할 수 있습니다. 기마 상인은 제외됩니다. 혼합 선택은 기병만 보냅니다. 다른 유닛은 명령을 지킵니다. 한 활성화의 구성원은 함께 이동하고 필요할 때 재편성됩니다. 수동 명령은 이를 받은 유닛에 대해서만 탐사를 취소합니다.

탐색은 숨겨진 정보를 공개하지 않고 이미 탐색한 지형 경계를 따릅니다. 물, 접근하기 어려운 지형, 적의 활동으로 인해 완전한 탐사가 방해될 수 있습니다. 멀티플레이어는 검증되지 않았습니다. 참가자에게는 동일한 시뮬레이션 모드가 필요합니다.

## 문서 언어

영어가 기본이며 표준 문서입니다. 언어 선택기는 미국 영어로 동일한 7가지 문서 주제를 제공하고 영국 영어를 포함하여 모드에서 지원하는 27가지 번역 로케일을 모두 제공합니다. Wiki 에디션은 실제 모드 카탈로그와 비교하여 확인된 `docs/wiki-locales.json`의 로케일 목록을 사용합니다. GitHub 또는 게임 언어에 따라 페이지가 자동으로 전환되지 않습니다.

새로운 번역판은 자동 번역을 통해 제작되었으며 유창한 사용자의 검토가 필요합니다. 적용 범위 및 탐색 확인은 언어적 정확성을 입증하지 않습니다.

[출시](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest) | [소스코드](https://github.com/ItsAnunesS/0ad-autoexplorer) | [문제 신고](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)
