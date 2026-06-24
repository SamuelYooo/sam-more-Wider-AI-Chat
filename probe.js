// probe.js — Self-contained probe used to detect layout regressions on each
// site adapted by sam-more-Wider-AI-Chat.js.
//
// How it works:
//   1. Visit each test URL.
//   2. Capture before-rects of every element with a class containing the
//      substrings the script targets ("chat", "conversation", "message",
//      "input", "list", "header", "sidebar", "menu", "sider").
//   3. Inject the SAME CSS the userscript would inject for that site (drawn
//      from sam-more-Wider-AI-Chat.js).
//   4. Re-measure rects. Any element whose width or x changed unexpectedly
//      is flagged. Sidebars/headers/navs (typically <300px) becoming >500px
//      are flagged as layout regressions.
//   5. Print a per-site verdict.

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TARGETS = [
  // (label, url, cssToInject)
  [
    'baidu',
    'https://chat.baidu.com/',
    `
    [class*="_chat-container-main-wrapper_"], [class*="_new-page_"], [class*="_new-home_"] {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    [class*="_new-input-wrapper_"], .chat-input-home, .chat-input-background, .input-root {
      width: 100% !important; max-width: 1000px !important; min-width: 0 !important;
      margin-left: auto !important; margin-right: auto !important;
      box-sizing: border-box !important;
    }
    [class*="_chat-list_"], [class*="_message-list_"], [class*="_dialog-content_"] {
      max-width: 1000px !important;
      margin-left: auto !important; margin-right: auto !important;
    }
    [class*="_chat-container_"] pre, [class*="_chat-container_"] code,
    [class*="_chat-container_"] [class*="message"], [class*="_chat-container_"] [class*="markdown"],
    [class*="_chat-container_"] [class*="answer"], [class*="_chat-container_"] [class*="content"] {
      max-width: 100% !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    `
  ],
  [
    'minimax',
    'https://agent.minimaxi.com/',
    `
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
    .flex.w-full.relative.z-\\[2\\].max-w-\\[768px\\] {
      max-width: 100% !important;
      width: 100% !important;
    }
    .tiptap.ProseMirror.rich-text-editor {
      max-width: 100% !important;
      width: 100% !important;
    }
    .tiptap.ProseMirror, .ProseMirror {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }
    .absolute.inset-y-0.left-0.z-\\[70\\].flex-shrink-0,
    .flex.flex-col.bg-bg_grouped_secondary.overflow-hidden.z-50.relative.select-none {
      max-width: 260px !important;
      width: 260px !important;
      flex-shrink: 0 !important;
    }
    `
  ],
  [
    'longcat',
    'https://longcat.chat/',
    `
    :root { --longcat-dynamic-width: min(calc(100vw - 80px), 1400px) !important; }
    .v-app-container, .app-hide-menus-content, .app-menus-content, .app-page-content { min-width: 0 !important; }
    .v-chat-home .chat-home-content, .v-chat-home .chat-input-container,
    .v-message-list, .v-agent-message-list, .message-list, .v-agent-share-message-list, .page-footer {
      width: min(100%, var(--longcat-dynamic-width)) !important;
      max-width: var(--longcat-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
      margin-left: auto !important; margin-right: auto !important;
    }
    .chat-input-footer, .v-chat-home .chat-welcome-container, .v-chat-user-message, .v-agent-chat-user-message, .mt-markdown-body {
      max-width: 100% !important; min-width: 0 !important; box-sizing: border-box !important;
    }
    .v-chat-user-message .user-message, .v-agent-chat-user-message .user-message { max-width: 88% !important; }
    .v-chat-user-message .user-message .user-text, .v-agent-chat-user-message .user-message .user-text,
    .mt-markdown-body, .mt-markdown-body pre, .mt-markdown-body code, .mt-markdown-body table {
      max-width: 100% !important; overflow-wrap: anywhere !important; word-break: break-word !important;
    }
    .mt-markdown-body pre, .mt-markdown-body code, .mt-markdown-body table { overflow-x: auto !important; }
    `
  ],
  [
    'dangbei',
    'https://ai.dangbei.com/chat',
    `
    :root { --dangbei-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
            --dangbei-horizontal-gutter: clamp(16px, 3vw, 40px) !important; }
    html, body { width: 100% !important; min-width: 0 !important; }
    main, main > div, #root, #app,
    div:has(> textarea), div:has(> div > textarea), div:has(> [contenteditable="true"]),
    [class*="chat"], [class*="conversation"], [class*="message-list"], [class*="input"] {
      width: min(calc(100% - (var(--dangbei-horizontal-gutter) * 2)), var(--dangbei-dynamic-width)) !important;
      max-width: var(--dangbei-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    textarea, [contenteditable="true"], .ProseMirror { max-width: 100% !important; width: 100% !important; }
    main article, main [class*="message"], main [class*="markdown"], main [class*="answer"], main [class*="content"],
    #root [class*="message"], #root [class*="markdown"], #root [class*="answer"], #root [class*="content"] {
      width: min(calc(100% - (var(--dangbei-horizontal-gutter) * 2)), var(--dangbei-dynamic-width)) !important;
      max-width: var(--dangbei-dynamic-width) !important;
      min-width: 0 !important;
      overflow-wrap: anywhere !important; word-break: break-word !important;
    }
    main pre, main code, #root pre, #root code {
      max-width: 100% !important; overflow-x: auto !important; white-space: pre-wrap !important;
    }
    #root, #app, [data-testid="root"], [class*="layout"], [class*="container"] { min-width: 0 !important; }
    `
  ],
  [
    'stepfun',
    'https://chat.stepfun.com/chats',
    `
    :root { --stepfun-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
            --stepfun-horizontal-gutter: clamp(16px, 3vw, 40px) !important; }
    html, body { width: 100% !important; min-width: 0 !important; }
    main, main > div, #root, #app,
    div:has(> textarea), div:has(> div > textarea), div:has(> [contenteditable="true"]),
    [class*="chat"], [class*="conversation"], [class*="message-list"], [class*="input"] {
      width: min(calc(100% - (var(--stepfun-horizontal-gutter) * 2)), var(--stepfun-dynamic-width)) !important;
      max-width: var(--stepfun-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    textarea, [contenteditable="true"], .ProseMirror { max-width: 100% !important; width: 100% !important; }
    main article, main [class*="message"], main [class*="markdown"], main [class*="answer"], main [class*="content"],
    #root [class*="message"], #root [class*="markdown"], #root [class*="answer"], #root [class*="content"] {
      width: min(calc(100% - (var(--stepfun-horizontal-gutter) * 2)), var(--stepfun-dynamic-width)) !important;
      max-width: var(--stepfun-dynamic-width) !important;
      min-width: 0 !important;
      overflow-wrap: anywhere !important; word-break: break-word !important;
    }
    main pre, main code, #root pre, #root code {
      max-width: 100% !important; overflow-x: auto !important; white-space: pre-wrap !important;
    }
    #root, #app, [data-testid="root"], [class*="layout"], [class*="container"] { min-width: 0 !important; }
    `
  ],
  [
    'wenxiaobai',
    'https://www.wenxiaobai.com/',
    `
    :root { --wenxiaobai-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
            --wenxiaobai-horizontal-gutter: clamp(16px, 3vw, 40px) !important; }
    html, body { width: 100% !important; min-width: 0 !important; }
    main, main > div, #root, #app,
    div:has(> textarea), div:has(> div > textarea), div:has(> [contenteditable="true"]),
    [class*="chat"], [class*="conversation"], [class*="message-list"], [class*="input"] {
      width: min(calc(100% - (var(--wenxiaobai-horizontal-gutter) * 2)), var(--wenxiaobai-dynamic-width)) !important;
      max-width: var(--wenxiaobai-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    textarea, [contenteditable="true"], .ProseMirror { max-width: 100% !important; width: 100% !important; }
    main article, main [class*="message"], main [class*="markdown"], main [class*="answer"], main [class*="content"],
    #root [class*="message"], #root [class*="markdown"], #root [class*="answer"], #root [class*="content"] {
      width: min(calc(100% - (var(--wenxiaobai-horizontal-gutter) * 2)), var(--wenxiaobai-dynamic-width)) !important;
      max-width: var(--wenxiaobai-dynamic-width) !important;
      min-width: 0 !important;
      overflow-wrap: anywhere !important; word-break: break-word !important;
    }
    main pre, main code, #root pre, #root code {
      max-width: 100% !important; overflow-x: auto !important; white-space: pre-wrap !important;
    }
    #root, #app, [data-testid="root"], [class*="layout"], [class*="container"] { min-width: 0 !important; }
    `
  ],
  [
    'xiaoyi',
    'https://xiaoyi.huawei.com/chat',
    `
    :root { --xiaoyi-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
            --xiaoyi-horizontal-gutter: clamp(16px, 3vw, 40px) !important; }
    html, body { width: 100% !important; min-width: 0 !important; }
    main, main > div, #root, #app,
    div:has(> textarea), div:has(> div > textarea), div:has(> [contenteditable="true"]),
    [class*="chat"], [class*="conversation"], [class*="message-list"], [class*="input"] {
      width: min(calc(100% - (var(--xiaoyi-horizontal-gutter) * 2)), var(--xiaoyi-dynamic-width)) !important;
      max-width: var(--xiaoyi-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    textarea, [contenteditable="true"], .ProseMirror { max-width: 100% !important; width: 100% !important; }
    main article, main [class*="message"], main [class*="markdown"], main [class*="answer"], main [class*="content"],
    #root [class*="message"], #root [class*="markdown"], #root [class*="answer"], #root [class*="content"] {
      width: min(calc(100% - (var(--xiaoyi-horizontal-gutter) * 2)), var(--xiaoyi-dynamic-width)) !important;
      max-width: var(--xiaoyi-dynamic-width) !important;
      min-width: 0 !important;
      overflow-wrap: anywhere !important; word-break: break-word !important;
    }
    main pre, main code, #root pre, #root code {
      max-width: 100% !important; overflow-x: auto !important; white-space: pre-wrap !important;
    }
    #root, #app, [data-testid="root"], [class*="layout"], [class*="container"] { min-width: 0 !important; }
    `
  ],
  [
    'wukong',
    'https://wukong.com/chat',
    `
    :root { --wukong-dynamic-width: min(calc(100vw - 40px), 2000px) !important;
            --wukong-horizontal-gutter: clamp(16px, 3vw, 40px) !important; }
    html, body { width: 100% !important; min-width: 0 !important; }
    main, main > div, #root, #app,
    div:has(> textarea), div:has(> div > textarea), div:has(> [contenteditable="true"]),
    [class*="chat"], [class*="conversation"], [class*="message-list"], [class*="input"] {
      width: min(calc(100% - (var(--wukong-horizontal-gutter) * 2)), var(--wukong-dynamic-width)) !important;
      max-width: var(--wukong-dynamic-width) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    textarea, [contenteditable="true"], .ProseMirror { max-width: 100% !important; width: 100% !important; }
    main article, main [class*="message"], main [class*="markdown"], main [class*="answer"], main [class*="content"],
    #root [class*="message"], #root [class*="markdown"], #root [class*="answer"], #root [class*="content"] {
      width: min(calc(100% - (var(--wukong-horizontal-gutter) * 2)), var(--wukong-dynamic-width)) !important;
      max-width: var(--wukong-dynamic-width) !important;
      min-width: 0 !important;
      overflow-wrap: anywhere !important; word-break: break-word !important;
    }
    main pre, main code, #root pre, #root code {
      max-width: 100% !important; overflow-x: auto !important; white-space: pre-wrap !important;
    }
    #root, #app, [data-testid="root"], [class*="layout"], [class*="container"] { min-width: 0 !important; }
    `
  ],
  [
    'huggingface',
    'https://huggingface.co/chat/',
    `
    .pointer-events-none.relative.flex.min-h-0.min-w-0.svelte-11kuu6h {
      width: calc(100vw - 260px) !important;
      max-width: min(calc(100vw - 40px), 2000px) !important;
      min-width: 0 !important;
      box-sizing: border-box !important;
    }
    .pointer-events-none.absolute.inset-x-0.bottom-0.z-0.mx-auto.flex.w-full.max-w-3xl {
      max-width: 100% !important;
      width: 100% !important;
    }
    form.relative.flex.w-full.max-w-4xl {
      max-width: 100% !important;
      width: 100% !important;
    }
    textarea.scrollbar-custom {
      max-width: 100% !important;
      width: 100% !important;
    }
    textarea, pre, code {
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      white-space: pre-wrap !important;
    }
    nav.grid.max-h-dvh.grid-cols-1.grid-rows-\[auto_1fr_auto\].overflow-hidden.max-md\:hidden {
      max-width: 260px !important;
      width: 260px !important;
      flex-shrink: 0 !important;
    }
    `
  ]
];

