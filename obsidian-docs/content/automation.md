## Textarea：让笔记不只是静态文字

Textarea 能把 Markdown 里的特定代码块显示为可交互的面板。你可以在自己的阅读视图里输入内容、点击按钮、调用命令或脚本。

试着新建一篇测试笔记，粘贴：

````markdown
```textarea
textarea:
  style:
    height: 120px
buttons:
  - 清空: clear_area
  - 复制: copy_area
```
````

切换到阅读模式，输入几句话并尝试复制、清空。实际样式及按钮排列可能依版本有所差异。

> 注意：按钮可以执行脚本或 Obsidian 命令，所以只运行自己理解并信任的脚本。不要将别人分享的自动化代码直接用于含重要数据的库。

## 脚本笔记

「执行当前笔记」可以在特定笔记中使用 Templater 脚本、CSS 或弹窗相关功能。「执行脚本笔记」可从配置的标签或目录选取脚本。

1. 安装并启用对应的依赖（例如 Templater、CustomJS，按所调用功能决定）。
2. 在 Note Chain 设置中配置脚本笔记标签或目录。
3. 创建一篇测试脚本笔记，仅执行无副作用的代码。
4. 使用命令、快捷键或 textarea 按钮调用脚本。
5. 确认结果无误后，再逐渐接入实际工作流。

## EasyAPI

Note Chain 将常用 Obsidian 操作封装成 EasyAPI，供脚本笔记、Templater、Dataview 等场景使用。公开接口可从 `window.ea` 获取。

例如，在自己的 Obsidian 脚本环境中查询当前文件：

```js
const ea = window.ea;
const file = ea?.cfile;
console.log(file?.path);
```

获取 Note Chain 实例：

```js
const nc = app.plugins.getPlugin('note-chain');
const lastDaily = nc?.chain.get_last_daily_note();
console.log(lastDaily?.path);
```

EasyAPI 包含文件辅助函数、编辑器、对话框、Templater、日期、Web、文件系统等工具。部分能力需要桌面端或相应插件。由于 API 会发展，编写脚本时建议以你安装的版本源码为准，不要依赖未确认的方法名。

## 字数统计

在 Note Chain 设置中启用「统计每日字数」。插件可记录写作变化，并支持忽略特定目录。示例：查询一篇笔记指定日期的新写字数。

```js
const nc = app.plugins.getPlugin('note-chain');
const file = nc?.chain.current_note;
if (file) {
  const count = nc.wordcount.get_new_words(file, '2024-07-15');
  console.log(count);
}
```

建议把不希望纳入统计的模板、附件和脚本目录添加到忽略列表。

## 可搭配的插件

| 插件 | 组合方式 |
| --- | --- |
| Templater | 运行模板、脚本、动态填充 |
| Dataview | 根据属性组织查询与索引 |
| CustomJS | 管理可复用的 JS 函数 |
| LongForm | 长文场景与顺序 |
| Tasks | 任务视图与刷新 |
| Note Sync | 导出、发布和跨库复制 |

这些插件按需安装，并非所有基础功能的硬性依赖。

## 公开示例

作者的 [ObsidianZ 示例库](https://github.com/zigholding/ObsidianZ) 提供真实的模板、索引、脚本和样式笔记，可下载到独立测试库学习，而不是直接覆盖日常笔记库。
