import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import '../styles/layout.css';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { locale, setLocale, content } = useLanguage();
  const { pathname, hash } = useLocation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${content.profile.email}`;
    }
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-container site-header-inner">
          <div className="site-brand-group">
            <Link to="/" className="site-brand-name">
              {content.profile.name}
            </Link>
            <span className="site-brand-divider" aria-hidden="true">
              /
            </span>
            <span className="site-brand-role">{content.profile.roleLine}</span>
          </div>

          <div className="site-nav-cluster">
            <nav className="site-nav" aria-label="Primary">
              <Link to="/#cases" className="site-nav-link">
                {content.ui.navCases}
              </Link>
              <Link to="/#writing" className="site-nav-link">
                {content.ui.navWriting}
              </Link>
              <Link to="/#background" className="site-nav-link">
                {content.ui.navTrajectory}
              </Link>
              <Link to="/cv" className="site-nav-link site-nav-cv">
                CV
              </Link>
            </nav>

            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={`lang-switch-btn ${locale === 'en' ? 'is-active' : ''}`}
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-switch-btn ${locale === 'pt' ? 'is-active' : ''}`}
                onClick={() => setLocale('pt')}
                aria-pressed={locale === 'pt'}
              >
                PT
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer id="contact" className="site-footer">
        <div className="site-container site-footer-inner">
          <div className="site-footer-lead">
            <h2 className="site-footer-heading">{content.ui.contactHeading}</h2>
            <p className="site-footer-body">{content.ui.contactBody}</p>
          </div>

          <div className="site-footer-actions">
            <div className="contact-email-plate">
              <a href={`mailto:${content.profile.email}`} className="contact-email-address mono">
                {content.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`contact-copy-btn ${copied ? 'is-copied' : ''}`}
              >
                {copied ? content.ui.copiedEmail : content.ui.copyEmail}
              </button>
            </div>

            <div className="contact-links-row">
              <a
                href={content.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-ext-link"
              >
                GitHub (masteryogo)
              </a>
              <a
                href={content.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-ext-link"
              >
                LinkedIn
              </a>
              {content.profile.scholarUrl && (
                <a
                  href={content.profile.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-ext-link"
                >
                  Google Scholar
                </a>
              )}
              {content.profile.orcidUrl && (
                <a
                  href={content.profile.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-ext-link"
                >
                  ORCID
                </a>
              )}
              {content.profile.lattesUrl && (
                <a
                  href={content.profile.lattesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-ext-link"
                >
                  Lattes
                </a>
              )}
              <Link to={content.profile.cvPath} className="contact-ext-link">
                {content.ui.downloadCv}
              </Link>
              <a href={`${import.meta.env.BASE_URL}llms.txt`} className="contact-ext-link mono">
                llms.txt
              </a>
              <span className="contact-location mono">{content.profile.location}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
