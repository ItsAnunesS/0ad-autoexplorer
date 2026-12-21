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

## 자동 복구

기본 게임 옵션을 열고 AutoExplorer 카테고리를 선택하세요. 탐험하지 않는 유닛을 포함하여 소유한 치유 가능한 병력과 주민에 대해서는 기본적으로 복구가 활성화됩니다. 체력이 30% 이하이면 유닛은 가장 가까운 호환 가능한 자체 힐러를 향해 달려가 치유 범위 내에서 기다립니다. 치료사는 정상적인 행동을 유지합니다. 모드는 아군 힐러를 훔치거나 힐러의 수동 명령을 대체하지 않습니다.

체력이 85%가 되면 유닛은 수집, 건설, 이동, 전투 등 저장된 명령 대기열을 다시 시작합니다. 대신 탐험가는 원래 분대에 다시 합류합니다. 옵션에서 두 비율을 모두 변경하거나 복구를 비활성화하십시오. 재개 제한은 후퇴 제한을 초과해야 합니다. 유효하지 않은 조합은 30%와 85%를 사용합니다.

피해가 발생해도 힐러가 없으면 유닛은 현재 명령을 유지합니다. 후퇴가 시작된 후 치유사가 사라지면 다른 사람을 찾습니다. 아무것도 남아 있지 않으면 사용할 수 있을 때까지 기다리거나 수동으로 주문할 수 있습니다. 수동 명령은 복구를 취소하고 10초 동안 우선 순위를 갖습니다. 복구는 손상 이벤트에 반응하고 기능을 활성화합니다. 유휴 군대를 지속적으로 검색하지 않습니다. 기본 길 찾기는 여전히 치료사에게 접근할 수 있는지 여부를 결정합니다. 회복이 생존을 보장할 수는 없습니다.

## 탐색 모드 및 상태

모드 버튼은 이러한 모드를 통해 선택된 전체 활성 분대를 순환합니다. 분대원 한 명을 선택하면 해당 분대가 변경됩니다. 별도의 육상 및 해군 분대는 별도의 상태로 유지됩니다. 옵션 카테고리는 새로운 스쿼드의 기본값을 설정합니다.

| 모드 | 라우팅 환경설정 |
| --- | --- |
| 균형잡힌 | 주변의 미개척 공간으로 인해 가중치가 부여된 인근 국경. |
| 주변 | 주변 지역을 먼저 포괄하는 가장 가까운 알려진 국경. |
| 장거리 | 정찰을 더 빨리 확장하기 위해 더 멀리 알려진 국경이 있습니다. |

모드는 이동 속도, 가시성 또는 지형 적합성이 아닌 목적지 기본 설정을 변경합니다. 기병은 여전히 ​​육지에 있고 정찰선은 물 위에 있습니다. 자동 툴팁은 탐색, 재편성, 위험 회피, 다른 경로 대기 또는 도달 가능한 국경 없음을 보고합니다. 치유 아이콘은 선택한 회복 유닛의 후퇴, 체력 회복 또는 치유사 대기를 보고합니다.

## 발견 알림

활동적인 탐험가는 지도 좌표와 함께 음식, 물고기, 나무, 돌, 금속 및 보이는 적 시민 센터를 지역 채팅에서 보고할 수 있습니다. AutoExplorer 옵션에서 이러한 알림을 비활성화합니다. 탐험가의 비전 내에서 현재 볼 수 있는 개체만 자격이 있습니다. 안개가 끼고 숨겨진 엔터티는 검사되지 않습니다. 알림은 상대방에게 전송되는 메시지가 아니라 플레이어에게만 전달됩니다.

첫 번째 스캔에서는 기준선을 설정합니다. 후속 스캔은 시뮬레이션 2초마다 실행되고, 128미터 그리드 셀 내에서 동일한 종류의 리소스를 병합하고, 적 센터의 우선 순위를 정하고, 15초마다 최대 1개의 알림을 보냅니다. 쿨다운 중 발견은 지연된 플러드 없이 병합됩니다. 기록은 플레이어당 1,024개 영역으로 제한됩니다. 통지는 활동적인 탐험가의 첫 번째 관찰을 의미하며 반드시 플레이어가 이전에 본 적이 없는 리소스일 필요는 없습니다.
