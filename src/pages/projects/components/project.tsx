import type { MouseEvent as ReactMouseEvent } from 'react';

import { useLanguage } from '../../../common/i18n';
import ProjectImage, { ProjectImageProps } from './projectImg';
import ProjectTag from './projectTag';

export interface ProjectProps {
  name: string;
  tags: string[];
  displayImageUrl: string;
  displayImageBgColor?: ProjectImageProps['bgColor'] | string;
  relatedUrl?: string;
  articleUrl?: string;
  githubUrl?: string;
  descriptionKey?: string;
  relatedLabelKey?: string;
}

const PROJECTS_INDEX: Record<string, number> = {
  '4KBZ 壁纸研究所': 1,
  Tripick: 2,
  'Semi Design': 3,
  '设计稿转代码': 4,
  'Quick Replace Font': 5,
  'create-figma-app': 6,
};

const PROJECT_NAMES_EN: Record<string, string> = {
  '4KBZ 壁纸研究所': '4KBZ Wallpaper Studio',
  '设计稿转代码': 'Design to Code',
};

export default function Project(props: ProjectProps) {
  const { language, t } = useLanguage();
  const { name, tags, githubUrl, relatedUrl, articleUrl, displayImageUrl, displayImageBgColor, descriptionKey, relatedLabelKey } = props;
  const displayName = language === 'en' ? PROJECT_NAMES_EN[name] || name : name;

  const handleMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((rect.height / 2 - y) / rect.height) * 7;
    const rotateY = ((x - rect.width / 2) / rect.width) * 7;

    event.currentTarget.style.setProperty('--card-x', `${x}px`);
    event.currentTarget.style.setProperty('--card-y', `${y}px`);
    event.currentTarget.style.setProperty('--card-rotate-x', `${rotateX.toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--card-rotate-y', `${rotateY.toFixed(2)}deg`);
  };

  const handleMouseLeave = (event: ReactMouseEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty('--card-x');
    event.currentTarget.style.removeProperty('--card-y');
    event.currentTarget.style.removeProperty('--card-rotate-x');
    event.currentTarget.style.removeProperty('--card-rotate-y');
  };

  const projectImage = <ProjectImage imageUrl={displayImageUrl} bgColor={displayImageBgColor} />;

  return (
    <article className="project-card" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {relatedUrl ? (
        <a className="project-media-link" href={relatedUrl} target="_blank" rel="noreferrer" aria-label={`${t('project.open')} ${displayName}`}>
          {projectImage}
        </a>
      ) : (
        <div className="project-media-link">{projectImage}</div>
      )}
      <div className="project-card-body">
        <div className="project-card-heading">
          <div>
            <p className="project-index">PROJECT / 0{PROJECTS_INDEX[name] ?? 1}</p>
            <h3>{displayName}</h3>
          </div>
          {relatedUrl && (
            <a className="project-open" href={relatedUrl} target="_blank" rel="noreferrer" aria-label={`${t('project.open')} ${displayName}`}>
              ↗
            </a>
          )}
        </div>
        <div className="project-tags">
          {tags.map((tagName) => (
            <ProjectTag name={tagName} key={tagName} />
          ))}
        </div>
        {descriptionKey && <p className="project-description">{t(descriptionKey)}</p>}
        <div className="project-card-links">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer">
              {t('project.github')} <span aria-hidden="true">↗</span>
            </a>
          )}
          {relatedUrl && (
            <a href={relatedUrl} target="_blank" rel="noreferrer">
              {t(relatedLabelKey || 'project.view')} <span aria-hidden="true">↗</span>
            </a>
          )}
          {articleUrl && (
            <a href={articleUrl} target="_blank" rel="noreferrer">
              {t('project.tripick.notes')} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
