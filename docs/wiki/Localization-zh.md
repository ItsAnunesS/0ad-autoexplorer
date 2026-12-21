<!-- presentation:start -->
<p align="center"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/header.svg?v=3a125a69ab33" width="1100" alt="Auto Explorer"></p>

<p align="center">
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/releases/latest"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/download.svg?v=b570aa88400f" width="180" alt="下载"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Home-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/guide.svg?v=9c57c622bbbb" width="180" alt="阅读指南"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/issues/new/choose"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/issues.svg?v=e34010fa4be4" width="180" alt="报告问题"></a>
<a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Development-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/presentation/zh/contribute.svg?v=ef4c4bac21c0" width="180" alt="贡献"></a>
</p>

<p align="center"><a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/us.svg" width="34" height="26" alt="English" title="English"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Localization-zh"><img src="https://raw.githubusercontent.com/ItsAnunesS/0ad-autoexplorer/master/docs/assets/flags/cn.svg" width="34" height="26" alt="简体中文" title="简体中文"></a> <a href="https://github.com/ItsAnunesS/0ad-autoexplorer/wiki/Languages#localization" aria-label="语言">🌐</a></p>

<!-- presentation:end -->

> 初始自动翻译。仍然需要流利的演讲者进行审阅。

# 本地化

## 在游戏中

运行时命令文本使用 `translateWithContext("Auto Explorer", "Complete English message")`。游戏选择活动区域设置并提供英语后备。个人、小队和停止行动是单独的完整消息；翻译的片段不得连接起来构建符合语法的句子。

`mod/l10n/` 包含受支持的 0 A.D. 0.28.0 版本中提供的所有 27 个翻译语言环境的目录。美国英语是来源。初始翻译需要由流利的演讲者进行审阅。 Mod 名称和元数据仍然是英文，因为 Mod 选择器逐字显示元数据。主机更新程序 CLI 输出也保持英语。

更改源消息后：

```sh
npm run translations:extract
npm run check
npm test
npm run build
```

在验证之前更新每个目标语言 PO 文件。检查拒绝陈旧的模板、丢失或过时的消息、空翻译、重复条目和模糊条目。 `msgfmt --check` 提供额外的 gettext 语法检查（如果可用）。本机 GUI 探针检查实际的字典加载和回退；它并不能证明语言质量。

## 在维基百科中

英文页面使用无后缀的名称，以 `Home` 作为入口点。每个其他受支持的区域设置都有一组带有区域设置后缀的完整页面，例如 `Installation-pt-BR` 和 `Installation-ja`。 Wiki 涵盖美国英语以及 `mod/l10n/` 中 PO 目录的每个语言环境，包括英国英语。 `docs/wiki-locales.json` 记录本机语言名称和稳定页面后缀。共享侧边栏首先显示英语主题，然后是语言入口点。

每个内容页面都链接到其英文版本以及语言页面上主题的语言选择器。该选择器直接链接到每种语言的同一主题。 GitHub 托管单独的页面；该项目提供显式导航而不是自动区域设置检测。 Wiki 翻译以 Markdown 形式维护，独立于游戏的 PO 消息文本，而支持的语言环境集必须匹配。

添加 mod 区域设置时，更新 Wiki 区域设置清单，翻译所有七个文档主题，并更新页面导航、语言选择器和侧边栏。 Wiki 测试将覆盖范围与实际 mod 目录进行比较，验证目的地和技术示例，并拒绝缺少的语言环境版本。更改页面时，请在发布之前更新每个现有翻译。最初的自动翻译需要由流利的演讲者进行审核；自动检查验证结构和覆盖范围，而不是含义或术语。

来源和发布说明：[CONTRIBUTING.md](https://github.com/ItsAnunesS/0ad-autoexplorer/blob/master/CONTRIBUTING.md)。

## 恢复、模式和发现

本机选项类别、探索状态、模式标签、恢复状态和发现通知使用与探索命令相同的上下文目录。翻译通知时准确保留命名坐标占位符。配置键、网络命令标识符和模拟状态代码仍为英文；它们不是面向用户的标签。
