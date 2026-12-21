<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/header.svg?v=7ea0b7e10fea" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#troubleshooting" aria-label="언어">🌐</a></p>

<!-- presentation:end -->

# 문제 해결

## 자동 버튼 누락

기본 게임 후 Auto Explorer가 활성화되었는지 확인하고 다시 시작한 후 소유한 기병 또는 정찰선을 선택하세요. 기타 선박, 기마상인, 기병이 아닌 지상 유닛은 제외됩니다. 혼합 선택은 적합한 정찰병이 있을 때 명령을 표시합니다. 배지는 귀하의 게임 언어로 번역될 수 있습니다.

## 모드가 호환되지 않거나 누락되었습니다.

0 A.D. 0.28.0를 사용하세요. 기본 게임과 Auto Explorer를 함께 활성화합니다. 수동 설치의 경우 `local-autoscout/mod.json`가 사용자 mods 디렉터리 바로 아래에 있는지 확인하세요. 종속성 메타데이터를 변경하는 대신 일치하는 릴리스를 다운로드하세요.

## 스카우트가 일시 중지되거나 중지됩니다.

분대는 재편성, 차단된 멤버 또는 경로를 기다릴 수 있습니다. 수동 주문은 수신자의 탐색을 취소합니다. 완전한 탐험이나 접근 가능한 목적지의 부족으로 인해 중단될 수 있습니다. 기병은 물을 건너갈 수 없습니다. 정찰선은 목표 근처에 탐험된 마진이 있는 충분히 깊은 물이 필요하며 단절된 바다나 호수 사이의 육지를 횡단할 수 없습니다. 해군 분대는 또한 느린 구성원을 기다릴 수도 있습니다. 예상되는 동작은 [사용법](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko)을 참조하세요.

접근 가능한 미지의 땅과 수동 명령이 없음에도 불구하고 탐색이 반복적으로 중단되는 경우 지도, 게임 및 모드 버전, 선택한 유닛, 재생 단계 및 관련 로그를 보고하십시오. 모든 정류장이 동일한 원인을 가지고 있다고 가정하지 마십시오.

## 업데이터가 릴리스를 건너뜁니다.

저장 후 게임을 종료한 후 `--check` 또는 `--update`를 실행하세요. 연결성과 게임 호환성을 확인하세요. v0.2.0 호스트 업데이터는 번역 카탈로그를 수용하기 전에 수동으로 다시 설치해야 합니다. 실패한 업데이트는 설치된 모드를 유지합니다. [자동 업데이트](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ko)를 참조하세요.

## 마우스 위치 또는 그래픽 문제

이 모드는 디스플레이 크기 조정, 창 모드, 드라이버 또는 GPU 선택을 구성하지 않습니다. 이러한 문제에는 별도의 게임 및 데스크톱 진단이 필요합니다. 플랫폼, 게임 버전, 디스플레이 모드, 해상도, 크기 조정 및 Auto Explorer가 비활성화된 상태에서도 문제가 발생하는지 여부를 보고하십시오. 모드 문제 해결 바로가기로 그래픽 설정을 교체하지 마십시오.

## 로그 및 지원

표준 Linux Flatpak 프로필에서 로그는 일반적으로 `~/.var/app/com.play0ad.zeroad/.local/state/0ad/log/` 아래에 있습니다. 사용자 정의 경로는 다를 수 있습니다. 공유하기 전에 로그를 검토하고 개인 데이터를 제거하세요. 재현 가능한 보고서를 위해 [이슈 템플릿](https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose)을 사용하세요.

## 부상당한 유닛은 후퇴하거나 재개하지 않습니다.

AutoExplorer 옵션, 체력 임계값, 자체 힐러가 해당 유닛을 치료할 수 있는지 여부를 확인하세요. 수동 명령은 10초 동안 후퇴를 억제합니다. 회복은 호환되는 치료사 없이는 시작되지 않습니다. 기본 실행 및 경로 찾기를 사용하므로 접근할 수 없거나 바쁜 치료사가 치료를 지연시킬 수 있습니다. 회복 중에 모든 힐러가 사라지면 유닛은 기다립니다. 즉시 통제하라는 명령을 내린다. 저장된 작업은 구성된 복구 임계값 이후에만 재개됩니다. 복구를 비활성화하면 저장된 작업이 다시 시작됩니다.

