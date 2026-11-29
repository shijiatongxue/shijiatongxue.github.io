import { useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';

import { useLanguage } from '../../common/i18n';
import PROJECTS from '../../const/projects';
import Project, { type ProjectCategory } from './components/project';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: Array<{ value: FilterValue; labelKey: string }> = [
  { value: 'all', labelKey: 'projects.filter.all' },
  { value: 'apple', labelKey: 'projects.filter.apple' },
  { value: 'design', labelKey: 'projects.filter.design' },
  { value: 'tooling', labelKey: 'projects.filter.tooling' },
];

export default function Projects(props: { style?: CSSProperties; className?: string }) {
  const { language, t } = useLanguage();
  const { pathname } = useLocation();
  const [filter, setFilter] = useState<FilterValue>('all');

  const isStandalone = pathname === '/projects';
  const visibleProjects =
    isStandalone && filter !== 'all'
      ? PROJECTS.filter((item) => item.category === filter)
      : PROJECTS;
  const hasFeaturedFirst = visibleProjects.length > 1 && visibleProjects.length % 2 === 1;

  const projectGrid = (
    <div
      style={props.style}
      className={`project-grid${props.className ? ` ${props.className}` : ''}`}
    >
      {visibleProjects.map((item, index) => (
        <Project
          {...item}
          index={index + 1}
          featured={hasFeaturedFirst && index === 0}
          key={item.name}
        />
      ))}
    </div>
  );

  if (isStandalone) {
    return (
      <div className={`page-shell page-shell--${language}`}>
        <div className="page-intro">
          <span className="grid-cross grid-cross--bl" aria-hidden="true" />
          <span className="grid-cross grid-cross--br" aria-hidden="true" />
          <p className="section-kicker">{t('projects.kicker')}</p>
          <h1 className="page-intro__title">
            {t('projects.title.first')}
            <br />
            <em>{t('projects.title.second')}</em>
          </h1>
          <p className="page-intro__desc">{t('projects.description')}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label={t('projects.kicker')}>
          {FILTERS.map((item) => {
            const count =
              item.value === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((project) => project.category === item.value).length;
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-bar__tab${active ? ' is-active' : ''}`}
                onClick={() => setFilter(item.value)}
              >
                <span>{t(item.labelKey)}</span>
                <small>{String(count).padStart(2, '0')}</small>
              </button>
            );
          })}
        </div>

        {projectGrid}
      </div>
    );
  }

  return projectGrid;
}
