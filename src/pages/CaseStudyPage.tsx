import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CitationBlock } from '../components/CitationBlock';
import { CaseDiagram } from '../components/diagrams/CaseDiagrams';
import { MathFormula } from '../components/MathFormula';
import { useLanguage } from '../context/LanguageContext';
import '../styles/article.css';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { locale, content } = useLanguage();

  const study = content.cases.find((item) => item.slug === slug);
  const otherCases = content.cases.filter((item) => item.slug !== slug);

  useEffect(() => {
    if (study) {
      document.title = `${study.shortTitle} — ${content.profile.name}`;
    }
  }, [study, content.profile.name]);

  if (!study) {
    return (
      <div className="site-container report-not-found">
        <h1 className="report-title">{content.ui.notFoundTitle}</h1>
        <p className="report-lead">{content.ui.notFoundBody}</p>
        <Link to="/" className="report-back-link mono">
          {content.ui.backToIndex}
        </Link>
      </div>
    );
  }

  return (
    <article className="site-container report-root">
      <div className="report-top-nav">
        <Link to="/#cases" className="report-back-link mono">
          {content.ui.backToIndex}
        </Link>
      </div>

      <header className="report-header">
        <p className="report-meta mono">
          <span>{study.domain}</span>
          <span className="report-sep" aria-hidden="true">
            /
          </span>
          <span>{study.accessLabel}</span>
          <span className="report-sep" aria-hidden="true">
            /
          </span>
          <span>{study.period}</span>
        </p>

        <h1 className="report-title">{study.title}</h1>
        <p className="report-lead">{study.summary}</p>
      </header>

      <div className="report-grid">
        <div className="report-body">
          <CaseDiagram diagramId={study.diagramId} locale={locale} />

          {study.ablationTable && (
            <figure className="ablation-figure">
              <div className="ablation-scroll">
                <table className="ablation-table">
                  <thead>
                    <tr>
                      {study.ablationTable.headers.map((head, colIdx) => {
                        const isNum = study.ablationTable?.numericColumns?.includes(colIdx);
                        return (
                          <th key={head} className={isNum ? 'is-num' : ''}>
                            {head}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {study.ablationTable.rows.map((row, rowIdx) => {
                      const isHighlight = study.ablationTable?.highlightRowIndex === rowIdx;
                      return (
                        <tr key={row[0]} className={isHighlight ? 'is-highlight' : ''}>
                          {row.map((cell, colIdx) => {
                            const isNum = study.ablationTable?.numericColumns?.includes(colIdx);
                            return (
                              <td
                                key={`${rowIdx}-${colIdx}`}
                                className={`${isNum ? 'is-num mono' : ''} ${colIdx === 0 ? 'mono' : ''}`}
                              >
                                {cell}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <figcaption className="ablation-caption">
                <span>{study.ablationTable.caption}</span>
                {study.ablationTable.footnote && (
                  <span className="ablation-footnote">{study.ablationTable.footnote}</span>
                )}
              </figcaption>
            </figure>
          )}

          {study.sections.map((sec, idx) => (
            <section key={sec.heading} id={`sec-${idx}`} className="report-section">
              <h2 className="report-section-heading">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="report-paragraph">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="report-bullets">
                  {sec.bullets.map((b) => (
                    <li key={b.slice(0, 32)}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.equation && <MathFormula equation={sec.equation} />}
            </section>
          ))}

          {study.figures && study.figures.length > 0 && (
            <section id="figures" className="report-section research-figures-block">
              <h2 className="report-section-heading">{content.ui.figuresHeading}</h2>
              <div className="research-figures-stack">
                {study.figures.map((fig) => {
                  const figUrl = fig.src.startsWith('/')
                    ? `${import.meta.env.BASE_URL}${fig.src.slice(1)}`
                    : fig.src;
                  return (
                    <figure key={fig.src} className="research-figure-plate">
                      <div className="research-figure-header">
                        <span className="research-figure-title">{fig.title}</span>
                        <a
                          href={figUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="research-figure-zoom mono"
                        >
                          {content.ui.openFullRes}
                        </a>
                      </div>
                      <div className="research-figure-img-wrap">
                        <img
                          src={figUrl}
                          alt={fig.alt}
                          loading="lazy"
                          className="research-figure-img"
                        />
                      </div>
                      <figcaption className="research-figure-caption">{fig.caption}</figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {study.bibtex && <CitationBlock bibtex={study.bibtex} />}
        </div>

        <aside className="report-rail">
          <div className="spec-plate">
            <h2 className="spec-plate-heading mono">{content.ui.specRailHeading}</h2>
            <dl className="spec-list">
              {study.specs.map((spec) => (
                <div key={spec.label} className="spec-row">
                  <dt className="spec-term">{spec.label}</dt>
                  <dd className={`spec-val ${spec.mono ? 'mono' : ''}`}>{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="spec-toc">
              <h3 className="spec-toc-heading mono">{content.ui.tocHeading}</h3>
              <ul className="spec-toc-list">
                {study.sections.map((sec, idx) => (
                  <li key={sec.heading}>
                    <a href={`#sec-${idx}`} className="spec-toc-link">
                      {sec.heading}
                    </a>
                  </li>
                ))}
                {study.figures && study.figures.length > 0 && (
                  <li>
                    <a href="#figures" className="spec-toc-link">
                      {content.ui.figuresHeading}
                    </a>
                  </li>
                )}
                {study.bibtex && (
                  <li>
                    <a href="#citation" className="spec-toc-link mono">
                      BibTeX
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {study.links.length > 0 && (
              <div className="spec-links">
                {study.links.map((lnk) =>
                  lnk.external ? (
                    <a
                      key={lnk.href}
                      href={lnk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="spec-link-item mono"
                    >
                      {lnk.label}
                    </a>
                  ) : (
                    <Link key={lnk.href} to={lnk.href} className="spec-link-item mono">
                      {lnk.label}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Other Case Studies Navigation */}
      <nav className="report-more" aria-label={content.ui.caseLedgerHeading}>
        <h2 className="report-more-heading mono">{content.ui.caseLedgerHeading}</h2>
        <div className="report-more-grid">
          {otherCases.map((other) => (
            <Link key={other.slug} to={`/cases/${other.slug}`} className="report-more-item">
              <span className="report-more-domain mono">{other.accessLabel}</span>
              <span className="report-more-title">{other.shortTitle}</span>
              <span className="report-more-metric mono">{other.headlineMetric}</span>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
};
