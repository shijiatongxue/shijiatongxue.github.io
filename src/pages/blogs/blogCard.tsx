import { useLanguage } from '../../common/i18n';
import { Blog } from './useBlogList';

interface BlogCardProps extends Blog {
  index?: number;
}

function formatIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const BlogCard = (props: BlogCardProps) => {
  const { language, t } = useLanguage();
  const {
    index = 1,
    createTime,
    coverUrl,
    title,
    titleEn,
    url,
    description,
    descriptionEn,
    updateTime,
    invertInDark = false,
  } = props;

  const displayTitle = language === 'en' ? titleEn || title : title;
  const displayDescription = language === 'en' ? descriptionEn || description : description;
  const formattedIndex = String(index).padStart(2, '0');

  return (
    <article className="blog-card">
      <a className="blog-card__link" href={url} target="_blank" rel="noreferrer">
        <div className="blog-card__aside">
          <span className="blog-card__index">{formattedIndex}</span>
          <time className="blog-card__date" dateTime={createTime.toISOString()}>
            {formatIsoDate(createTime)}
          </time>
          {updateTime && updateTime.getTime() !== createTime.getTime() && (
            <span className="blog-card__date" title={`${t('blog.edited')} ${formatIsoDate(updateTime)}`}>
              {t('blog.edited')}
            </span>
          )}
        </div>

        <div className="blog-card__copy">
          <h3 className="blog-card__title">{displayTitle}</h3>
          <p className="blog-card__desc">{displayDescription}</p>
          <span className="blog-card__read">
            {t('blog.read')} <span aria-hidden="true">↗</span>
          </span>
        </div>

        {coverUrl && (
          <div className={`blog-card__cover${invertInDark ? ' blog-card__cover--invert-dark' : ''}`}>
            <img src={coverUrl} alt="" loading="lazy" />
          </div>
        )}
      </a>
    </article>
  );
};

export default BlogCard;
