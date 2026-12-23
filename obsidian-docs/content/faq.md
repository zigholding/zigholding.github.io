## 安装与版本

### Note Chain 和 Note Sync 必须同时安装吗？

Note Chain 可以独立用于笔记链排序。Note Sync 在 0.6.4 起使用外部 EasyAPI 的部分功能，建议在同一桌面库安装并启用 Note Chain，尤其在执行跨库同步或弹窗类命令前。

基础笔记链支持移动端；Note Sync 仅支持桌面端。Note Chain 的 HTTP 服务等依赖 Node 系统资源的功能也仅在桌面端试用。

### 为什么插件名称搜不到？

检查是否已启用第三方插件、Obsidian 是否满足当前发布版本的最低要求、网络是否可访问社区插件目录。以社区页面和 GitHub Releases 为准。

## Note Chain

### 我的文件列表没有按笔记链排序

确认「根据笔记链条排序目录」已经开启，检查当前目录里这些笔记是否真的存在 PrevNote / NextNote 属性，以及链接所指笔记是否存在。先在三篇测试笔记中建立简单顺序，排除主题、其他排序插件及复杂链条干扰。

### 有两个同名文件，链接选错了怎么办？

优先用包含目录的完整库内路径作为链接：例如 `[[项目A/介绍]]`。不要只依赖 basename。检查修改链节点前后的关联笔记，重要库先备份。

### 移动、改名后链条不正常怎么办？

先停止自动入链和连续批量操作。检查前后两个相邻节点的属性是否相互指向；查看有没有已删除链接或循环。确保每条线性链首尾有效。如果不需要保留已有顺序，可在备份后使用「重塑当前文件夹笔记链条」重新组织。

## Note Sync

### 点「同步到其它库」没有弹窗

确认使用桌面端，当前库的 Note Chain 已安装并启用，然后重新加载 Obsidian。检查当前版本的 EasyAPI 是否可用、目标库根目录是否存在，并在开发者控制台查看报错。参考 [跨库同步问题 #2](https://github.com/zigholding/obsidian-notesync-plugin/issues/2)。

### 下载 Git 仓库文件无提示或失败

核对仓库 URL 是否含分支名、是否可以访问对应的仓库 API、是否启用了 EasyAPI 依赖。若要报告问题，提供版本和控制台报错。参考 [下载反馈 #1](https://github.com/zigholding/obsidian-notesync-plugin/issues/1)。

### 严格模式是否会删除文件？

会，它会按镜像逻辑删除目的地文件夹里源端不存在的文件或附件。除非已有可靠备份并明确要让目标完全镜像源目录，否则建议关闭。

### 为什么 Word 或公众号粘贴样式与原笔记不同？

剪贴板输出面向目标编辑器的 HTML，不保证所有 Markdown 或主题 CSS 一模一样。先使用简单的标题、段落、图表测试，再根据用途调整样式配置。

## 隐私与故障反馈

### HTTP 服务可以直接暴露到公网吗？

不推荐。笔记读取、写入与脚本相关服务应受访问控制保护，仅使用本机或安全可信的受控环境。详见 [MCP 与本地扩展](mcp.html) 的安全提示。

### 如何提交有用的 Issue？

准备下面的信息，尽量用一个不含私人资料的测试库复现：

- 插件名称及版本、Obsidian 版本、操作系统；
- 具体操作步骤；
- 期望结果和实际结果；
- 已脱敏的属性示例、截图或开发者控制台报错。

反馈入口：[Note Chain Issues](https://github.com/zigholding/obsidian-notechain-plugin/issues) · [Note Sync Issues](https://github.com/zigholding/obsidian-notesync-plugin/issues)。

不要附带 App Secret、登录凭证、私人笔记全文或未获授权的工作资料。
