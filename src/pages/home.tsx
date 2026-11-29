import { Link } from 'react-router-dom';

import { useLanguage } from '../common/i18n';
import PROJECTS from '../const/projects';
import Blogs from './blogs';
import useBlogList from './blogs/useBlogList';
import Projects from './projects';

export default function HomePage() {
  const { language, t } = useLanguage();
  const { blogList } = useBlogList();
  const projectCount = String(PROJECTS.length).padStart(2, '0');
  const blogCount = String(blogList.length).padStart(2, '0');

  return (
    <div className={`home-page home-page--${language}`}>
      <section className="hero">
        <span className="grid-cross grid-cross--bl" aria-hidden="true" />
        <span className="grid-cross grid-cross--br" aria-hidden="true" />

        <div className="hero__body">
          <div className="hero__meta-row">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              {t('home.eyebrow')}
            </p>
            <span className="hero__domain">SHIJIA.DEV</span>
          </div>

          <h1 className="hero__title">
            {t('home.title.first')}
            <span>{t('home.title.second')}</span>
          </h1>

          <p className="hero__lede">{t('home.lede')}</p>

          <div className="hero__actions">
            <Link className="btn btn--primary" to="/projects">
              {t('home.projects')}
              <span className="btn__icon" aria-hidden="true">↗</span>
            </Link>
            <Link className="btn btn--secondary" to="/blogs">
              {t('home.blogs')}
              <span className="btn__icon" aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>

        <div className="hero__metrics" aria-label={t('home.eyebrow')}>
          <div className="hero__metric">
            <span>{t('home.stats.projects')}</span>
            <strong>{projectCount}</strong>
          </div>
          <div className="hero__metric">
            <span>{t('home.stats.blogs')}</span>
            <strong>{blogCount}</strong>
          </div>
          <div className="hero__metric">
            <span>{t('home.stats.curiosity')}</span>
            <strong>∞</strong>
          </div>
        </div>
      </section>

      <section className="home-section" id="writing">
        <div className="section-header">
          <span className="grid-cross grid-cross--bl" aria-hidden="true" />
          <span className="grid-cross grid-cross--br" aria-hidden="true" />
          <div>
            <p className="section-kicker">{t('home.writings.kicker')}</p>
            <h2 className="section-header__title">
              {t('home.writings.title.first')} <em>{t('home.writings.title.second')}</em>
            </h2>
          </div>
          <Link className="section-link" to="/blogs">
            {t('home.writings.all')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <Blogs />
      </section>

      <section className="home-section" id="projects">
        <div className="section-header">
          <span className="grid-cross grid-cross--bl" aria-hidden="true" />
          <span className="grid-cross grid-cross--br" aria-hidden="true" />
          <div>
            <p className="section-kicker">{t('home.work.kicker')}</p>
            <h2 className="section-header__title">
              {t('home.work.title.first')} <em>{t('home.work.title.second')}</em>
            </h2>
            <p className="section-header__desc">{t('home.work.description')}</p>
          </div>
          <Link className="section-link" to="/projects">
            {t('home.work.all')} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <Projects />
      </section>
    </div>
  );
}
