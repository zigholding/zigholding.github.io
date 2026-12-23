# Obsidian 插件中文文档维护

Markdown 源文档位于 `content/`，可以作为普通 Markdown 在 Obsidian 中编辑。目录和页面简介定义在 `build.mjs`。
    
在这个目录执行：

```sh
npm ci
npm run build
```

会重新生成 `../obsidian/` 中的页面和搜索索引。样式和交互脚本在 `../obsidian/assets/`，生成器不会覆盖它们。

网站是纯静态的，不需要后端服务器、账号或外部搜索服务。提交源 Markdown 和重新生成的网页。GitHub Pages 现有发布方式上传渲染后的静态内容。

文档基线：Note Chain 2.2.3、Note Sync 0.6.6。修改新版本内容前应确认对应功能已经发布。引用资料来自两个公开插件仓库及 ObsidianZ 示例库。
