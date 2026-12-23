## 这是什么？

Note Chain 的桌面端 HTTP/HTTPS 服务用于在本地运行 MCP、Online Vault（浏览器读写笔记）和 OldBuddy 等扩展功能。

> 安全提示：这类服务具备读取、写入乃至调用本地脚本的能力。仅在明确需要时开启，优先使用本机地址 `127.0.0.1`，避免直接暴露在公网或不可信网络中。发布版的默认配置可能并非只监听本机；安装后请主动核对设置。HTTPS 仅提供传输加密，不能替代身份认证。

## 在本机使用

1. 使用桌面版 Obsidian，进入 Note Chain 设置。
2. 不需要网络服务就关闭总开关。
3. 需要 MCP 或 Online Vault 时，先检查监听地址，建议设置为 `127.0.0.1`。
4. 根据需要开启 HTTP 或 HTTPS；两个协议同时启用时，HTTP 端口默认比 HTTPS 端口大 1。
5. 如果需要跨设备访问，应先自行设计访问控制、认证与最小权限。不要使用真实生产知识库来测试未知脚本。

若 HTTPS 使用自签名证书，客户端可能要求导入信任或确认。应核对证书来源，不建议关闭证书验证。

## MCP：把脚本笔记作为工具

MCP（Model Context Protocol）可以让兼容客户端调用 Obsidian 工作流。Note Chain 将库内 Templater 脚本作为 MCP 工具来源，通常可通过 `mcp_tool` 属性或工具列表脚本组织工具。

建议的实践顺序：

1. 安装并启用 Templater。
2. 创建仅用于阅读一篇无敏感信息的测试笔记的脚本。
3. 参考 [仓库中的 MCP 示例](https://github.com/zigholding/obsidian-notechain-plugin/tree/2.2.3/examples/mcp) 准备工具定义，或学习 [ObsidianZ 中公开的 MCP 示例](https://github.com/zigholding/ObsidianZ/tree/master/%E7%AC%94%E8%AE%B0%E7%B3%BB%E7%BB%9F/Obsidian%20MCP)。
4. 将兼容 MCP 客户端配置到你实际的本机端口。
5. 优先验证只读操作，再评估写入、删除和脚本执行类能力的授权。

插件提供 Streamable HTTP MCP 和较早的 SSE 方式。根据客户端支持的传输协议填写地址。一个本地 Streamable HTTP 客户端配置示意（假设 HTTP 端口为 3001）：

```json
{
  "transport": "streamable-http",
  "url": "http://127.0.0.1:3001/mcp"
}
```

不同客户端的外层 JSON 结构可能不同，以上仅用于说明 transport 和 url 的对应关系。

## Online Vault

Online Vault 提供浏览器访问库内笔记的桌面服务功能，包括查询、渲染和编辑 Markdown。只在你控制的本机或经过安全配置的环境中使用。正式库建议保留版本备份；浏览器编辑前确认打开的笔记和保存目标。

## OldBuddy

OldBuddy 是 Note Chain 提供的本地聊天伴侣之一。在桌面端启用相应服务器配置后，可以使用「在 WebViewer 中打开 OldBuddy」命令打开界面。

如需跨设备或长期部署，请使用符合安全要求的网络和身份验证方案。本教程不建议默认开放整个笔记库或脚本执行能力给远端客户端。

## 排错清单

- 检查是否使用桌面版 Obsidian。
- 检查服务器总开关、协议开关和实际监听端口。
- 确认 MCP 客户端使用匹配的传输模式。
- 测试笔记和 Templater 依赖是否正常。
- 先验证无副作用的只读操作，失败时查看开发者控制台的报错。
