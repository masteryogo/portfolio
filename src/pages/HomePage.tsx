import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import '../styles/home.css';

export const HomePage: React.FC = () => {
  const { content } = useLanguage();
  const [copiedHeroEmail, setCopiedHeroEmail] = useState(false);

  useEffect(() => {
    document.title = `${content.profile.name} — ${content.profile.roleLine}`;
  }, [content.profile.name, content.profile.roleLine]);

  const handleHeroCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopiedHeroEmail(true);
      window.setTimeout(() => setCopiedHeroEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${content.profile.email}`;
    }
  };

  return (
    <div className="home-root site-container">
      {/* Dossier Opening */}
      <section className="home-hero">
        <div className="home-hero-dossier">
          <p className="home-hero-meta mono">
            <span>{content.profile.roleLine}</span>
            <span className="home-meta-sep" aria-hidden="true">
              /
            </span>
            <span>{content.profile.location}</span>
          </p>

          <h1 className="home-hero-headline">{content.profile.heroHeadline}</h1>

          <p className="home-hero-body">{content.profile.heroBody}</p>

          <div className="home-hero-links">
            <Link to={content.profile.cvPath} className="home-action-primary">
              {content.ui.downloadCv}
            </Link>
            <a
              href={content.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="home-action-link"
            >
              GitHub
            </a>
            <a
              href={content.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="home-action-link"
            >
              LinkedIn
            </a>
            <button type="button" onClick={handleHeroCopy} className="home-action-link mono">
              {copiedHeroEmail ? content.ui.copiedEmail : content.ui.copyEmail}
            </button>
          </div>
        </div>
      </section>

      {/* Selected Research & Engineering Case Studies (Tabular Ledger) */}
      <section id="cases" className="home-block">
        <header className="home-block-header">
          <h2 className="home-block-title">{content.ui.caseLedgerHeading}</h2>
          <p className="home-block-sub">{content.ui.caseLedgerSub}</p>
        </header>

        <div className="case-ledger">
          <div className="case-ledger-head" aria-hidden="true">
            <span>{content.ui.colStudy}</span>
            <span>{content.ui.colProtocol}</span>
            <span>{content.ui.colFinding}</span>
          </div>

          {content.cases.map((study) => (
            <article key={study.slug} className="case-ledger-row">
              <div className="case-cell-main">
                <div className="case-access-line mono">
                  <span>{study.accessLabel}</span>
                  <span className="home-meta-sep" aria-hidden="true">
                    /
                  </span>
                  <span>{study.period}</span>
                </div>
                <h3 className="case-row-title">
                  <Link to={`/cases/${study.slug}`} className="case-row-link">
                    {study.title}
                  </Link>
                </h3>
                <p className="case-row-summary">{study.summary}</p>
                <div className="case-row-cta-line">
                  <Link to={`/cases/${study.slug}`} className="case-read-trigger">
                    {content.ui.readReport}
                  </Link>
                </div>
              </div>

              <div className="case-cell-protocol">
                <span className="case-mobile-label">{content.ui.colProtocol}: </span>
                <span className="mono">{study.protocolSummary}</span>
              </div>

              <div className="case-cell-finding">
                <span className="case-mobile-label">{content.ui.colFinding}: </span>
                <span className="case-finding-value mono">{study.headlineMetric}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Publications & Technical Notes */}
      <section id="writing" className="home-block">
        <header className="home-block-header">
          <h2 className="home-block-title">{content.ui.writingHeading}</h2>
          <p className="home-block-sub">{content.ui.writingSub}</p>
        </header>

        <div className="writing-list">
          {content.writing.map((item) => (
            <article key={item.slug} className="writing-row">
              <div className="writing-meta mono">
                <span className="writing-year">{item.year}</span>
                <span className="writing-kind">{item.kind}</span>
              </div>

              <div className="writing-content">
                <h3 className="writing-title">
                  {item.readRoute ? (
                    <Link to={item.readRoute} className="writing-title-link">
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="writing-venue">{item.venueOrContext}</p>
                <p className="writing-summary">{item.summary}</p>

                <div className="writing-links">
                  {item.readRoute && item.fullNote && (
                    <Link to={item.readRoute} className="writing-link-item">
                      {content.ui.readNote} ({item.fullNote.readingTime})
                    </Link>
                  )}
                  {item.links.map((ext) =>
                    ext.external ? (
                      <a
                        key={ext.href}
                        href={ext.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="writing-link-item"
                      >
                        {ext.label}
                      </a>
                    ) : (
                      <Link key={ext.href} to={ext.href} className="writing-link-item">
                        {ext.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Ecosystem Matrix (Zero percentage bars) */}
      <section className="home-block">
        <header className="home-block-header">
          <h2 className="home-block-title">{content.ui.ecosystemHeading}</h2>
          <p className="home-block-sub">{content.ui.ecosystemSub}</p>
        </header>

        <div className="ecosystem-matrix">
          {content.ecosystem.map((group) => (
            <div key={group.domain} className="ecosystem-cell">
              <h3 className="ecosystem-domain">{group.domain}</h3>
              <p className="ecosystem-focus">{group.focus}</p>
              <ul className="ecosystem-tools mono">
                {group.tools.map((tool) => (
                  <li key={tool} className="ecosystem-tool-item">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience, Education & Open-Source Tooling */}
      <section id="background" className="home-block">
        <div className="background-grid">
          <div className="background-primary">
            <h2 className="home-block-title">{content.ui.trajectoryHeading}</h2>

            <div className="timeline-list">
              {content.experience.map((entry) => (
                <article key={`${entry.organization}-${entry.period}`} className="timeline-item">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{entry.role}</h3>
                      <p className="timeline-org">
                        {entry.organization} <span className="timeline-loc">· {entry.location}</span>
                      </p>
                    </div>
                    <span className="timeline-period mono">{entry.period}</span>
                  </div>

                  <p className="timeline-summary">{entry.summary}</p>

                  {entry.highlights && (
                    <ul className="timeline-highlights">
                      {entry.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>

          <aside className="background-secondary">
            <div className="background-side-group">
              <h2 className="home-block-title">{content.ui.educationHeading}</h2>
              {content.education.map((edu) => (
                <div key={edu.organization} className="side-plate">
                  <div className="side-plate-top">
                    <h3 className="side-plate-title">{edu.role}</h3>
                    <span className="mono side-plate-period">{edu.period}</span>
                  </div>
                  <p className="side-plate-org">
                    {edu.organization} · {edu.location}
                  </p>
                  <p className="side-plate-body">{edu.summary}</p>
                </div>
              ))}
            </div>

            <div className="background-side-group">
              <h2 className="home-block-title">{content.ui.openSourceHeading}</h2>
              {content.openSource.map((pkg) => (
                <div key={pkg.name} className="side-plate">
                  <h3 className="side-plate-title mono">{pkg.name}</h3>
                  <p className="side-plate-body">{pkg.summary}</p>
                  <p className="side-plate-stack mono">{pkg.stack}</p>
                  <div className="writing-links">
                    {pkg.links.map((lnk) => (
                      <a
                        key={lnk.href}
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="writing-link-item"
                      >
                        {lnk.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
