<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/header.svg?v=7ea0b7e10fea" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#usage" aria-label="언어">🌐</a></p>

<!-- presentation:end -->

# 사용법

## 스카우트 한 명

소유한 기병 유닛이나 Scout Ship 하나를 선택하고 **자동**를 클릭하세요. 툴팁은 **자동으로 탐험**입니다. 기병은 땅을 탐험합니다. 정찰선은 물을 탐험합니다. 다른 선박 클래스는 제외됩니다. 스카우트는 패시브 스탠스를 사용하며 탐험이 중단되면 이전 스탠스가 복원됩니다.

## 분대

적합한 장치를 여러 개 선택하고 **자동**를 한 번 클릭하세요. 툴팁은 **부대로 함께 자동 탐험**입니다. 두 가지 유형을 모두 선택하면 한 번의 활성화로 기병 분대와 별도의 해군 분대가 생성됩니다. 각 분대는 자신의 목적지를 공유하고, 멀리 떨어져 있을 때 재집결하며 구성원을 기다립니다.

기병은 게임의 폐쇄열 대형을 사용합니다. 선박은 육상 대형을 사용할 수 없으므로 해군 분대는 공통 목적지를 향해 기본 선박 그룹 이동을 사용합니다. 별도의 활성화로 독립된 분대가 생성됩니다. 보병, 민간인, 기병, 어선, 무역선, 기타 군함, 외국 부대는 기존 임무를 유지합니다.

## 중지 또는 리디렉션

선택한 적격 장치가 이미 탐색 중이면 **자동**를 다시 클릭하세요. 툴팁은 **자동 탐험 중지**가 됩니다. 일반 수동 명령도 수신자에 대한 탐색을 취소합니다. 한 명의 구성원을 지휘하면 해당 분대의 나머지 부분과 다른 분대는 활성화됩니다.

## 한도

모드는 숨겨진 지형을 드러내거나 숨겨진 수심이나 적의 소유권을 읽지 않습니다. 해군 목적지에는 최소 1미터의 물이 필요하고 선박의 이동 여유 공간과 일치하는 이미 탐색된 마진이 필요합니다. 바다, 접근 가능한 강, 호수가 적합합니다. 이것은 바닷물 감지기가 아니라 정수 필터입니다. 배는 땅을 탐험하지 않고 기병도 물을 탐험하지 않습니다.

기본 경로 찾기는 해안선, 장애물 및 연결된 경로를 처리합니다. 도달할 수 없는 대상은 일시적으로 차단되고 다른 대상이 시도됩니다. 모드는 자동으로 승선, 하역, 낚시 또는 거래를 수행하지 않으며 완전한 범위를 보장하거나 스카우트의 생존을 보장하지 않습니다. 정찰선은 이미 승객을 태울 수 있습니다. 탐험은 그것들을 바꾸지 않습니다.

스카우트가 예기치 않게 중지되면 [문제 해결](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ko)을 참조하세요.
