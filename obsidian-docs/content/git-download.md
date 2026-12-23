## 从 Git 仓库下载公开示例文件

Note Sync 可以浏览指定 GitHub 或 Gitee 仓库的内容，并将选中的文件下载到当前库相应路径。这对于下载示例模板或学习脚本很方便。

## 配置仓库地址

在 Note Sync 设置的「Git 仓库」输入框内，每行填写一个含有分支名的仓库地址，例如：

```text
https://github.com/zigholding/ObsidianZ/tree/master
https://gitee.com/zigholding/ObsidianZ/tree/master
```

也可以从仓库里的某个目录开始浏览：

```text
https://github.com/zigholding/ObsidianZ/tree/master/.obsidian/plugins
```

实际分支需存在，不一定叫 master。

## 执行下载

1. 在 Obsidian 命令面板中查找「下载 Git 仓库文件」。
2. 选择需要的仓库地址。
3. 浏览文件夹，选中需要的文件。
4. 输入 `all` 可尝试下载当前列出的全部文件，不包含子文件夹中的文件。
5. 到库中确认下载的路径、文件内容和通知。

![下载 Git 仓库文件示例](https://raw.githubusercontent.com/zigholding/obsidian-notesync-plugin/main/assets/%E4%B8%8B%E8%BD%BD%E7%AC%94%E8%AE%B0.gif)

## 安全试用示例库

推荐先新建测试库，下载非敏感的示例 Markdown、CSS 或模板笔记。理解用途后再挑选复制到你的正式库。

第三方 Git 仓库中的 JS、脚本笔记或二进制插件可能执行代码，不能因为来源是 GitHub 就认为安全。检查发布者、版本、许可证以及脚本内容再启用。

尤其不要让陌生来源的插件配置覆盖你的 `data.json`，也不要复制来历不明的启动脚本。

## 下载失败怎么办？

- 检查地址是否包含正确的分支和目录。
- 检查网络是否能够访问对应的 GitHub/Gitee API。
- 公共接口可能受速率限制。稍后重试或检查开发者控制台报错。
- 检查 Note Chain/EasyAPI 是否已安装和启用。
- 如果问题仍存在，记录 Note Sync 版本、Obsidian 版本、操作系统和完整的非敏感报错信息，再向 GitHub 提交反馈。

[反馈下载问题](https://github.com/zigholding/obsidian-notesync-plugin/issues)
