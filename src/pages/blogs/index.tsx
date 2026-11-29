import { useLocation } from 'react-router-dom';

import { useLanguage } from '../../common/i18n';
import BlogCard from './blogCard';
import useBlogList from './useBlogList';

export default function Blogs() {
  const { language, t } = useLanguage();
  const { loading, blogList } = useBlogList();
  const { pathname } = useLocation();

  const blogListContent = (
    <div className="blog-list">
      {loading && <div className="content-loading">{t('blogs.loading')}</div>}
      {blogList.map((item, index) => (
        <BlogCard {...item} index={index + 1} key={item.id || item.title} />
      ))}
      {loading === false && blogList.length === 0 && (
        <div className="content-empty">{t('blogs.empty')}</div>
      )}
    </div>
  );

  if (pathname === '/blogs') {
    return (
      <div className={`page-shell page-shell--${language}`}>
        <div className="page-intro">
          <span className="grid-cross grid-cross--bl" aria-hidden="true" />
          <span className="grid-cross grid-cross--br" aria-hidden="true" />
          <p className="section-kicker">{t('blogs.kicker')}</p>
          <h1 className="page-intro__title">
            {t('blogs.title.first')}
            <br />
            <em>{t('blogs.title.second')}</em>
          </h1>
          <p className="page-intro__desc">{t('blogs.description')}</p>
        </div>
        {blogListContent}
      </div>
    );
  }

  return blogListContent;
}
