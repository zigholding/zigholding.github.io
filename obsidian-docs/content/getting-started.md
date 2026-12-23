## 先选对插件

| 插件 | 主要用途 | 适用平台 |
| --- | --- | --- |
| Note Chain（笔记链） | 将双链笔记组织成有序主线；文件列表排序与缩进、快捷导航、AI 对话、脚本工具 | 桌面与移动端；HTTP 服务等部分功能仅桌面端 |
| Note Sync（笔记同步） | 将笔记及附件复制到其他库，导出 README、公众号、Word、飞书 | 仅桌面端；部分功能使用 Note Chain 提供的 EasyAPI |

本文档以社区发布的 Note Chain **2.2.3** 和 Note Sync **0.6.6** 为基线。后续开发版可能增加功能或调整界面。

## 从社区插件安装

1. 打开 Obsidian 的「设置 → 第三方插件」。
2. 如果尚未启用第三方插件，请先阅读安全提示，再按自己的需求开启。
3. 点击「浏览」，搜索 **Note Chain**，安装并启用。
4. 同样搜索 **Note Sync**，安装并启用。
5. 打开插件的设置页，熟悉各功能开关。

安装入口：[Note Chain 社区页面](https://community.obsidian.md/plugins/note-chain) · [Note Sync 社区页面](https://community.obsidian.md/plugins/note-sync)

> Note Sync 0.6.4 起将原本内置的部分 EasyAPI 能力调整为外部依赖。如果点击跨库同步等命令没有反应，先确保 Note Chain 已更新并且启用。

## 手动安装与升级

在 [Note Chain Releases](https://github.com/zigholding/obsidian-notechain-plugin/releases) 或 [Note Sync Releases](https://github.com/zigholding/obsidian-notesync-plugin/releases) 下载所需版本的 `main.js`、`manifest.json`、`styles.css`（如果该版本提供）。

将它们放到对应的插件目录：

```text
你的Obsidian库/
└── .obsidian/
    └── plugins/
        ├── note-chain/
        │   ├── main.js
        │   ├── manifest.json
        │   └── styles.css
        └── note-sync/
            ├── main.js
            └── manifest.json
```

重新加载 Obsidian 或刷新插件列表后启用插件。请保留自己原有的 `data.json` 配置，不要用陌生来源的配置覆盖。升级前备份笔记库和插件配置，尤其是启用了自动入链、脚本执行或者严格同步的库。

## 第一次体验：五分钟建立笔记链

新建一个测试目录「写作练习」，在里面创建三篇笔记：引言、正文、结语。

1. 打开 Note Chain 设置，启用「根据笔记链条排序目录」。
2. 选中引言，执行「创建新笔记」，在选择类型时选「添加后置笔记」；也可以对已有笔记使用「移动为后置笔记」。
3. 以相同方式让正文连到结语。
4. 检查三篇笔记的属性和文件列表顺序。
5. 尝试「打开后置笔记」，体验按思路顺序阅读。

下一步：[创建和管理笔记链](chain.html)。

## 第一次体验：安全同步一篇笔记

新建一个空白测试库作为目的地。到 Note Sync 设置，添加目标库的实际根目录。

选中源库的一篇无敏感信息的测试笔记，右键「同步到其它库」，选择测试库。检查笔记和嵌入附件是否按预期复制。**首次测试不要打开严格模式。**

下一步：[跨库同步与插件复制](sync.html)。

## 去哪里学习更多

- [Note Chain GitHub](https://github.com/zigholding/obsidian-notechain-plugin)
- [Note Sync GitHub](https://github.com/zigholding/obsidian-notesync-plugin)
- [ObsidianZ 示例库](https://github.com/zigholding/ObsidianZ)：包含模板笔记、脚本笔记、索引笔记等公开示例。
