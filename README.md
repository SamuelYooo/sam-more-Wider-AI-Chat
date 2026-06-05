# sam-more-Wider-AI-Chat

[![Install](https://img.shields.io/badge/Install-Userscript-2ea44f?style=flat-square)](https://raw.githubusercontent.com/SamuelYooo/sam-more-Wider-AI-Chat/main/sam-more-Wider-AI-Chat.js)
[![License](https://img.shields.io/badge/License-AGPL--3.0-blue?style=flat-square)](./LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/SamuelYooo/sam-more-Wider-AI-Chat?style=flat-square)](https://github.com/SamuelYooo/sam-more-Wider-AI-Chat/commits/main)

让常见 AI 聊天网站的对话区域更宽，减少窄列换行，提升阅读和输入体验。

当前额外适配：
- 极光新标签页网站盒子中的内嵌 AI 聊天窗口
- LongCat 在网站盒子中的居中与对称留白

## 预览

![sam-more-Wider-AI-Chat 预览图](./assets/preview.svg)

## 功能

- 自动放宽聊天主区域、消息区域、输入区域宽度
- 优化长文本、代码块换行与横向溢出
- 针对部分站点做单独兼容
- 支持内嵌页面场景，不再局限顶层页面

## 支持站点

- ChatGPT
- Claude
- Kimi
- 通义 / Qwen
- 智谱 ChatGLM
- 天工
- DeepSeek
- Gemini
- Grok
- 腾讯元宝
- 豆包
- 美团 LongCat
- MiniMax
- 文心一言 / 百度 Comate
- 当贝 AI
- 阶跃
- 文小白
- 华为小艺
- Hugging Face Chat
- 小悟空

实际支持范围以脚本头部的 `@match` / `@include` 为准。

## 安装

1. 浏览器安装 Tampermonkey 或同类用户脚本扩展。
2. 打开以下脚本地址：

```text
https://raw.githubusercontent.com/SamuelYooo/sam-more-Wider-AI-Chat/main/sam-more-Wider-AI-Chat.js
```

3. 确认安装并启用脚本。

## 自动更新

- 下载地址：
  `https://raw.githubusercontent.com/SamuelYooo/sam-more-Wider-AI-Chat/main/sam-more-Wider-AI-Chat.js`
- 更新地址：
  `https://raw.githubusercontent.com/SamuelYooo/sam-more-Wider-AI-Chat/main/sam-more-Wider-AI-Chat.js`

## 更新日志

详细记录见 [CHANGELOG.md](./CHANGELOG.md)。

## 开发

仓库地址：

```text
https://github.com/SamuelYooo/sam-more-Wider-AI-Chat
```

本项目当前为单文件用户脚本，核心文件：

- `sam-more-Wider-AI-Chat.js`

## License

AGPL-3.0
