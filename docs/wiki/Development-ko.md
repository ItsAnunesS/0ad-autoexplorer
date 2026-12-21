<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/header.svg?v=7ea0b7e10fea" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="언어">🌐</a></p>

<!-- presentation:end -->

# 개발

Node.js 24 및 Python 3을 사용하세요. 재현 가능한 로컬 검사를 위해 Docker를 선호하세요. 모드에는 npm 런타임 종속성이 없습니다. 릴리스 도구는 고정된 개발 종속성입니다.

## 아키텍처

| 경로 | 책임 |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | 명령 가시성, 적격 기병 및 정찰 선박 선택, 현지화된 기본 툴팁 |
| `mod/simulation/components/zz_local_autoscout.js` | 결정적 라우팅, 분대, 취소 및 신뢰할 수 있는 GUI 상태 쿼리 |
| `mod/l10n/` | 기본 gettext 카탈로그 및 템플릿 |
| `updater/` | 선택적 외부 Flatpak 실행기 업데이트 프로그램 |
| `tests/` | 유닛, 패키징, 업데이트 프로그램, 현지화 및 Wiki 검사 일회용 엔진 프로브 |
| `docs/wiki/` | 지원되는 모든 로캘 버전을 포함한 Wiki 페이지 소스 검토 |

기본 이동 API를 재사용합니다. 기병은 원주민 대형을 사용합니다. 선박은 널 형성과 기본 분산 그룹 이동을 사용합니다. 혼합 선택 항목을 독립적인 육상 및 해군 그룹으로 분할합니다. 각 선박 이동 등급 허가와 알려진 목적지 샘플에서 최소 1미터의 물을 사용하십시오. 숨겨진 해안선 샘플을 검사하지 마십시오. 기본 경로 찾기는 실제 경로를 검증합니다. 하나의 공유 플레이어 타이머를 유지하고 저장된 기병 상태를 유지합니다.

 라우팅 결정론적, 상태 직렬화 가능 및 제한된 처리를 유지하세요. 숨겨진 지형을 조사하거나, 외부 유닛에 명령을 내리거나, 다운로드한 호스트 코드 실행을 도입하지 마세요.

## 필수 확인 사항

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

시뮬레이션 변경에는 가능한 경우 실제 0 A.D. 0.28.0 테스트도 필요합니다. `tests/naval-probe.js`는 ​​`scenarios/treasure_islands`에서 실제 정찰선 3척을 운행하고 물 목표, 응집력, 탐사 진행 상황, 기병대 분리, 변경되지 않은 낚시 명령 및 부분 수동 취소를 확인합니다. 일회용 테스트 모드에서 런타임 구성 요소 다음에 로드하고 격리된 XDG 프로필을 사용합니다. 프로덕션 모드에 프로브를 설치하지 마십시오. 일회용 프로브는 배송되어서는 안 됩니다. 기본 현지화 통합을 변경할 때 현지화 프로브를 실행하세요. 통과한 것과 실행할 수 없는 것을 기록합니다.

## 모든 코드 변경

수정 사항에 대한 회귀 적용 범위를 포함하여 변경된 동작 또는 계약에 대한 의미 있는 자동화 테스트를 추가합니다. 동일한 변경 사항으로 영향을 받는 기존 문서와 관련 영어 Wiki 페이지를 업데이트합니다. 지원되는 모든 로캘에서도 번역된 내용을 업데이트하세요. 이 요구 사항은 내부 변경 사항(문서 관련 계약, 제약 사항 또는 확인 절차)에도 적용됩니다. 코드 검토에는 테스트, 기존 문서 및 Wiki 업데이트가 포함되어야 합니다. Wiki 로캘 매니페스트는 게임 카탈로그와 일치해야 합니다. 테스트에서는 기술적인 예시와 언어 탐색도 확인합니다.

기본 저장소는 검토를 위해 Wiki 소스를 저장합니다. 안정적인 변경 사항이 `master`에 도달한 후 관리자는 해당 페이지를 Wiki의 별도 Git 저장소에 게시하고 라이브 페이지를 확인합니다. 소스만 편집한 내용을 완성된 Wiki 출판물로 취급하지 마십시오. 출판 절차는 [CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)에 있습니다.

## 출시

`master`는 안정적이고 `dev`는 통합되어 있습니다. 분기 변경이 승인되지 않는 한 현재 분기를 유지하세요. Conventional Commits를 사용하세요. `master`의 성공적인 CI는 release-it을 사용하여 버전을 확인하고, 메타데이터 및 변경 로그를 업데이트하고, 태그를 생성하고, 자산을 게시합니다. 릴리스 버전이나 태그를 수동으로 범프하지 마십시오. 문서 전용 커밋에는 게임 출시가 필요하지 않습니다.

[저장소 지침](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) 및 [기여 지침](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)을 참조하세요.

