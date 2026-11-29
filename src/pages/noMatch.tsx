import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useLanguage } from '../common/i18n';

export default function NoMatch() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (secondsLeft <= 0) {
      navigate('/');
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [navigate, secondsLeft]);

  return (
    <section className="not-found">
      <div className="not-found__panel">
        <span className="not-found__code">{t('notFound.code')}</span>
        <h1 className="not-found__title">{t('notFound.title')}</h1>
        <p className="not-found__desc">{t('notFound.desc')}</p>
        <div className="not-found__actions">
          <Link className="btn btn--primary" to="/">
            {t('notFound.back')}
            <span className="btn__icon" aria-hidden="true">↗</span>
          </Link>
          <span className="not-found__timer">
            {secondsLeft} {t('notFound.redirect')}
          </span>
        </div>
      </div>
    </section>
  );
}
