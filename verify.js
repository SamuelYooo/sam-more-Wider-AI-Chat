// verify.js — Verify site-specific CSS actually widens chat panels and keeps
// sidebars/shells intact.
//
// Run with: NODE_PATH=$(npm root -g) node verify.js

const { chromium } = require('playwright');

const TARGETS = [
  {
    label: 'minimax',
    url: 'https://agent.minimaxi.com/',
    css: `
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
      .absolute.inset-y-0.left-0.z-\\[70\\].flex-shrink-0,
      .flex.flex-col.bg-bg_grouped_secondary.overflow-hidden.z-50.relative.select-none {
        max-width: 260px !important;
        width: 260px !important;
        flex-shrink: 0 !important;
      }
    `,
    measurements: [
      // selector, mustBeAtLeast, mustNotExceed (sanity bounds)
      { sel: '.relative.flex.min-h-0.min-w-0.flex-1.flex-col', name: 'main-panel', minWidth: 600 },
      { sel: '.absolute.inset-y-0.left-0.z-\\[70\\].flex-shrink-0', name: 'sidebar', exactWidth: 260 },
      { sel: '.tiptap.ProseMirror.rich-text-editor', name: 'editor', minWidth: 400 }
    ]
  },
  {
    label: 'huggingface',
    url: 'https://huggingface.co/chat/',
    css: `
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
      nav.grid.max-h-dvh.grid-cols-1.grid-rows-\\[auto_1fr_auto\\].overflow-hidden.max-md\\:hidden {
        max-width: 260px !important;
        width: 260px !important;
        flex-shrink: 0 !important;
      }
    `,
    measurements: [
      { sel: '.pointer-events-none.relative.flex.min-h-0.min-w-0.svelte-11kuu6h', name: 'main-panel', minWidth: 600 },
      { sel: 'nav.grid.max-h-dvh', name: 'sidebar', maxWidth: 260 },
      { sel: 'textarea.scrollbar-custom', name: 'textarea', minWidth: 400 }
    ]
  },
  {
    label: 'baidu',
    url: 'https://chat.baidu.com/',
    css: `
      [class*="_chat-container-main-wrapper_"],
      [class*="_new-page_"],
      [class*="_new-home_"] {
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
      }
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
      [class*="_chat-list_"],
      [class*="_message-list_"],
      [class*="_dialog-content_"] {
        max-width: 1000px !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
    `,
    measurements: [
      { sel: '.chat-input-home, [class*="_new-input-wrapper_"]', name: 'input', minWidth: 700, maxWidth: 1000 },
      { sel: '[class*="_chat-aside_"], .chat-aside-container', name: 'sidebar', maxWidth: 260 }
    ]
  },
  {
    label: 'longcat',
    url: 'https://longcat.chat/',
    css: `
      :root { --longcat-dynamic-width: min(calc(100vw - 80px), 1400px) !important; }
      .v-app-container, .app-hide-menus-content, .app-menus-content, .app-page-content { min-width: 0 !important; }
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
    `,
    measurements: [
      { sel: '.v-chat-home .chat-input-container, .page-footer', name: 'composer', minWidth: 900, maxWidth: 1400 },
      { sel: '.v-message-list, .v-agent-message-list, .message-list', name: 'message-list', minWidth: 900, maxWidth: 1400, optional: true },
      { sel: '.slider-menus', name: 'sidebar', maxWidth: 320 }
    ]
  }
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await ctx.newPage();

  for (const t of TARGETS) {
    console.log(`\n=== ${t.label} ===`);
    await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2500);

    // Before
    const before = await page.evaluate((sels) => {
      const out = {};
      for (const m of sels) {
        const el = document.querySelector(m.sel);
        if (el) {
          const r = el.getBoundingClientRect();
          out[m.name] = { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x) };
        } else {
          out[m.name] = null;
        }
      }
      return out;
    }, t.measurements);

    // Inject
    await page.addStyleTag({ content: t.css });

    // After
    const after = await page.evaluate((sels) => {
      const out = {};
      for (const m of sels) {
        const el = document.querySelector(m.sel);
        if (el) {
          const r = el.getBoundingClientRect();
          out[m.name] = { w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x) };
        } else {
          out[m.name] = null;
        }
      }
      return out;
    }, t.measurements);

    for (const m of t.measurements) {
      const b = before[m.name];
      const a = after[m.name];
      const ok = (!a && m.optional) || (a &&
        (m.exactWidth ? a.w === m.exactWidth : true) &&
        (m.minWidth ? a.w >= m.minWidth : true) &&
        (m.maxWidth ? a.w <= m.maxWidth : true));
      const mark = ok ? 'OK ' : 'BAD';
      console.log(`  [${mark}] ${m.name.padEnd(12)} before: ${b ? `${b.w}px @ x=${b.x}` : 'NOT FOUND'}, after: ${a ? `${a.w}px @ x=${a.x}` : 'NOT FOUND'}`);
    }
  }

  await browser.close();
})();