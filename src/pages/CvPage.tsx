import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import '../styles/article.css';

export const CvPage: React.FC = () => {
  const { locale, content } = useLanguage();
  const isPt = locale === 'pt';

  useEffect(() => {
    document.title = `CV — ${content.profile.name}`;
  }, [content.profile.name]);

  return (
    <div className="site-container report-root cv-root">
      <div className="cv-toolbar no-print">
        <Link to="/" className="report-back-link mono">
          {content.ui.backToIndex}
        </Link>
        <button type="button" onClick={() => window.print()} className="cv-print-btn">
          {isPt ? 'Imprimir / Salvar em PDF' : 'Print / Save as PDF'}
        </button>
      </div>

      <div className="cv-sheet">
        <header className="cv-header">
          <div>
            <h1 className="cv-name">{content.profile.fullName}</h1>
            <p className="cv-role">{content.profile.roleLine}</p>
          </div>
          <div className="cv-contact mono">
            <div>{content.profile.location}</div>
            <div>
              <a href={`mailto:${content.profile.email}`}>{content.profile.email}</a>
            </div>
            <div>
              <a href={content.profile.githubUrl} target="_blank" rel="noopener noreferrer">
                github.com/masteryogo
              </a>
              {' · '}
              <a href={content.profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/joao-pydro-matos
              </a>
            </div>
            {(content.profile.scholarUrl ||
              content.profile.orcidUrl ||
              content.profile.lattesUrl) && (
              <div>
                {[
                  content.profile.scholarUrl && {
                    label: 'Google Scholar',
                    href: content.profile.scholarUrl,
                  },
                  content.profile.orcidUrl && { label: 'ORCID', href: content.profile.orcidUrl },
                  content.profile.lattesUrl && { label: 'Lattes', href: content.profile.lattesUrl },
                ]
                  .filter(Boolean)
                  .map((item, i) => (
                    <React.Fragment key={(item as { label: string; href: string }).href}>
                      {i > 0 && ' · '}
                      <a
                        href={(item as { label: string; href: string }).href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {(item as { label: string; href: string }).label}
                      </a>
                    </React.Fragment>
                  ))}
              </div>
            )}
          </div>
        </header>

        <section className="cv-section">
          <h2 className="cv-section-title mono">{isPt ? 'Resumo Técnico' : 'Technical Summary'}</h2>
          <p className="cv-summary">{content.profile.heroBody}</p>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title mono">{content.ui.trajectoryHeading}</h2>
          <div className="cv-entries">
            {content.experience.map((exp) => (
              <div key={`${exp.organization}-${exp.period}`} className="cv-entry">
                <div className="cv-entry-head">
                  <strong>
                    {exp.role} — {exp.organization}
                  </strong>
                  <span className="mono cv-entry-date">{exp.period}</span>
                </div>
                <p className="cv-entry-sub">{exp.summary}</p>
                {exp.highlights && (
                  <ul className="cv-bullets">
                    {exp.highlights.map((h) => (
                      <li key={h.slice(0, 32)}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title mono">
            {isPt ? 'Pesquisa & Projetos Selecionados' : 'Selected Research & Engineering Projects'}
          </h2>
          <div className="cv-entries">
            {content.cases.slice(1).map((cs) => (
              <div key={cs.slug} className="cv-entry">
                <div className="cv-entry-head">
                  <strong>{cs.title}</strong>
                  <span className="mono cv-entry-date">{cs.headlineMetric}</span>
                </div>
                <p className="cv-entry-sub">{cs.summary}</p>
              </div>
            ))}
            {content.openSource.map((os) => (
              <div key={os.name} className="cv-entry">
                <div className="cv-entry-head">
                  <strong>{os.name}</strong>
                  <span className="mono cv-entry-date">{os.stack}</span>
                </div>
                <p className="cv-entry-sub">{os.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title mono">{content.ui.ecosystemHeading}</h2>
          <div className="cv-skills-grid">
            {content.ecosystem.map((grp) => (
              <div key={grp.domain} className="cv-skill-line">
                <strong>{grp.domain}:</strong> <span>{grp.tools.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <h2 className="cv-section-title mono">{content.ui.educationHeading}</h2>
          {content.education.map((edu) => (
            <div key={edu.organization} className="cv-entry">
              <div className="cv-entry-head">
                <strong>
                  {edu.role} — {edu.organization}
                </strong>
                <span className="mono cv-entry-date">{edu.period}</span>
              </div>
              <p className="cv-entry-sub">{edu.summary}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
