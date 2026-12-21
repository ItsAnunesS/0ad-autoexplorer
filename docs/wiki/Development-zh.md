<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#development" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

# 开发

使用 Node.js 24 和 Python 3。首选 Docker 进行可重复的本地检查。该 mod 没有 npm 运行时依赖项；发布工具是固定的开发依赖项。

## 架构

| 路径 | 责任 |
| --- | --- |
| `mod/gui/session/zz_local_autoscout.js` | 指挥可见性、符合条件的骑兵和侦察舰选择以及本地化工具提示 |
| `mod/simulation/components/zz_local_autoscout.js` | 确定性路由、分组、取消和可信 GUI 状态查询 |
| `mod/l10n/` | 原生 gettext 目录和模板 |
| `updater/` | 可选的外部 Flatpak 启动器更新程序 |
| `tests/` | 单元、打包、更新程序、本地化和 Wiki 检查；一次性发动机探头 |
| `docs/wiki/` | 审查了 Wiki 页面源，包括所有受支持的语言环境版本 |

重用本机运动 API。骑兵使用本土阵型；船舶使用零阵型和本地分布式群体运动。将混合选择划分为独立的陆地和海军组。使用每个船舶移动等级间隙和已知目的地至少一米水的样本；切勿检查隐藏的海岸线样本。本机寻路验证实际路线。保留一个共享玩家计时器并保留已保存的骑兵状态。

 保持路由确定性、状态可序列化和处理有界。不要检查隐藏地形、向外国单位发出命令或引入下载的主机代码执行。

## 必要的检查

```sh
npm ci --ignore-scripts
npm run check
npm test
npm run build
```

模拟更改还需要真实的 0 A.D. 0.28.0 测试（如果可用）。 `tests/naval-probe.js`在`scenarios/treasure_islands`上运行三艘实际的侦察船，检查水中目标、凝聚力、探索进度、与骑兵的分离、捕鱼订单不变以及部分手动取消。在一次性测试模块中的运行时组件之后加载它，并使用隔离的 XDG 配置文件；切勿将探针安装到生产模组中。不得运输一次性探头。更改本机本地化集成时运行本地化探测。记录哪些通过，哪些无法运行。

## 每次代码更改

为更改的行为或合同添加有意义的自动化测试，包括修复的回归覆盖率。在同一更改中更新受影响的现有文档和相关英文维基页面。也更新每个受支持的语言环境中的翻译版本。此要求也适用于内部变更：记录相关合同、约束或验证程序。代码审查必须包括测试、现有文档和 Wiki 更新。 Wiki 区域设置清单必须与游戏目录匹配；测试还检查技术示例和语言导航。

主存储库存储 Wiki 资源以供审阅。在稳定的更改达到 `master` 后，维护人员将这些页面发布到 Wiki 的单独 Git 存储库并验证实时页面。不要将纯源代码编辑视为完整的 Wiki 出版物。发布流程见[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 发布

`master` 稳定，`dev` 集成。留在当前的分支机构，除非分支机构变更获得授权。使用 Conventional Commits。 `master` 上成功的 CI 使用release-it 来确定版本、更新元数据和变更日志、创建标签并发布资产。不要手动更改发布版本或标签。仅文档提交不需要游戏发布。

请参阅[存储库说明](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/AGENTS.md) 和[贡献指南](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

<!-- documentation-tooling:start -->

## 文档设计

文档视觉效果和翻译后的 READMEs 是根据区域设置清单、本地化副本和 Wiki 内容生成的。编辑这些源后运行文档生成器；验证拒绝过时的输出。更改卡片文本或导航时查看每种语言。

```sh
npm run docs:generate
npm run check
```

`docs/presentation.json` · `docs/wiki-locales.json` · `scripts/presentation.py`

<!-- documentation-tooling:end -->
