# Changelog

本项目的变更记录维护在此文件中。

## 0.0.4 - 2026-06-24

- 优化 longcat.chat 对话区域过窄：LongCat 的首页、普通对话页、Agent 对话页在懒加载样式中将 `v-chat-home`、`v-message-list`、`v-agent-message-list` 与 `page-footer` 限制为 800px。新增 LongCat 专用规则，把核心聊天内容、消息列表和底部输入栏放宽到 `min(calc(100vw - 80px), 1400px)`，同时保留左侧 `slider-menus` 不被拉伸。
- 系统性收紧通义/千问、ChatGLM、Grok、腾讯元宝分支中的旧式通用选择器：避免裸 `[class*="chat"]` / `[class*="conversation"]` / `[class*="input"]` 命中侧栏、导航、登录框或上传控件，改用更精确的 chat panel/container/main/body/content/window、conversation list/container/main、message-list、chat-input/message-input/chat-editor。
- 对 Gemini、天工、ChatGPT/Claude/OAIFree 默认分支补充保守宽度增强：覆盖常见 `max-w-2xl/3xl/4xl/5xl` 和主聊天/composer 容器，但限制在 `main`/聊天窗口作用域内，避免误伤弹窗和侧栏。
- 同步更新 `probe.js` / `verify.js`：修正 Baidu 与 LongCat 的验证 CSS，修正 MiniMax 转义选择器，并为 MiniMax/HuggingFace 增加显式 Tailwind/Svelte 探测选择器，解决通用子串扫描 0 命中导致的 BAD；同时新增 Baidu/LongCat 明确测量，并把真实“0 个元素命中”视为验证不足而不是 OK。

## 0.0.3 - 2026-06-19

- 优化 chat.baidu.com 输入框：0.0.2 用 `width: calc(100vw - 200px)` + `width: 100%` 强制撑满主面板，宽屏下输入框被拉成全屏长条、且 flex 溢出把侧栏顶出视口。改为不强制主面板宽度（交给原 flex 布局），输入区与对话内容设 `max-width: 1000px` 并 `margin: auto` 居中，既加宽又不拉长，侧栏完整保留。

## 0.0.2 - 2026-06-18

- 修复 chat.baidu.com 页面变形：原 `addCommonWideStyle` 中 `[class*="chat"]` / `[class*="input"]` 会把左侧侧栏（chat-aside-container, ~200px）和顶栏 logo 强拉到全宽，导致右侧主面板被挤窄。改为只针对 `[class*="_chat-container-wrapper_"]` 主面板、其内部 `main-wrapper`、输入区与消息内容生效，不再触碰 html/body/侧栏。
- 为 minimax（agent.minimaxi.com）和 huggingface（huggingface.co/chat/）补专用规则：这两个站全部 Tailwind 工具类，没有 `chat/input/message` substring，原通用规则命中不到，加宽未生效。新规则基于实际 DOM（minimax 的 `relative.flex.min-h-0.min-w-0.flex-1.flex-col`、huggingface 的 `pointer-events-none.relative.flex.min-h-0.min-w-0.svelte-11kuu6h`）撑满主面板，明确限制侧栏宽度 260px。
- 收紧通用 `addCommonWideStyle` 选择器，避免误伤：把裸 `[class*="chat"]` / `[class*="conversation"]` / `[class*="input"]` 替换为更精确的 `[class*="chat-panel"] / [class*="chat-container"] / [class*="chat-main"] / [class*="chat-body"] / [class*="chat-content"] / [class*="chat-window"]` 与 `[class*="chat-input"] / [class*="message-input"] / [class*="chat-editor"]`。
- 新增 `probe.js` / `verify.js` 回归探测脚本（仅开发用，不进 release）。

## 0.0.1 - 2026-06-05

- 初始化 GitHub 仓库并发布首个版本
- 补充 `@downloadURL` 与 `@updateURL`
- 支持主流 AI 聊天站点的加宽显示
- 优化极光新标签页网站盒子中的内嵌聊天窗口
- 优化 LongCat 在网站盒子中的居中与左右留白