## 공지가 너무 많거나 예상치 못한 탐색 경로

검색 알림을 비활성화하거나 AutoExplorer 옵션에서 다른 기본 모드를 선택하세요. 모드 명령은 활성 분대를 함께 변경합니다. 툴팁에는 현재 기본 설정이 표시됩니다. 장거리 라우팅은 더 멀리 알려진 국경을 선호하며 금지된 지형을 횡단하거나 숨겨진 정보를 공개할 수 없습니다.

## 상자나 난파선은 수집되지 않습니다.

AutoExplorer 옵션에서 자동 보물 수집을 활성화하고 탐색을 활성화하세요. 실제 토착 보물만 자격이 있습니다. 장식용 난파선이나 일반 자원 매장량은 이 방법으로 수집할 수 없습니다. 목표는 현재 볼 수 있고, 중립이거나 소유되어 있어야 하며, 검색 반경 내에 있고, 적 영토 외부에 있어야 하며, 해당 탐험가의 기본 이동 클래스로 도달할 수 있어야 합니다. 물 건너 상자에는 접근 가능한 해군 수집가가 필요합니다. 기병은 바다를 건너갈 수 없다.

체력을 회복하거나 위험을 회피하는 유닛은 수집하지 않습니다. 다른 소속 분대가 이미 목표물을 예약했을 수도 있습니다. 정지된 경로는 시간 초과되고 재시도하기 전에 60초를 기다립니다. 경쟁하는 플레이어가 먼저 동일한 보물을 수집할 수 있습니다. 기본 보상 처리는 중복 보상을 방지합니다.

## 탐험가들은 더 안전한 경로를 기다리고 있습니다

근처에 보이는 무장한 적이나 최근 탐험가의 피해를 확인하세요. 분대는 기다리는 동안 활성화된 상태를 유지하고 위협이 이동하거나 숨겨지거나 기억된 영역이 만료된 후 재시도합니다. 상자에 접근할 수 있지만 경로가 위험을 가로지르기 때문에 거부됩니다. 기본 수동 명령은 항상 즉시 제어됩니다.

AutoExplorer 옵션은 피해 메모리와 눈에 보이는 적 회피를 독립적으로 비활성화합니다. 메모리 기본값은 120초, 48미터입니다. 눈에 보이는 적들은 무기 범위를 넘어 24미터의 여유 공간과 발자국 여유 공간을 얻습니다. 원하는 경우 좁은 통로에 대해 이 값을 낮추십시오. 메모리를 비활성화하면 기록이 지워집니다. 치료사에 대한 복구는 우선순위를 유지하며 이러한 탐색 보호 조치에 의해 경로가 변경되지 않습니다.

## 분대는 여전히 경로나 지역을 공유합니다.

별도의 탐색 활성화를 생성합니다. 함께 활성화된 유닛은 이동 영역별로 동일한 분대에 속합니다. 육상 및 수중 분대는 별도로 조정됩니다. 더 강력한 영역 분리를 원할 경우 AutoExplorer 옵션에서 원하는 분리 또는 적용 범위 메모리를 늘리십시오.

이 기능은 독점 영역을 예약하지 않고 보완적인 목적지와 통로를 선호합니다. 좁은 통로, 제한된 안전 경계, 원주민 길 찾기 및 안전 탈출구가 여전히 겹칠 수 있습니다. 이동하는 분대는 다음 목적지 선택에서 업데이트된 기본 설정을 채택합니다. 일시 중지된 분대는 실시간 청구를 발표하며, 이미 관찰된 위치는 만료될 때까지 적용 범위 메모리에 남아 있습니다. 보완 경로를 비활성화하면 해당 메모리가 지워지고 이전 라우팅 기본 설정이 복원됩니다.
