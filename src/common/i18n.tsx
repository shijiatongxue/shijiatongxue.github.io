import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'zh' | 'en';

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  zh: {
    'nav.home': '首页',
    'nav.blogs': '文章',
    'nav.projects': '项目',
    'nav.navigate': '导航',
    'nav.aria': '主导航',
    'header.home': '回到首页',
    'header.dark': '切换到深色模式',
    'header.light': '切换到浅色模式',
    'header.github': '打开 GitHub',
    'header.menu': '打开菜单',
    'header.language': '切换到英文',
    'header.role': '前端 → AI',
    'home.eyebrow': '前端 → AI',
    'home.title.first': '把想法做成',
    'home.title.second': '好用的产品。',
    'home.lede': '从前端开发到 AI 全栈开发，我专注把复杂问题做成清晰、好用的产品。这里记录我的项目、思考和尝试。',
    'home.projects': '看看我的项目',
    'home.blogs': '阅读文章',
    'home.stats.projects': '精选项目',
    'home.stats.blogs': '深度文章',
    'home.stats.curiosity': '持续好奇',
    'home.hero.aria': 'AI 与代码的抽象视觉',
    'home.hero.selected': '精选实践',
    'home.hero.card.title': 'AI',
    'home.hero.card.subtitle': '系统',
    'home.hero.card.note': '让它\n理所当然',
    'home.hero.curiosity': '保持好奇\n持续创造',
    'home.hero.research': '探索',
    'home.hero.interface': '产品',
    'home.hero.shipping': '上线',
    'home.marquee.aria': '关注领域',
    'home.marquee.one': 'AI 产品构建',
    'home.marquee.two': '全栈实践',
    'home.marquee.three': '产品思维',
    'home.marquee.four': '用户体验',
    'home.marquee.five': '真实问题',
    'home.marquee.six': '持续好奇',
    'home.writings.kicker': '02 / 文章',
    'home.writings.title.first': '把过程写下来，',
    'home.writings.title.second': '让经验可以被分享。',
    'home.writings.all': '查看全部文章',
    'home.work.kicker': '01 / 精选项目',
    'home.work.title.first': '一些真正被',
    'home.work.title.second': '做出来的东西。',
    'home.work.description': '从真实问题出发，兼顾产品思维与用户体验。',
    'home.work.all': '浏览全部项目',
    'blogs.kicker': '02 / 文章',
    'blogs.title.first': '写下正在',
    'blogs.title.second': '发生的事。',
    'blogs.description': '关于 AI、前端工程，以及把复杂问题变得简单的一些记录。',
    'blogs.empty': '文章列表为空',
    'blogs.loading': '正在加载文章…',
    'blog.article': '文章',
    'blog.edited': '已编辑',
    'blog.read': '阅读全文',
    'projects.kicker': '01 / 精选项目',
    'projects.title.first': '做一些',
    'projects.title.second': '值得留下的东西。',
    'projects.description': '从前端工具到 AI 实践，持续把想法打磨成可以被使用、被分享的产品。',
    'projects.filter.all': '全部',
    'projects.filter.apple': 'Apple 原生',
    'projects.filter.design': 'UI 与设计系统',
    'projects.filter.tooling': 'Figma 与工具',
    'project.open': '打开',
    'project.github': 'GitHub',
    'project.view': '查看项目',
    'project.erbianji.description': '面向 iOS 17+ 与 Apple Watch 的极简宝宝大小便观察记录工具。支持桌面与锁屏小组件 1 秒盲操、夜间护眼模式、大便参考色卡、一键导出二便小结长图，以及一人买断全家 8 人免费加入的家庭实时同步。',
    'project.erbianji.site': '访问主页',
    'project.lumasync.description': '面向 Apple Silicon (macOS 14+) 的极简多屏亮度同步菜单栏工具。原生 IOAVService 硬件 DDC/CI 调光 + 15% 以下软件 Gamma 极暗接力，支持合盖 F1/F2 快捷键与休眠自动自愈，已通过 Apple 公证。',
    'project.lumasync.site': '访问官网',
    'project.4kbz.description': '面向 macOS 14+ 的原生 4K 动态壁纸客户端与原创壁纸库。仅 3.7 MB，支持系统级 .heic 太阳轨迹自动昼夜切换与无遮挡桌面预览，退出 App 零后台耗电。',
    'project.4kbz.site': '访问官网',
    'project.tripick.description': '面向 iOS 17+，在 iPhone 本地精选旅行照片；你确认后，精选会保存到 Apple Photos。照片分析使用设备上的 Photos 与 Vision 能力。',
    'project.tripick.store': 'App Store',
    'project.tripick.notes': '开发记录',
    'project.semi.description': '字节跳动开源的企业级 React 设计系统与组件库，提供完善的设计令牌、无障碍支持与跨团队主题定制能力。',
    'project.d2c.description': '基于 Semi Design 的 Figma 设计稿转代码工具，自动识别组件、布局与样式变量并生成可维护的 React 代码。',
    'project.font.description': '面向设计师的 Figma 批量字体替换插件，支持快速检索与一键统一复杂文档中的多字体样式。',
    'project.cfa.description': '一键初始化现代 Figma 插件项目的 CLI 脚手架，开箱集成 TypeScript、React 与热重载构建配置。',
    'command.open': '打开命令面板',
    'command.search': '搜索',
    'command.close': '关闭',
    'command.placeholder': '搜索页面、项目、文章或快捷操作…',
    'command.empty': '未找到匹配项',
    'command.group.pages': '页面',
    'command.group.projects': '项目',
    'command.group.blogs': '文章',
    'command.group.actions': '快捷操作',
    'command.hint.navigate': '切换',
    'command.hint.select': '确认',
    'command.hint.close': '关闭',
    'footer.note': '在代码和 AI 之间，保持好奇。',
    'footer.github': 'GitHub',
    'notFound.code': 'ERR 404 / NOT FOUND',
    'notFound.title': '页面未找到',
    'notFound.desc': '你访问的地址不存在或已被移动，可立即返回首页继续浏览。',
    'notFound.back': '返回首页',
    'notFound.redirect': '秒后自动跳转',
  },
  en: {
    'nav.home': 'Home',
    'nav.blogs': 'Blogs',
    'nav.projects': 'Projects',
    'nav.navigate': 'Navigate',
    'nav.aria': 'Main navigation',
    'header.home': 'Go home',
    'header.dark': 'Switch to dark mode',
    'header.light': 'Switch to light mode',
    'header.github': 'Open GitHub',
    'header.menu': 'Open menu',
    'header.language': 'Switch to Chinese',
    'header.role': 'Frontend → AI',
    'home.eyebrow': 'Frontend → AI',
    'home.title.first': 'Turn ideas into',
    'home.title.second': 'useful products.',
    'home.lede': 'From frontend to full-stack AI, I turn complex problems into clear, useful products. Here I share my projects, thoughts, and experiments.',
    'home.projects': 'See my projects',
    'home.blogs': 'Read articles',
    'home.stats.projects': 'Selected projects',
    'home.stats.blogs': 'Deep dives',
    'home.stats.curiosity': 'Stay curious',
    'home.hero.aria': 'An abstract visual of AI and code',
    'home.hero.selected': 'SELECTED PRACTICE',
    'home.hero.card.title': 'AI',
    'home.hero.card.subtitle': 'systems',
    'home.hero.card.note': 'make it feel\ninevitable',
    'home.hero.curiosity': 'curiosity\ndrives craft',
    'home.hero.research': 'RESEARCH',
    'home.hero.interface': 'INTERFACE',
    'home.hero.shipping': 'SHIPPING',
    'home.marquee.aria': 'Areas of focus',
    'home.marquee.one': 'AI PRODUCT BUILDING',
    'home.marquee.two': 'FULL-STACK CRAFT',
    'home.marquee.three': 'PRODUCT THINKING',
    'home.marquee.four': 'USER EXPERIENCE',
    'home.marquee.five': 'REAL PROBLEMS',
    'home.marquee.six': 'STAY CURIOUS',
    'home.writings.kicker': '02 / WRITINGS',
    'home.writings.title.first': 'Write it down,',
    'home.writings.title.second': 'so experience can travel.',
    'home.writings.all': 'View all writing',
    'home.work.kicker': '01 / SELECTED WORK',
    'home.work.title.first': 'A few things I',
    'home.work.title.second': 'actually built.',
    'home.work.description': 'Built from real problems, shaped by product thinking and user experience.',
    'home.work.all': 'Browse all projects',
    'blogs.kicker': '02 / WRITINGS',
    'blogs.title.first': 'Writing down',
    'blogs.title.second': "what's happening.",
    'blogs.description': 'Notes on AI, frontend engineering, and making complex problems feel simple.',
    'blogs.empty': 'No articles yet',
    'blogs.loading': 'Loading articles…',
    'blog.article': 'ARTICLE',
    'blog.edited': 'Edited',
    'blog.read': 'Read article',
    'projects.kicker': '01 / SELECTED WORK',
    'projects.title.first': 'Things worth',
    'projects.title.second': 'keeping around.',
    'projects.description': 'From frontend tools to AI experiments, turning ideas into products people can use and share.',
    'projects.filter.all': 'All',
    'projects.filter.apple': 'Apple Native',
    'projects.filter.design': 'UI & Design Systems',
    'projects.filter.tooling': 'Figma & Tooling',
    'project.open': 'Open',
    'project.github': 'GitHub',
    'project.view': 'View project',
    'project.erbianji.description': 'Minimal iOS 17+ and Apple Watch baby diaper tracker featuring 1-tap Home/Lock Screen widgets, quiet night eye-care mode, stool color reference, shareable summary images, and real-time family sync for up to 8 members.',
    'project.erbianji.site': 'Visit Page',
    'project.lumasync.description': 'Minimal native macOS 14+ menu bar utility for Apple Silicon that syncs MacBook brightness to external monitors over hardware DDC/CI, with smooth sub-15% Gamma dimming, clamshell F1/F2 keys, and wake self-healing. Apple Notarized.',
    'project.lumasync.site': 'Official Site',
    'project.4kbz.description': 'Native macOS 14+ 4K dynamic wallpaper app and curated gallery. Only 3.7 MB, supporting system-level .heic solar daylight shifting and unobstructed desktop preview with zero background drain.',
    'project.4kbz.site': 'Official Site',
    'project.tripick.description': 'For iOS 17+. Curate travel photos on iPhone and save your confirmed picks to Apple Photos. Photo analysis uses on-device Photos and Vision capabilities.',
    'project.tripick.store': 'App Store',
    'project.tripick.notes': 'Development notes',
    'project.semi.description': 'Enterprise React design system and UI component library with comprehensive design tokens, accessibility, and multi-brand theming.',
    'project.d2c.description': 'Design-to-code Figma plugin built around Semi Design, recognizing components, layout structure, and tokens to generate clean React code.',
    'project.font.description': 'A focused Figma plugin for locating and batch-replacing font families across large design files in seconds.',
    'project.cfa.description': 'CLI scaffolding tool to bootstrap modern Figma plugins with TypeScript, React, and fast local builds out of the box.',
    'command.open': 'Open command palette',
    'command.search': 'Search',
    'command.close': 'Close',
    'command.placeholder': 'Search pages, projects, articles, or actions…',
    'command.empty': 'No matching results',
    'command.group.pages': 'Pages',
    'command.group.projects': 'Projects',
    'command.group.blogs': 'Articles',
    'command.group.actions': 'Actions',
    'command.hint.navigate': 'Navigate',
    'command.hint.select': 'Open',
    'command.hint.close': 'Close',
    'footer.note': 'Stay curious between code and AI.',
    'footer.github': 'GitHub',
    'notFound.code': 'ERR 404 / NOT FOUND',
    'notFound.title': 'Page not found',
    'notFound.desc': 'The page you are looking for does not exist or has been moved.',
    'notFound.back': 'Back to home',
    'notFound.redirect': 's until redirect',
  },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'zh';
  }
  return window.localStorage.getItem('language') === 'en' ? 'en' : 'zh';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem('language', nextLanguage);
  };

  const toggleLanguage = () => setLanguage(language === 'zh' ? 'en' : 'zh');

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.title = 'Shi Jia';
  }, [language]);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    toggleLanguage,
    t: (key) => TRANSLATIONS[language][key] || key,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
