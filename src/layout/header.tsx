import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import sjLogoUrl from '../assets/sj-logo.png';
import { useLanguage } from '../common/i18n';
import { useTheme } from '../common/useTheme';
import { MENUS } from '../const/menus';

const GITHUB_URL = 'https://github.com/shijiatongxue';

function getMenuLabel(path: string, t: (key: string) => string) {
  if (path === '/') return t('nav.home');
  if (path === '/blogs') return t('nav.blogs');
  if (path === '/projects') return t('nav.projects');
  return path;
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

interface HeaderProps {
  onOpenCommand: () => void;
}

export default function Header({ onOpenCommand }: HeaderProps) {
  const { language, toggleLanguage, t } = useLanguage();
  const { mode, toggleMode } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="header">
        <div className="header__inner">
          <Link className="brand" title={t('header.home')} to="/">
            <img className="brand__logo" src={sjLogoUrl} alt="" width={28} height={28} />
            <strong className="brand__name">Shi Jia</strong>
          </Link>

          <nav className="nav" aria-label={t('nav.aria')}>
            {MENUS.map((menu) => {
              const label = getMenuLabel(menu.path, t);
              return menu.disabled ? (
                <span key={menu.text} className="nav__disabled">
                  {label}
                </span>
              ) : (
                <NavLink
                  title={label}
                  key={menu.path}
                  to={menu.path}
                  end={menu.path === '/'}
                  className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
                >
                  {label}
                </NavLink>
              );
            })}
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenCommand}
              aria-label={t('command.open')}
            >
              <span className="cmd-trigger__label">{t('command.search')}</span>
              <kbd className="cmd-trigger__kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLanguage}
              aria-label={t('header.language')}
            >
              <span className={language === 'zh' ? 'is-active' : ''}>中</span>
              <span className="lang-toggle__divider" aria-hidden="true">/</span>
              <span className={language === 'en' ? 'is-active' : ''}>EN</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleMode}
              aria-label={mode === 'dark' ? t('header.light') : t('header.dark')}
            >
              {mode === 'dark' ? <MoonIcon /> : <SunIcon />}
            </button>

            <a
              className="icon-btn header__github"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={t('header.github')}
            >
              <GithubIcon />
            </a>

            <button
              type="button"
              className="icon-btn header__mobile-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label={t('header.menu')}
              aria-expanded={drawerOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.navigate')}
        >
          <div className="mobile-drawer__backdrop" onClick={() => setDrawerOpen(false)} />
          <div className="mobile-drawer__panel">
            <div className="mobile-drawer__top">
              <span className="mobile-drawer__heading">{t('nav.navigate')}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label={t('command.close')}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="mobile-drawer__list">
              {MENUS.map((menu, index) => {
                const label = getMenuLabel(menu.path, t);
                const code = String(index + 1).padStart(2, '0');
                return (
                  <div
                    key={menu.text}
                    className="mobile-drawer__item"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {menu.disabled ? (
                      <span>
                        {label}
                        <small className="mobile-drawer__index">{code}</small>
                      </span>
                    ) : (
                      <NavLink
                        to={menu.path}
                        end={menu.path === '/'}
                        className={({ isActive }) => (isActive ? 'is-active' : '')}
                      >
                        {label}
                        <small className="mobile-drawer__index">{code}</small>
                      </NavLink>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
