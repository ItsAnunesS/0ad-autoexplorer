<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/header.svg?v=7ea0b7e10fea" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#automatic-updates" aria-label="언어">🌐</a></p>

<!-- presentation:end -->

> 초기 자동 번역. 유창한 사용자의 검토가 여전히 필요합니다.

# 자동 업데이트

선택적 외부 업데이트 프로그램은 **Linux Flatpak**(`com.play0ad.zeroad`) 및 Python 3를 지원합니다. 다른 설치에서는 `.pyromod` 패키지를 수동으로 사용할 수 있습니다. 먼저 [설치](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ko)를 사용하여 모드를 설치하세요.

## 런처 통합 활성화

[최신 릴리스](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest)에서 `autoexplorer-updater.py`를 다운로드하고 다음을 실행합니다.

```sh
python3 autoexplorer-updater.py --install-launcher
```

일반 0 A.D. 데스크탑 항목은 게임을 시작하기 전에 안정적인 릴리스를 확인합니다. Direct `flatpak run` 명령은 이 실행기를 우회합니다. 서비스 또는 예약된 작업이 설치되지 않았습니다.

## 점검 및 복구

업데이터는 설치된 게임 버전, 릴리스 체크섬, 아카이브 경로 및 메타데이터를 확인합니다. 활성화하기 전에 이전 모드를 백업하고 활성화에 실패하면 복원합니다. 다운로드 중 게임이 시작되는 경우를 포함하여 게임 인스턴스가 실행되는 동안 업데이트를 연기합니다. 오프라인 실행은 설치된 모드를 유지하고 게임을 계속 시작합니다.

시험판을 설치하거나, ​​버전을 다운그레이드하거나, 개발 체크아웃을 교체하거나, 호스트 업데이터 코드를 자동으로 업데이트하지 않습니다. HTTPS 및 저장소 소유권은 신뢰 경계를 제공합니다. 체크섬은 손상된 다운로드를 감지합니다.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --check
python3 ~/.local/share/0ad-autoexplorer/updater.py --update
```

백업: `~/.local/share/0ad-autoexplorer/backups/`.

## 이전 업데이터 업그레이드

v0.2.0 업데이트 프로그램은 `l10n/`가 포함된 패키지를 거부하고 현재 모드를 유지합니다. 현재 업데이터 자산을 다운로드하고 `--install-launcher`를 다시 실행하십시오. 업데이트 프로그램은 의도적으로 자신을 대체하기 위해 다운로드한 호스트 코드를 실행하지 않습니다.

## 원래 런처를 복원합니다.

```sh
python3 ~/.local/share/0ad-autoexplorer/updater.py --uninstall-launcher
```

이렇게 하면 이전 데스크탑 항목이 복원되고 모드가 제거되지 않습니다. 업데이트 실패에 대해서는 [문제 해결](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Troubleshooting-ko)을 참조하세요.
