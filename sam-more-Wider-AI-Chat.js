// ==UserScript==
// @name         sam-more-Wider-AI-Chat
// @name:zh-CN   更宽的AI对话窗口↔️
// @namespace    sam-more-Wider-AI-Chat
// @version      0.0.4
// @description  Make the AI chat dialog window wider for ChatGPT/Claude/Kimi/Tongyi/Qwen/ChatGLM/Tiangong/Deepseek/Gemini/Tencent Yuanbao/grok/Doubao/LongCat/Minimax/Baidu/Dangbei/Stepfun/Wenxiaobai/Xiaoyi/HuggingFace/Wukong
// @description:zh-CN 使 ChatGPT/Claude/Kimi/通义/千问/智谱GLM/天工/Deepseek/Gemini/腾讯元宝/grok/豆包/美团龙猫/Minimax/文心一言/当贝AI/阶跃/文小白/华为小艺/HuggingFace/小悟空 中的AI对话窗口更宽。* 特别优化极光新标签页网站盒子
// @author       SamuelYooo
// @match        http*://chatgpt.com/c/*
// @match        http*://chatgpt.com/*
// @match        http*://new.oaifree.com/*
// @match        https://shared.oaifree.com/*
// @match        http*://www.aicnn.cn/oaifree/*
// @match        http*://chat.aicnn.xyz/*
// @match        http*://plus.aivvm.com/*
// @match        http*://kimi.moonshot.cn/chat/*
// @match        http*://kimi.moonshot.cn/*
// @match        https://www.kimi.com/*
// @match        http*://tongyi.aliyun.com/qianwen*
// @match        https://chat.qwen.ai/*
// @match        https://www.tiangong.cn/*
// @match        http*://chatglm.cn/*
// @match        https://claude.ai/*
// @match        https://chat.deepseek.com/*
// @include      https://*claude*/*
// @match        https://chat.kelaode.ai/*
// @match        https://gemini.google.com/*
// @match        https://grok.com/*
// @match        https://yuanbao.tencent.com/*
// @match        https://www.doubao.com/*
// @match        https://longcat.chat/*
// @match        https://agent.minimaxi.com/*
// @match        https://chat.baidu.com/*
// @match        https://comate.baidu.com/zh/chat*
// @match        https://ai.dangbei.com/chat*
// @match        https://chat.stepfun.com/chats*
// @match        https://www.wenxiaobai.com/*
// @match        https://xiaoyi.huawei.com/chat*
// @match        https://huggingface.co/chat/*
// @match        https://wukong.com/chat*
// @icon     data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iNSIgcnk9IjUiIGZpbGw9IiM2YmIiLz4KICA8cGF0aCBkPSJtMTcgMTMuNyA0LTQtNC00bS0xMCA4LTQtNCA0LTRtMTMuOTk5IDMuODI1SDMuMjE1Ii8+CiAgPHBhdGggZD0iTTE5IDE2aC0yLjVhLjk5LjkgMCAwIDAtLjc3NS4zNzVsLTIuOSAzLjY1Yy0uNC41LTEuMTYyLjUtMS41NjMgMGwtMi45MjUtMy42NUEuOTkuOSAwIDAgMCA3LjUgMTZINWMtMS42NjMgMC0zLTEuMzM4LTMtM1Y2YzAtMS42NjIgMS4zNS0zIDMtM2gxNGEzIDMgMCAwIDEgMyAzdjdjMCAxLjY2Mi0xLjM1IDMtMyAzWiIgZmlsbC1vcGFjaXR5PSIuMTYiIHN0cm9rZT0iI0VFRSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L3N2Zz4K
// @license      AGPL-v3.0
// @grant        GM_addStyle
// @downloadURL  https://raw.githubusercontent.com/SamuelYooo/sam-more-Wider-AI-Chat/main/sam-more-Wider-AI-Chat.js
// @updateURL    https://raw.githubusercontent.com/SamuelYooo/sam-more-Wider-AI-Chat/main/sam-more-Wider-AI-Chat.js
// ==/UserScript==