## 복구 및 검색 계약

`mod/simulation/components/zz_local_recovery.js`는 기본 상태 알림을 래핑하고 동기화된 설정 명령의 유효성을 검사합니다. AI 플레이어는 자신의 설정 명령으로 복구가 가능해질 때까지 영향을 받지 않습니다. 복구는 대기 중이거나 복구 중인 유닛이 존재하는 동안 별도의 공유 500밀리초 플레이어 타이머를 사용하며, 턴당 최대 32명의 새로운 후보가 있습니다. 호환 가능한 자체 힐러는 결정론적 거리 관계를 위해 개체 ID별로 정렬됩니다. 저장된 기본 주문 대기열은 전체 복사본입니다. 소유권, 사망, 수비, 수동 취소 및 대형 이탈은 통제 경계를 보존해야 합니다. 완전히 치료된 유닛은 기본 건강 상태에서 치료할 수 없는 것으로 보고되더라도 여전히 회복을 완료할 수 있습니다.

`mod/gui/options/zz_local_autoexplorer_options.js`는 기본 옵션이 고정되기 전에 하나의 범주를 추가합니다. `mod/gui/session/zz_local_recovery.js`는 네트워크 명령을 통해 기본 설정을 동기화하고 모드 및 복구 상태 UI를 추가하며 전체 메시지를 변환합니다. 시뮬레이션 코드는 로컬 기본 설정을 직접 읽어서는 안 됩니다. 재생 재생은 기본 설정 명령을 게시하지 않습니다.

`mod/simulation/components/zz_local_scout_notifications.js`는 근처의 ID를 쿼리하지만 엔터티 메타데이터를 검사하기 전에 실제 가시성을 확인합니다. 리소스 셀 및 알림 제한은 직렬화 가능한 플레이어 상태입니다. 검색은 정보 제공용이며 숨겨진 상태 라우팅을 구동할 수 없습니다. `tests/recovery.test.cjs`는 ​​복구, 재개, 수동 우선순위, 검증, 직렬화, 모드 및 검색 개인정보 보호를 다룹니다. `tests/recovery-probe.js`는 격리된 프로필에서 `random/mainland`에 대한 실제 힐러 퇴각, 기본 치유 및 자동 주문 재개를 확인합니다. 릴리스 아카이브에 프로브를 보관하지 마십시오.

## 보물 우회로

`mod/simulation/components/zz_local_treasures.js`는 공유 정찰 타이머와 기본 보물 컬렉션을 재사용합니다. 공간 쿼리는 근처의 보물 ID를 반환합니다. 현재 가시성은 모든 대상 구성 요소 읽기보다 앞에 있어야 합니다. 기본 수집기 호환성, 이동 도달 가능성, 중립 또는 자체 소유권, 알려진 영역 제한 후보. 엔터티 ID는 거리 관계를 결정적으로 끊습니다. 그룹별 예약은 육상 및 해상 스쿼드를 병합하지 않고도 중복 할당을 방지합니다.

보물 상태 및 제한된 재시도 기한은 직렬화 가능한 일반 그룹 필드입니다. 게임의 기본 근처 보물 연결이 검증된 선택을 우회하는 것을 방지하기 위해 수집 후 기본 중지를 대기열에 추가합니다. 취소는 수동으로 제어되거나, 외부인이거나, 치유되거나, 도망가는 수집가를 결코 막아서는 안 됩니다. 일치하는 GUI 설정은 보물 플래그가 없는 동기화된 명령과 이전 설정이며 컬렉션을 활성화합니다.

`tests/treasures.test.cjs`는 선택, 개인 정보 보호, 연결 가능성, 분대 조정, 예약, 중단, 재시도 및 저장 상태를 다룹니다. `tests/treasure-probe.js`는 격리된 프로필의 `scenarios/treasure_islands`에서 실행되며 기병 2척과 정찰선 2척을 확인하고 금속, 부유 화물 및 난파선을 수집하고 기본 보상을 확인하고 탐사 재개를 확인합니다. 프로브를 배송하지 마십시오.

## 관찰된 위험 및 경로 평가

`mod/simulation/components/zz_local_scout_risk.js`는 공격자 엔터티를 읽지 않고 기본 상태 변경 사항을 래핑합니다. 활성 소유 탐험가만이 자신의 피해 위치를 기록합니다. 일반 플레이어 레코드는 도메인별 32미터 셀, 시뮬레이션 만료 시간, 64개 레코드 제한 및 결정론적 제거를 사용합니다. 설정은 검증된 동기화 명령입니다. 위험 필드가 없는 이전 설정은 문서화된 기본값을 받습니다.

