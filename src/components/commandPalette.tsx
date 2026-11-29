import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useLanguage } from '../common/i18n';
import { useTheme } from '../common/useTheme';
import PROJECTS from '../const/projects';
import useBlogList from '../pages/blogs/useBlogList';

interface CommandItem {
  id: string;
  group: 'pages' | 'projects' | 'blogs' | 'actions';
  title: string;
  subtitle?: string;
  keywords: string;
  external?: boolean;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PROJECT_NAMES_EN: Record<string, string> = {
  '4KBZ 壁纸研究所': '4KBZ Wallpaper Studio',
  '设计稿转代码': 'Design to Code',
};

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();
  const { mode, toggleMode } = useTheme();
  const { blogList } = useBlogList();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = [
      {
        id: 'page-home',
        group: 'pages',
        title: t('nav.home'),
        subtitle: '/',
        keywords: 'home 首页 index start',
        onSelect: () => navigate('/'),
      },
      {
        id: 'page-blogs',
        group: 'pages',
        title: t('nav.blogs'),
        subtitle: '/blogs',
        keywords: 'blogs articles writings 文章 博客',
        onSelect: () => navigate('/blogs'),
      },
      {
        id: 'page-projects',
        group: 'pages',
        title: t('nav.projects'),
        subtitle: '/projects',
        keywords: 'projects work portfolio 项目 作品',
        onSelect: () => navigate('/projects'),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((project) => {
      const displayName = language === 'en' ? PROJECT_NAMES_EN[project.name] || project.name : project.name;
      const targetUrl = project.relatedUrl || project.githubUrl || project.articleUrl;
      return {
        id: `project-${project.name}`,
        group: 'projects',
        title: displayName,
        subtitle: project.tags.join(' · '),
        keywords: `${project.name} ${displayName} ${project.tags.join(' ')}`,
        external: true,
        onSelect: () => {
          if (targetUrl) {
            window.open(targetUrl, '_blank', 'noopener,noreferrer');
          }
        },
      };
    });

    const blogItems: CommandItem[] = blogList.map((blog) => {
      const displayTitle = language === 'en' ? blog.titleEn || blog.title : blog.title;
      return {
        id: `blog-${blog.title}`,
        group: 'blogs',
        title: displayTitle,
        subtitle: `${blog.createTime.getFullYear()}-${String(blog.createTime.getMonth() + 1).padStart(2, '0')}`,
        keywords: `${blog.title} ${blog.titleEn || ''} ${blog.description} ${blog.descriptionEn || ''}`,
        external: true,
        onSelect: () => window.open(blog.url, '_blank', 'noopener,noreferrer'),
      };
    });

    const actions: CommandItem[] = [
      {
        id: 'action-theme',
        group: 'actions',
        title: mode === 'dark' ? t('header.light') : t('header.dark'),
        subtitle: mode === 'dark' ? 'Light' : 'Dark',
        keywords: 'theme mode dark light 主题 深色 浅色',
        onSelect: toggleMode,
      },
      {
        id: 'action-language',
        group: 'actions',
        title: t('header.language'),
        subtitle: language === 'zh' ? 'EN' : '中文',
        keywords: 'language lang zh en 中英文 语言 切换',
        onSelect: toggleLanguage,
      },
      {
        id: 'action-github',
        group: 'actions',
        title: t('header.github'),
        subtitle: 'github.com/shijiatongxue',
        keywords: 'github code profile source',
        external: true,
        onSelect: () => window.open('https://github.com/shijiatongxue', '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...pages, ...projectItems, ...blogItems, ...actions];
  }, [blogList, language, mode, navigate, t, toggleLanguage, toggleMode]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.keywords.toLowerCase().includes(trimmed) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(trimmed))
    );
  }, [items, query]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [onOpenChange, open]);

  // Reset & focus when opened
  useEffect(() => {
    if (!open) return;

    setQuery('');
    setActiveIndex(0);
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const runItem = (item: CommandItem) => {
    onOpenChange(false);
    item.onSelect();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onOpenChange(false);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (filteredItems.length ? (prev + 1) % filteredItems.length : 0));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filteredItems.length ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
      );
      return;
    }

    if (event.key === 'Enter' && filteredItems[activeIndex]) {
      event.preventDefault();
      runItem(filteredItems[activeIndex]);
    }
  };

  const groups: Array<CommandItem['group']> = ['pages', 'projects', 'blogs', 'actions'];

  return (
    <div
      className="cmd-palette"
      role="dialog"
      aria-modal="true"
      aria-label={t('command.open')}
      onKeyDown={handleKeyDown}
    >
      <div className="cmd-palette__backdrop" onClick={() => onOpenChange(false)} />
      <div className="cmd-palette__dialog">
        <div className="cmd-palette__header">
          <svg
            className="cmd-palette__search-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-palette__input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('command.placeholder')}
            aria-label={t('command.placeholder')}
          />
          <button
            type="button"
            className="cmd-palette__esc"
            onClick={() => onOpenChange(false)}
          >
            ESC
          </button>
        </div>

        <div className="cmd-palette__body">
          {filteredItems.length === 0 ? (
            <div className="cmd-palette__empty">{t('command.empty')}</div>
          ) : (
            groups.map((groupKey) => {
              const groupItems = filteredItems.filter((item) => item.group === groupKey);
              if (groupItems.length === 0) return null;

              return (
                <div className="cmd-palette__group" key={groupKey}>
                  <div className="cmd-palette__group-title">{t(`command.group.${groupKey}`)}</div>
                  {groupItems.map((item) => {
                    const globalIndex = filteredItems.indexOf(item);
                    const isActive = globalIndex === activeIndex;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`cmd-palette__item${isActive ? ' is-active' : ''}`}
                        onMouseEnter={() => setActiveIndex(globalIndex)}
                        onClick={() => runItem(item)}
                      >
                        <span className="cmd-palette__item-title">{item.title}</span>
                        <span className="cmd-palette__item-meta">
                          {item.subtitle && <span>{item.subtitle}</span>}
                          <span className="cmd-palette__item-arrow" aria-hidden="true">
                            {item.external ? '↗' : '↵'}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="cmd-palette__footer">
          <span>↑↓ {t('command.hint.navigate')}</span>
          <span>↵ {t('command.hint.select')}</span>
          <span>ESC {t('command.hint.close')}</span>
        </div>
      </div>
    </div>
  );
}