(function() {

  var limit_anser_height = false;

  function addCommonWideStyle(siteName, includeRootShell, options = {}) {
    const widthVar = `--${siteName}-dynamic-width`;
    const gutterVar = `--${siteName}-horizontal-gutter`;
    const rootShellSelectors = includeRootShell ? `
    #root,
    #app,` : "";
    const centerShellSelectors = includeRootShell ? `
    #root,
    #app,` : "";
    // 注意：选择器尽量收紧，避免误伤侧栏/导航。
    //   - 用 [class*="chat-panel"] / [class*="chat-container"] / [class*="chat-main"]
    //     代替裸的 [class*="chat"]（后者会命中 chat-aside / chat-header 等）。
    //   - [class*="message-list"] 保持不变，本身就够精确。
    //   - [class*="input"] 收紧为 [class*="chat-input"] / [class*="message-input"]
    //     / [class*="chat-editor"]，避免命中登录表单 / 搜索框 / 文件上传。
    const chatPanelSelectors = `
    [class*="chat-panel"],
    [class*="chat-container"],
    [class*="chat-main"],
    [class*="chat-body"],
    [class*="chat-content"],
    [class*="chat-window"],
    [class*="conversation-list"],
    [class*="conversation-container"],
    [class*="conversation-main"],
    [class*="message-list"]`;
    const chatInputSelectors = `
    [class*="chat-input"],
    [class*="message-input"],
    [class*="chat-editor"]`;
    const centeringStyle = options.centerContent ? `

    main,
    main > div,${centerShellSelectors}
    ${chatPanelSelectors},
    ${chatInputSelectors} {
      margin-inline: auto !important;
    }
    ` : "";

    GM_addStyle(`
    :root {
      ${widthVar}: min(calc(100vw - 40px), 2000px) !important;
      ${gutterVar}: clamp(16px, 3vw, 40px) !important;
    }

    html,
    body {
      width: 100% !important;
      min-width: 0 !important;
    }

    main,
    main > div,${rootShellSelectors}
    div:has(> textarea),
    div:has(> div > textarea),
    div:has(> [contenteditable="true"]),
    ${chatPanelSelectors},
    ${chatInputSelectors} {
      width: min(calc(100% - (var(${gutterVar}) * 2)), var(${widthVar})) !important;
      max-width: var(${widthVar}) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    textarea,
    [contenteditable="true"],
    .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }

    main article,
    main [class*="message"],
    main [class*="markdown"],
    main [class*="answer"],
    main [class*="content"],
    #root [class*="message"],
    #root [class*="markdown"],
    #root [class*="answer"],
    #root [class*="content"] {
      width: min(calc(100% - (var(${gutterVar}) * 2)), var(${widthVar})) !important;
      max-width: var(${widthVar}) !important;
      min-width: 0 !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    main pre,
    main code,
    #root pre,
    #root code {
      max-width: 100% !important;
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }

    #root,
    #app,
    [data-testid="root"],
    [class*="layout"],
    [class*="container"] {
      min-width: 0 !important;
    }
    ${centeringStyle}
    `);
  }

  if ( /kimi.moonshot.cn|www.kimi.com/.test(location.href) ) {
    console.log("kimi");
    GM_addStyle(`
    div[data-testid]  div[data-index]  div.MuiBox-root {
      max-width: 100% !important;
    }
    #app div.chat-editor {
      max-width: calc(100% - 50px);
    }

    div[class^=mainContent] div.MuiBox-root > div[class^=chatBottom_]
     {
      max-width: calc(100% - 50px);
    }
    div.chat-detail-main div.chat-content-container > div.chat-content-list {
      max-width: calc(100% - 50px);
    }
    div.history-modal-container div.history-modal-list {
      max-width: 90%;
    }

    #scroll-list div[class^=chatItemBox_].MuiBox-root {
      max-width: 100%;
    }
    #root > div > div[class*=mainContent] > div[class*=layoutContent] > div.MuiBox-root > div.MuiBox-root[class*=homepage] > div.MuiContainer-root.MuiContainer-maxWidthMd {
      max-width: calc(100% - 100px);
    }
    div.MuiBox-root[class^=homepage] div[class^=mainContent] div[class^=chatInput_ ] div[class^=inputInner_] div[class^=editor] {
      max-height: 600px;
    }
    `);

    if (limit_anser_height) {
      GM_addStyle(`
        div[class^=mainContent] div[class^=chatInput_ ] div[class^=inputInner_] div[class^=editor] {      max-height: 400px;    }
      `);
    }
  } else if ( /chat.deepseek.com/.test(location.href) ) {
    console.log("deepseek");
    GM_addStyle(`
    :root {
      --deepseek-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
      --message-list-max-width: var(--deepseek-dynamic-width) !important;
    }

    div:has( > #latest-context-divider) {
      width: 95% !important;
      max-width: var(--deepseek-dynamic-width) !important;
    }
    div:has( > div > #chat-input) {
      width: 95% !important;
      max-width: var(--deepseek-dynamic-width) !important;
    }
    #chat-input {
      max-width: 100% !important;
      width: 100% !important;
    }
    #root > div > div.d4850e57 > div.d7ae46fd > div.ad902ce3 {
      max-width: var(--deepseek-dynamic-width) !important;
    }
    #root > div > div.c3ecdb44 > div.f2eea526 > div > div > div.a2f8e4bb {
      max-width: var(--deepseek-dynamic-width) !important;
    }

    #root > div > div.c3ecdb44 > div.f2eea526 > div > div > div.a2f8e4bb > div.aaff8b8f.eb830e32 > div > div > div.fad49dec {
      max-height: 50vh;
    }
    #root main,
    #root [class*="message"],
    #root [class*="markdown"],
    #root [class*="answer"],
    #root [class*="content"] {
      max-width: var(--deepseek-dynamic-width) !important;
    }
    #root [class*="markdown"],
    #root [class*="message"],
    #root [class*="answer"] {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    #root pre,
    #root code {
      max-width: 100% !important;
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }
    `);

    if (limit_anser_height) {
      GM_addStyle(`
      #root > div > div > div:nth-child(2) > div > div > div > div > div > div {
        max-height: 600px;
        overflow-y: auto;
      }`);
    }
  } else if ( /tongyi.aliyun.com|chat.qwen.ai/.test(location.href) ) {
    console.log("tongyi/qwen");
    GM_addStyle(`
    :root {
      --qwen-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
      --tongyi-chat-max-width: var(--qwen-dynamic-width) !important;
    }

    div[class^=mainContent] div[class^=questionItem--] {
      width:90% !important;
      max-width: var(--qwen-dynamic-width) !important;
    }
    div[class^=mainContent] div[class^=answerItem--] {
      width:90% !important;
      max-width: var(--qwen-dynamic-width) !important;
    }
    div[class^=mainContent] div[class^=inputOutWrap--] {
      width:90% !important;
      max-width: var(--qwen-dynamic-width) !important;
    }

    main,
    main > div,
    #root,
    #app,
    [class*="chat-panel"],
    [class*="chat-container"],
    [class*="chat-main"],
    [class*="chat-body"],
    [class*="chat-content"],
    [class*="chat-window"],
    [class*="conversation-list"],
    [class*="conversation-container"],
    [class*="conversation-main"],
    [class*="message-list"],
    [class*="chat-input"],
    [class*="message-input"],
    [class*="chat-editor"] {
      max-width: var(--qwen-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    textarea,
    [contenteditable="true"],
    .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }

    main article,
    main [class*="message"],
    main [class*="markdown"],
    main [class*="answer"],
    main [class*="content"],
    #root [class*="message"],
    #root [class*="markdown"],
    #root [class*="answer"],
    #root [class*="content"] {
      max-width: var(--qwen-dynamic-width) !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    main pre,
    main code,
    #root pre,
    #root code {
      max-width: 100% !important;
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }
    `);
  } else if ( /www.tiangong.cn/.test(location.href) ) {
    console.log("tiangong");
    GM_addStyle(`
    :root {
      --tiangong-dynamic-width: min(calc(100vw - 80px), 1600px) !important;
      --search-max-width: var(--tiangong-dynamic-width) !important;
    }

    #app > div > div > main > div.overflow-y-scroll.w-full > div.search-content.relative.flex.w-full.flex-row.justify-center,
    #app > div > div > main > div.overflow-y-scroll.w-full > div.search-content.relative.flex.w-full.flex-row.justify-center > label.w-full.cursor-default.select-auto,
    main .search-content,
    main label.w-full {
      width: min(100%, var(--tiangong-dynamic-width)) !important;
      max-width: var(--tiangong-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }`);
  } else if (/chatglm.cn/.test(location.href)) {
    console.log("chatglm");
    GM_addStyle(`
    :root {
      --chatglm-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
    }

    div.conversation-inner.dialogue >  div.conversation-list.detail > div.item.conversation-item {
      max-width: var(--chatglm-dynamic-width) !important;
    }
    .markdown-body.md-body {
      max-width: var(--chatglm-dynamic-width) !important;
    }

    main,
    main > div,
    #app,
    div:has(> textarea),
    div:has(> div > textarea),
    div:has(> [contenteditable="true"]),
    [class*="chat-panel"],
    [class*="chat-container"],
    [class*="chat-main"],
    [class*="chat-body"],
    [class*="chat-content"],
    [class*="chat-window"],
    [class*="conversation-list"],
    [class*="conversation-container"],
    [class*="conversation-main"],
    [class*="message-list"],
    [class*="chat-input"],
    [class*="message-input"],
    [class*="chat-editor"] {
      max-width: var(--chatglm-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    textarea,
    [contenteditable="true"],
    .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }

    main article,
    main [class*="message"],
    main [class*="markdown"],
    main [class*="answer"],
    main [class*="content"],
    .markdown-body.md-body {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    main pre,
    main code,
    .markdown-body pre,
    .markdown-body code {
      max-width: 100% !important;
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }
    `);
  } else if (/gemini.google.com/.test(location.href)) {
    console.log("gemini");
    GM_addStyle(`
    :root {
      --gemini-dynamic-width: min(calc(100vw - 80px), 1600px) !important;
    }

    #chat-history > infinite-scroller > div,
    chat-window .chat-container,
    chat-window .bottom-container,
    chat-window .input-area-container,
    main .content-container {
      width: min(100%, var(--gemini-dynamic-width)) !important;
      max-width: var(--gemini-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
      margin-left: auto !important;
      margin-right: auto !important;
    }`);

  } else if (/grok.com/.test(location.href)) {
    console.log("grok.com");
    GM_addStyle(`
    :root {
      --grok-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
    }

    main div.relative.w-full.flex.flex-col.items-center > div.w-full.max-w-3xl.flex.flex-col {
       max-width: var(--grok-dynamic-width) !important;
    }
    main div.flex.flex-col.items-center > div.flex.flex-col-reverse.items-center > form.bottom-0.w-full.items-center.justify-center > div.justify-center.w-full {
       max-width: var(--grok-dynamic-width) !important;
    }
    main .max-w-3xl  {
      width:95% !important;
      max-width:96% !important;
    }
    div.absolute.mx-auto.z-50 {
      max-width: var(--grok-dynamic-width) !important;
    }
    div.absolute.mx-auto.z-50 .duration-100.relative.w-full {
      max-width: var(--grok-dynamic-width) !important;
    }
    main,
    main > div,
    div:has(> textarea),
    div:has(> div > textarea),
    div:has(> [contenteditable="true"]),
    [class*="chat-panel"],
    [class*="chat-container"],
    [class*="chat-main"],
    [class*="chat-body"],
    [class*="chat-content"],
    [class*="chat-window"],
    [class*="conversation-list"],
    [class*="conversation-container"],
    [class*="conversation-main"],
    [class*="message-list"],
    [class*="chat-input"],
    [class*="message-input"],
    [class*="chat-editor"] {
      max-width: var(--grok-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    textarea,
    [contenteditable="true"],
    .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }
    main article,
    main [class*="message"],
    main [class*="markdown"],
    main [class*="answer"],
    main [class*="content"] {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    main pre,
    main code {
      max-width: 100% !important;
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }
   `);

  } else if (/yuanbao.tencent.com/.test(location.href)) {
    console.log("yuanbao");
    GM_addStyle(`
    :root {
      --yuanbao-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
      --hunyuan-chat-list-max-width: var(--yuanbao-dynamic-width) !important;
    }

    main,
    main > div,
    [class*="chat-panel"],
    [class*="chat-container"],
    [class*="chat-main"],
    [class*="chat-body"],
    [class*="chat-content"],
    [class*="chat-window"],
    [class*="conversation-list"],
    [class*="conversation-container"],
    [class*="conversation-main"],
    [class*="message-list"],
    [class*="chat-input"],
    [class*="message-input"],
    [class*="chat-editor"] {
      max-width: var(--yuanbao-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    textarea,
    [contenteditable="true"],
    .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }

    main [class*="message"],
    main [class*="markdown"],
    main [class*="answer"],
    main [class*="content"] {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    main pre,
    main code {
      max-width: 100% !important;
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }
    `);
  } else if (/www.doubao.com/.test(location.href)) {
    console.log("doubao - 修复颜色和换行问题");
    GM_addStyle(`
    /* 1. 定义全局动态宽度变量和颜色变量 */
    :root {
      --doubao-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
      --receive-bg-color: #E6F4EA !important; /* 淡绿色 */
      --receive-border-color: #B2F0C6 !important;
      --send-bg-color: #F0F8FF !important; /* 淡蓝色 (护眼) */
      --send-border-color: #D6E4FF !important;
    }

    /* 2. 应用到整个聊天页面的居中容器 */
    .container-SrVXPg {
      --center-content-max-width: var(--doubao-dynamic-width) !important;
    }

    /* 3. 关键: 调整消息块的布局和样式 */
    /* 3.1 接收消息 */
    /* 使用更精确的选择器，定位到消息块的最外层flex容器 */
    div[data-testid="receive_message"] > div.flex.flex-col.flex-grow {
      align-self: flex-start !important; /* 左对齐 */
      max-width: 95% !important; /* 最大宽度95% */
    }
    /* 为接收消息的气泡设置样式 */
    div[data-testid="receive_message"] .container-QQkdo4 {
      background-color: var(--receive-bg-color) !important;
      border: 1px solid var(--receive-border-color) !important;
      border-radius: 12px !important; /* 圆润的边角 */
      padding: 12px 16px !important;
    }

    /* 3.2 发送消息 */
    /* 使用更精确的选择器 */
    div[data-testid="send_message"] > div.flex.flex-col.flex-grow {
      align-self: flex-start !important; /* 左对齐 */
      max-width: 95% !important; /* 最大宽度95% */
    }
    /* 为发送消息的气泡设置样式 */
    div[data-testid="send_message"] .container-QQkdo4 {
      background-color: var(--send-bg-color) !important; /* 淡蓝色 */
      border: 1px solid var(--send-border-color) !important;
      border-radius: 12px !important;
      padding: 12px 16px !important;
    }

    /* 4. 文字编辑窗口 */
    #chat-route-layout {
      --content-max-width: var(--doubao-dynamic-width) !important;
      --chat-area-max-width: var(--doubao-dynamic-width) !important;
    }
    .chat-input-container,
    .input-container,
    .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }
    `);
  } else if (/longcat.chat/.test(location.href)) {
    console.log("longcat");
    // LongCat 的首页、普通对话页、Agent 对话页分别在懒加载 CSS 中把
    // 内容区/消息列表/底部输入栏限制为 800px（v-chat-home、v-message-list、
    // v-agent-message-list、page-footer）。通用规则只能命中外层，无法覆盖这些
    // scoped class，因此这里单独放宽核心聊天区域，同时不动左侧 slider-menus。
    GM_addStyle(`
    :root {
      --longcat-dynamic-width: min(calc(100vw - 80px), 1400px) !important;
    }

    .v-app-container,
    .app-hide-menus-content,
    .app-menus-content,
    .app-page-content {
      min-width: 0 !important;
    }

    .v-chat-home .chat-home-content,
    .v-chat-home .chat-input-container,
    .v-message-list,
    .v-agent-message-list,
    .message-list,
    .v-agent-share-message-list,
    .page-footer {
      width: min(100%, var(--longcat-dynamic-width)) !important;
      max-width: var(--longcat-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
      margin-left: auto !important;
      margin-right: auto !important;
    }

    .chat-input-footer,
    .v-chat-home .chat-welcome-container,
    .v-chat-user-message,
    .v-agent-chat-user-message,
    .mt-markdown-body {
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    .v-chat-user-message .user-message,
    .v-agent-chat-user-message .user-message {
      max-width: 88% !important;
    }

    .v-chat-user-message .user-message .user-text,
    .v-agent-chat-user-message .user-message .user-text,
    .mt-markdown-body,
    .mt-markdown-body pre,
    .mt-markdown-body code,
    .mt-markdown-body table {
      max-width: 100% !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    .mt-markdown-body pre,
    .mt-markdown-body code,
    .mt-markdown-body table {
      overflow-x: auto !important;
    }
    `);
  } else if (/agent.minimaxi.com/.test(location.href)) {
    console.log("minimax");
    // minimax (agent.minimaxi.com) 全部用 Tailwind 工具类，没有任何
    // chat/input/message substring，通用 addCommonWideStyle 完全命中不到。
    // 页面布局：260px 侧栏 (absolute inset-y-0 left-0 ... flex-shrink-0)
    //           + 主面板 (relative flex min-h-0 min-w-0 flex-1 flex-col)
    // 主面板内部有个 max-w-[768px] 的内容栏，ProseMirror 输入框为
    // `.tiptap.ProseMirror.rich-text-editor`。
    GM_addStyle(`
    /* 1. 主面板：去掉原来的 768px 上限，撑满除侧栏外的可用宽度 */
    .relative.flex.min-h-0.min-w-0.flex-1.flex-col {
      width: calc(100vw - 260px) !important;
      max-width: min(calc(100vw - 40px), 2000px) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    .relative.flex.h-full.min-w-0.flex-1.flex-col,
    .relative.h-full.overflow-y-auto.\\[scrollbar-gutter\\:stable\\] {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
    }

    /* 2. 主面板里的内容栏：去掉 768px 硬上限 */
    .flex.w-full.relative.z-\\[2\\].max-w-\\[768px\\] {
      max-width: 100% !important;
      width: 100% !important;
    }

    /* 3. 输入框（ProseMirror tiptap 编辑器）撑满 */
    .tiptap.ProseMirror.rich-text-editor {
      max-width: 100% !important;
      width: 100% !important;
    }

    /* 4. 长内容换行 */
    .tiptap.ProseMirror,
    .ProseMirror {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    /* 5. 防止侧栏被误伤：明确限制侧栏最大宽度 */
    .absolute.inset-y-0.left-0.z-\\[70\\].flex-shrink-0,
    .flex.flex-col.bg-bg_grouped_secondary.overflow-hidden.z-50.relative.select-none {
      max-width: 260px !important;
      width: 260px !important;
      flex-shrink: 0 !important;
    }
    `);
  } else if (/chat.baidu.com|comate.baidu.com/.test(location.href)) {
    console.log("baidu chat/comate");
    // chat.baidu.com 使用 CSS Modules 命名（_chat-aside-header_xxx_、
    // _chat-container-wrapper_xxx_、chat-input-home 等），通用 addCommonWideStyle
    // 中 [class*="chat"] / [class*="input"] 会把侧栏 (chat-aside-container, ~200px)
    // 强拉到全宽，导致主面板被挤窄、页面变形。这里单独写规则，只放宽右侧
    // 主面板与输入区，绝不动 html/body/侧栏。
    GM_addStyle(`
    /* 1. 主面板内部各层：撑满除侧栏外的可用宽度，保留父级 flex 居中 */
    [class*="_chat-container-main-wrapper_"],
    [class*="_new-page_"],
    [class*="_new-home_"] {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    /* 2. 输入区：适度加宽但设上限并居中，避免被拉成全屏长条 */
    [class*="_new-input-wrapper_"],
    .chat-input-home,
    .chat-input-background,
    .input-root {
      width: 100% !important;
      max-width: 1000px !important;
      min-width: 0 !important;
      margin-left: auto !important;
      margin-right: auto !important;
      box-sizing: border-box !important;
    }

    /* 3. 输入框内编辑区域随容器宽度 */
    .chat-input-home textarea,
    .chat-input-home [contenteditable="true"],
    .chat-input-home .ProseMirror {
      max-width: 100% !important;
      width: 100% !important;
    }

    /* 4. 对话内容区（消息列表）：加宽并居中 */
    [class*="_chat-list_"],
    [class*="_message-list_"],
    [class*="_dialog-content_"] {
      max-width: 1000px !important;
      margin-left: auto !important;
      margin-right: auto !important;
    }

    /* 5. 消息与 markdown 内容：只放开换行，不强制宽度 */
    [class*="_chat-container_"] pre,
    [class*="_chat-container_"] code,
    [class*="_chat-container_"] [class*="message"],
    [class*="_chat-container_"] [class*="markdown"],
    [class*="_chat-container_"] [class*="answer"],
    [class*="_chat-container_"] [class*="content"] {
      max-width: 100% !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    [class*="_chat-container_"] pre,
    [class*="_chat-container_"] code {
      overflow-x: auto !important;
      white-space: pre-wrap !important;
    }
    `);
  } else if (/ai.dangbei.com/.test(location.href)) {
    console.log("dangbei ai");
    addCommonWideStyle("dangbei", true);
  } else if (/chat.stepfun.com/.test(location.href)) {
    console.log("stepfun");
    addCommonWideStyle("stepfun", true);
  } else if (/www.wenxiaobai.com/.test(location.href)) {
    console.log("wenxiaobai");
    addCommonWideStyle("wenxiaobai", true);
  } else if (/xiaoyi.huawei.com/.test(location.href)) {
    console.log("xiaoyi");
    addCommonWideStyle("xiaoyi", true);
  } else if (/wukong.com\/chat/.test(location.href)) {
    console.log("wukong");
    addCommonWideStyle("wukong", true);
  } else if (/huggingface.co\/chat/.test(location.href)) {
    console.log("huggingface");
    // huggingface.co/chat 全部 Tailwind 工具类，无 chat/input/message substring，
    // 通用规则命中不到。布局：<nav> 260px 侧栏 (max-md:hidden, grid grid-cols-1
    // grid-rows-[auto_1fr_auto] overflow-hidden *:w-[260px]) + 主面板
    // (pointer-events-none relative flex min-h-0 min-w-0 svelte-11kuu6h)。
    // 底部表单的最大宽度是 max-w-4xl (896px)。
    GM_addStyle(`
    /* 1. 主面板：撑满除侧栏外的可用宽度 */
    .pointer-events-none.relative.flex.min-h-0.min-w-0.svelte-11kuu6h {
      width: calc(100vw - 260px) !important;
      max-width: min(calc(100vw - 40px), 2000px) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    /* 2. 底部输入容器：去掉 max-w-3xl 限制 */
    .pointer-events-none.absolute.inset-x-0.bottom-0.z-0.mx-auto.flex.w-full.max-w-3xl {
      max-width: 100% !important;
      width: 100% !important;
    }

    /* 3. 输入表单与输入框 */
    form.relative.flex.w-full.max-w-4xl {
      max-width: 100% !important;
      width: 100% !important;
    }
    textarea.scrollbar-custom {
      max-width: 100% !important;
      width: 100% !important;
    }

    /* 4. 长内容换行 */
    textarea, pre, code {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      white-space: pre-wrap !important;
    }

    /* 5. 防止侧栏被误伤：明确限制宽度 */
    nav.grid.max-h-dvh.grid-cols-1.grid-rows-\\[auto_1fr_auto\\].overflow-hidden.max-md\\:hidden {
      max-width: 260px !important;
      width: 260px !important;
      flex-shrink: 0 !important;
    }
    `);
  } else {
    console.log("chatgpt/claude");

    const chatWiderStyle = `
    :root {
      --default-chat-dynamic-width: min(calc(100vw - 80px), 1600px) !important;
    }

    main .xl\\:max-w-\\[48rem\\],
    main .max-w-2xl,
    main .max-w-3xl,
    main .max-w-4xl,
    main .max-w-5xl,
    main div.mx-auto.md\\:max-w-3xl,
    main div.mx-auto.flex,
    main form,
    main div.composer-parent {
      width: min(100%, var(--default-chat-dynamic-width)) !important;
      max-width: var(--default-chat-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }

    div.ProseMirror.break-words.ProseMirror-focused {
      max-width:100%;
    }
    body > div.flex.min-h-screen.w-full div.flex.flex-col div.flex.gap-2 div.mt-1.max-h-96.w-full.overflow-y-auto.break-words > div.ProseMirror.break-words{
      max-width:90%;
    }

    body > div.flex.min-h-screen.w-full > div > main > div.top-5.z-10.mx-auto.w-full.max-w-2xl.md{
      max-width:100%;
    }

    body > div.flex.min-h-screen.w-full > div > main > div.mx-auto.w-full.max-w-2xl.px-1.md {
      max-width:100%;
    }
    body > div.flex.min-h-screen.w-full > div > main.max-w-7xl {
      max-width: 90rem;
    }
    main > div.composer-parent  article > div.text-base > div.mx-auto {
      max-width: 95%;
    }
    main article > div.text-base > div.mx-auto {
      max-width: 95%;
    } `;

    if (limit_anser_height) {
      GM_addStyle(`
    pre > div.rounded-md > div.overflow-y-auto {
      max-height: 50vh;
      overflow: auto;
      scrollbar-width: thin;
      scrollbar-color: #aaaa #1111;
    }
    .code-block__code {
      max-height: 50vh;
      overflow: auto;
      scrollbar-width: thin;
      scrollbar-color: #aaaa #1111;
    }
    pre > div.rounded-md > div.overflow-y-auto ::-webkit-scrollbar-track {
      background: #1111;
    }
    pre > div.rounded-md > div.overflow-y-auto ::-webkit-scrollbar-thumb {
      background: #aaaa;
    }
    pre > div.rounded-md > div.overflow-y-auto ::-webkit-scrollbar-thumb:hover {
      background: #0008;
    }
    `);
    }

    GM_addStyle(chatWiderStyle);

    enhanceAddStyle();

    function enhanceAddStyle(setStyle) {
      const chat = document.querySelector("main > div.composer-parent  article > div.text-base > div.mx-auto");
      if (chat) {
        if( window.getComputedStyle(chat).maxWidth != '95%') {
          GM_addStyle(chatWiderStyle);
        }
      } else {
        setTimeout(enhanceAddStyle, 1100);
      }
    }

    function link_addhref() {
      document.querySelectorAll('div[data-message-id] a[rel="noreferrer"]').forEach(function(item) {
        if(!item.href){
          item.href = item.innerText;
          item.target = "_blank"
        }
      });
      setTimeout(link_addhref, 1800);
    }
    link_addhref();

  }

})();