공유 탐색 타이머는 초당 한 번씩 눈에 보이는 위협 스냅샷을 새로 고칩니다. 기본 공간 쿼리는 활동적인 탐험가 주변 192미터를 포괄합니다. 실제 가시성은 모든 적 구성 요소 읽기보다 먼저 이루어져야 합니다. 적 소유권, 상태, 지원되는 피해 공격, 기본 공격 호환성, 범위 및 발자국은 도메인당 최대 64개의 원을 정의합니다. 숨겨진 공격자의 위치를 ​​묻거나 안개에 휩싸인 적을 따라가지 마세요. 위험 스냅샷과 메모리는 직렬화 후에도 유지되어야 합니다.

순수한 원형 및 세그먼트 테스트는 모든 분대원이 제안한 직선 통로를 검증합니다. 이미 원 안에 있을 때 외부 탈출이 허용됩니다. 안전하지 않은 목적지는 제외된 상태로 유지됩니다. 노출된 분대는 국경을 요구하지 않고 탐험된 중간 탈출 지점을 선택할 수 있습니다. 차단된 스쿼드는 자동화를 유지하고 초당 한 번씩 재시도합니다. 보물 선택, 활성 수집 및 재편성은 수동, 치유 및 기본 회피 우선순위를 유지하면서 동일한 경로 확인을 사용해야 합니다. 기본 경로 찾기는 장애물 주위로 휘어질 수 있습니다. 이는 대체 경로 찾기가 아닌 웨이포인트 필터링입니다.

`tests/risk.test.cjs`는 가시성 경계, 소유권, 공격 호환성, 발자국, 경로 교차, 탈출, 대기, 만료, 상태 제한, 직렬화 및 보물 중단을 다룹니다. `tests/risk-probe.js`는 격리된 0 A.D. 0.28.0 프로필의 `random/mainland`에서 실행됩니다. 두 명의 기병과 실제 적 방어 타워를 사용하고 기본 감지, 안전한 분대 목적지 또는 대기, 손상 메모리, 만료 및 부분 수동 취소를 확인합니다. 프로브를 배송하지 마십시오.

## 보완 노선 계약

`mod/simulation/components/zz_local_scout_coordination.js`는 다른 소유 분대의 활성 프론티어 목적지 및 현재 위치에서 임시 도메인별 경로 기본 설정을 구축합니다. 치유, 회피, 재편성, 보물, 차단, 무효 및 외국인 회원은 실시간 프론티어 소유권을 주장해서는 안 됩니다. 정확한 목적지 예약은 토지와 해상에 대해 독립적으로 계산됩니다. 한 분대가 재계획할 때 중복된 예약이 손실되어서는 안 됩니다.

공유 탐사 타이머는 실제 정찰 위치를 초당 한 번씩 그룹별 48미터 셀로 샘플링합니다. 플레이어 상태에는 최대 256개의 일반 적용 범위 레코드, 결정적 만료 및 퇴거, 다음 샘플 시간이 포함됩니다. 저장된 상태를 유지합니다. 조정 필드가 없는 이전 설정은 문서화된 기본값을 사용합니다. 조정을 비활성화하면 적용 범위와 샘플 기한이 지워집니다.

프론티어 계획자는 가시성, 지형, 소유권, 차단된 경로 및 위험 점검 후에만 조정을 적용합니다. 최근의 커버리지 압박보다 실시간 골과 경로 압박이 더 강합니다. 직선 복도는 처음 32미터를 다듬은 후 비교됩니다. 선호한다고 해서 유일한 안전한 후보자가 부적격하게 되는 것은 결코 아닙니다. 탈출 경로는 조정을 우회합니다. 추가 타이머를 도입하거나 활성 이동을 재정의하지 않고 새 목적지에 대해서만 기본 설정을 다시 계산합니다.

`tests/coordination.test.cjs`는 분리, 교차 통로, 소유권, 도메인 격리, 관찰된 적용 범위, 만료, 직렬화, 제한된 상태, 일시 중지된 청구, 수동 취소, 제한된 대안 및 비활성화된 설정을 다룹니다. `tests/coordination-probe.js`는 격리된 0 A.D. 0.28.0 프로필의 `scenarios/treasure_islands`에서 실행됩니다. 2개의 육상 분대와 2개의 해군 분대를 시작하고, 개별 그룹 상태, 분리된 목적지 지역, 탐사 진행 상황, 적용 범위 및 수동 소유권 주장 해제를 확인합니다. 프로브를 배송하지 마십시오.

<!-- documentation-tooling:start -->

## 문서 디자인

문서 시각적 개체 및 번역된 READMEs는 로캘 매니페스트, 현지화된 복사본 및 Wiki 콘텐츠에서 생성됩니다. 이러한 소스를 편집한 후 문서 생성기를 실행하십시오. 유효성 검사는 오래된 출력을 거부합니다. 카드 텍스트나 탐색을 변경할 때 모든 언어를 검토하세요.

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
