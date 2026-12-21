<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/header.svg?v=7ea0b7e10fea" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/download.svg?v=7f79a67303d5" width="180" alt="다운로드"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/guide.svg?v=2ab33d741d97" width="180" alt="가이드 읽기"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/issues.svg?v=005e69a6db3d" width="180" alt="문제 신고"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/ko/contribute.svg?v=55744c5c0c84" width="180" alt="기여"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Installation-ko"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/kr.svg" width="34" height="26" alt="한국어" title="한국어"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#installation" aria-label="언어">🌐</a></p>

<!-- presentation:end -->

# 설치

**0 A.D. 0.28.0**를 사용하세요. 릴리스에서는 이 정확한 게임 종속성을 고정합니다. 호환성 검사를 우회하도록 종속성을 편집하지 마십시오.

1. [최신 릴리스](https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest)에서 `.pyromod` 패키지를 다운로드합니다.
2. 0 A.D.로 열어 패키지를 설치합니다.
3. 모드 관리자에서 **0 A.D. Empires Ascendant**를 활성화한 다음 **Auto Explorer**를 활성화합니다.
4. 구성을 저장하고 게임을 다시 시작하세요.
5. 싱글 플레이어 매치를 시작하고 소유한 기병이나 정찰선을 선택한 후 **자동** 명령을 찾으세요. 라벨과 툴팁은 게임 언어를 따릅니다.

정찰선은 마을 단계의 부두에서 이용할 수 있습니다. 구체적인 이름은 문명에 따라 다릅니다. 다른 선박 클래스는 자동 탐색을 받지 않습니다.

## 수동 설치

사용자 mods 디렉터리 아래의 `local-autoscout`에 패키지를 추출합니다. 해당 폴더에는 다른 중첩 폴더 없이 `mod.json`가 직접 포함되어야 합니다.

| 플랫폼 | 일반적인 디렉토리 |
| --- | --- |
| 리눅스 | `~/.local/share/0ad/mods/local-autoscout/` |
| 리눅스 플랫팩 | `~/.var/app/com.play0ad.zeroad/data/0ad/mods/local-autoscout/` |
| 윈도우 | `%USERPROFILE%\Documents\My Games\0ad\mods\local-autoscout\` |
| macOS | `~/Library/Application Support/0ad/mods/local-autoscout/` |

사용자 정의 XDG 경로와 휴대용 설치는 다를 수 있습니다. 게임 시스템 설치에 파일을 복사하지 마십시오. 설치된 모드를 교체하기 전에 매치를 저장하고 게임을 닫으세요.

모드를 비활성화하려면 모드 관리자에서 Auto Explorer를 선택 취소하고 저장하고 다시 시작하세요. 모드로 생성된 저장 및 리플레이는 호환되는 버전이 활성화된 상태에서 열려야 합니다.

다음: [사용법](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Usage-ko) 또는 [자동 업데이트](https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Automatic-Updates-ko).
