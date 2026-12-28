import { useLanguage } from '../../../common/i18n';
import ProjectImage, { ProjectImageProps } from './projectImg';
import ProjectTag from './projectTag';

export type ProjectCategory = 'apple' | 'design' | 'tooling';

export interface ProjectProps {
  name: string;
  category?: ProjectCategory;
  tags: string[];
  displayImageUrl: string;
  displayImageBgColor?: ProjectImageProps['bgColor'] | string;
  relatedUrl?: string;
  appStoreUrl?: string;
  articleUrl?: string;
  githubUrl?: string;
  descriptionKey?: string;
  relatedLabelKey?: string;
  index?: number;
  featured?: boolean;
  invertInDark?: boolean;
}

const PROJECT_NAMES_EN: Record<string, string> = {
  '设计稿转代码': 'Design to Code',
};

export default function Project(props: ProjectProps) {
  const { language, t } = useLanguage();
  const {
    name,
    category,
    tags,
    githubUrl,
    relatedUrl,
    appStoreUrl,
    articleUrl,
    displayImageUrl,
    displayImageBgColor,
    descriptionKey,
    relatedLabelKey,
    index = 1,
    featured = false,
    invertInDark = false,
  } = props;

  const displayName = language === 'en' ? PROJECT_NAMES_EN[name] || name : name;
  const formattedIndex = String(index).padStart(2, '0');
  const projectImage = (
    <ProjectImage
      imageUrl={displayImageUrl}
      bgColor={displayImageBgColor}
      fit={category === 'apple' ? 'contain' : 'cover'}
      className={invertInDark ? 'project-media--invert-dark' : undefined}
    />
  );

  const mediaBlock = relatedUrl ? (
    <a
      className="project-card__media-link"
      href={relatedUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`${t('project.open')} ${displayName}`}
    >
      {projectImage}
    </a>
  ) : (
    <div className="project-card__media-link">{projectImage}</div>
  );

  const topbar = (
    <div className="project-card__topbar">
      <span className="project-card__index">PRJ / {formattedIndex}</span>
      {relatedUrl && (
        <a
          className="project-card__open"
          href={relatedUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t('project.open')} ${displayName}`}
        >
          ↗
        </a>
      )}
    </div>
  );

  const body = (
    <div className="project-card__body">
      <h3 className="project-card__title">{displayName}</h3>
      <div className="project-tags">
        {tags.map((tagName) => (
          <ProjectTag name={tagName} key={tagName} />
        ))}
      </div>
      {descriptionKey && <p className="project-card__desc">{t(descriptionKey)}</p>}
      <div className="project-card__links">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noreferrer">
            {t('project.github')} <span aria-hidden="true">↗</span>
          </a>
        )}
        {appStoreUrl && (
          <a href={appStoreUrl} target="_blank" rel="noreferrer">
            App Store <span aria-hidden="true">↗</span>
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
  );

  if (featured) {
    return (
      <article className="project-card project-card--featured">
        <div className="project-card__media-wrap">{mediaBlock}</div>
        <div className="project-card__content">
          {topbar}
          {body}
        </div>
      </article>
    );
  }

  return (
    <article className="project-card">
      {topbar}
      {mediaBlock}
      {body}
    </article>
  );
}
