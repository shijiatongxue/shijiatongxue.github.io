import { useLanguage } from '../common/i18n';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__meta">
          <span className="footer__copy">© Shi Jia {new Date().getFullYear()}</span>
          <span className="footer__sep" aria-hidden="true">/</span>
          <span className="footer__powered">Powered by Codex</span>
        </div>
        <span className="footer__note">{t('footer.note')}</span>
        <div className="footer__links">
          <a
            className="footer__link"
            href="https://github.com/shijiatongxue"
            target="_blank"
            rel="noreferrer"
          >
            {t('footer.github')} <span aria-hidden="true">↗</span>
          </a>
          <span className="footer__sep" aria-hidden="true">/</span>
          <a
            className="footer__link"
            href="https://beian.miit.gov.cn"
            target="_blank"
            rel="noreferrer"
          >
            京ICP备2026070296号-1
          </a>
        </div>
      </div>
    </footer>
  );
}