const REGRESSION_TAGS = ['sidebar', 'side-bar', 'sider', 'aside', 'header', 'menu', 'nav', 'logo', 'tab-', 'history', 'sidebar', 'user-info', 'toolbar'];

const EXTRA_PROBE_SELECTORS = {
  minimax: [
    '.relative.flex.min-h-0.min-w-0.flex-1.flex-col',
    '.relative.flex.h-full.min-w-0.flex-1.flex-col',
    '.relative.h-full.overflow-y-auto.\\[scrollbar-gutter\\:stable\\]',
    '.flex.w-full.relative.z-\\[2\\].max-w-\\[768px\\]',
    '.tiptap.ProseMirror.rich-text-editor',
    '.absolute.inset-y-0.left-0.z-\\[70\\].flex-shrink-0',
    '.flex.flex-col.bg-bg_grouped_secondary.overflow-hidden.z-50.relative.select-none'
  ],
  huggingface: [
    '.pointer-events-none.relative.flex.min-h-0.min-w-0.svelte-11kuu6h',
    '.pointer-events-none.absolute.inset-x-0.bottom-0.z-0.mx-auto.flex.w-full.max-w-3xl',
    'form.relative.flex.w-full.max-w-4xl',
    'textarea.scrollbar-custom',
    'nav.grid.max-h-dvh'
  ]
};

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();
  const results = [];

  for (const [label, url, css] of TARGETS) {
    const verdict = { label, url, ok: true, viewport: { w: 1366, h: 900 }, regressions: [], changed: 0, total: 0, error: null };
    const explicitSelectors = EXTRA_PROBE_SELECTORS[label] || [];
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      // Let SPA mount
      await page.waitForTimeout(2500);

      const before = await page.evaluate((extraSelectors) => {
        const SUB = ['chat', 'conversation', 'message', 'input', 'list', 'header', 'sidebar', 'menu', 'sider', 'nav', 'toolbar', 'aside', 'logo'];
        const elements = new Set();
        document.querySelectorAll('*').forEach(el => {
          if (!(el instanceof HTMLElement)) return;
          const cls = (el.className && el.className.toString) ? el.className.toString() : '';
          if (cls && SUB.some(s => cls.includes(s))) elements.add(el);
        });
        extraSelectors.forEach(sel => document.querySelectorAll(sel).forEach(el => {
          if (el instanceof HTMLElement) elements.add(el);
        }));
        const out = [];
        elements.forEach(el => {
          const cls = (el.className && el.className.toString) ? el.className.toString() : '';
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          out.push({
            tag: el.tagName,
            cls: (cls || el.id || el.tagName).slice(0, 90),
            x: Math.round(r.x), y: Math.round(r.y),
            w: Math.round(r.width), h: Math.round(r.height)
          });
        });
        return out;
      }, explicitSelectors);

      await page.addStyleTag({ content: css });

      const after = await page.evaluate((extraSelectors) => {
        const SUB = ['chat', 'conversation', 'message', 'input', 'list', 'header', 'sidebar', 'menu', 'sider', 'nav', 'toolbar', 'aside', 'logo'];
        const elements = new Set();
        document.querySelectorAll('*').forEach(el => {
          if (!(el instanceof HTMLElement)) return;
          const cls = (el.className && el.className.toString) ? el.className.toString() : '';
          if (cls && SUB.some(s => cls.includes(s))) elements.add(el);
        });
        extraSelectors.forEach(sel => document.querySelectorAll(sel).forEach(el => {
          if (el instanceof HTMLElement) elements.add(el);
        }));
        const out = [];
        elements.forEach(el => {
          const cls = (el.className && el.className.toString) ? el.className.toString() : '';
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          out.push({
            tag: el.tagName,
            cls: (cls || el.id || el.tagName).slice(0, 90),
            x: Math.round(r.x), y: Math.round(r.y),
            w: Math.round(r.width), h: Math.round(r.height)
          });
        });
        return out;
      }, explicitSelectors);

      // Build a key map
      const beforeMap = new Map();
      before.forEach(b => beforeMap.set(b.tag + '|' + b.cls, b));
      let changed = 0;
      const regressions = [];
      for (const a of after) {
        const b = beforeMap.get(a.tag + '|' + a.cls);
        if (!b) continue;
        if (b.w !== a.w || b.x !== a.x) {
          changed++;
          // Regression heuristic:
          //   - Element had a small/medium width (<300px) AND became very wide (>500px)
          //   - OR element name contains sidebar/aside/menu/header/logo AND width grew a lot
          const grewHuge = b.w < 300 && a.w > 500;
          const nameMatchesRegressionTag = REGRESSION_TAGS.some(t => a.cls.toLowerCase().includes(t));
          const grewLarge = a.w - b.w > 400;
          if ((grewHuge && grewLarge) || (nameMatchesRegressionTag && grewLarge)) {
            regressions.push({
              cls: a.cls,
              before: { x: b.x, w: b.w },
              after: { x: a.x, w: a.w },
              tag: a.tag,
              reason: grewHuge ? 'small→huge' : 'suspicious-tag-grew'
            });
          }
        }
      }
      verdict.total = before.length;
      verdict.changed = changed;
      if (before.length === 0) {
        regressions.push({ tag: 'PROBE', cls: 'no-elements-found', before: { x: 0, w: 0 }, after: { x: 0, w: 0 }, reason: 'no-elements-found' });
      }
      verdict.regressions = regressions;
      verdict.ok = regressions.length === 0;
    } catch (e) {
      verdict.ok = false;
      verdict.error = String(e.message || e).slice(0, 200);
    }
    results.push(verdict);
  }

  await browser.close();

  console.log('\n=== Layout regression probe ===\n');
  for (const v of results) {
    const mark = v.ok ? 'OK ' : 'BAD';
    console.log(`[${mark}] ${v.label.padEnd(13)} ${v.url}`);
    console.log(`        total elements probed: ${v.total}, changed: ${v.changed}, regressions: ${v.regressions.length}`);
    if (v.error) console.log(`        error: ${v.error}`);
    if (v.regressions.length) {
      v.regressions.slice(0, 5).forEach(r => {
        console.log(`        - ${r.tag}.${r.cls}`);
        console.log(`            ${r.reason}: w ${r.before.w}→${r.after.w}, x ${r.before.x}→${r.after.x}`);
      });
    }
    console.log('');
  }

  fs.writeFileSync(path.join(__dirname, 'probe-results.json'), JSON.stringify(results, null, 2));
})();