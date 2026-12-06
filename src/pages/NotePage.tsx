import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CitationBlock } from '../components/CitationBlock';
import { MathFormula } from '../components/MathFormula';
import { useLanguage } from '../context/LanguageContext';
import '../styles/article.css';

export const NotePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useLanguage();

  const noteEntry = content.writing.find((item) => item.slug === slug && item.fullNote);

  useEffect(() => {
    if (noteEntry) {
      document.title = `${noteEntry.title} — ${content.profile.name}`;
    }
  }, [noteEntry, content.profile.name]);

  if (!noteEntry || !noteEntry.fullNote) {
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
        <Link to="/#writing" className="report-back-link mono">
          {content.ui.backToIndex}
        </Link>
      </div>

      <header className="report-header note-header-narrow">
        <p className="report-meta mono">
          <span>{noteEntry.kind}</span>
          <span className="report-sep" aria-hidden="true">
            /
          </span>
          <span>{noteEntry.year}</span>
          <span className="report-sep" aria-hidden="true">
            /
          </span>
          <span>{noteEntry.fullNote.readingTime}</span>
        </p>

        <h1 className="report-title">{noteEntry.title}</h1>
        <p className="note-context mono">{noteEntry.venueOrContext}</p>

        <div className="note-abstract-plate">
          <p>{noteEntry.fullNote.abstract}</p>
        </div>

        <nav className="note-toc-plate" aria-label={content.ui.tocHeading}>
          <span className="note-toc-title mono">{content.ui.tocHeading}</span>
          <ul className="note-toc-list">
            {noteEntry.fullNote.sections.map((sec, idx) => (
              <li key={sec.heading}>
                <a href={`#note-sec-${idx}`} className="note-toc-link">
                  {sec.heading}
                </a>
              </li>
            ))}
            {noteEntry.bibtex && (
              <li>
                <a href="#citation" className="note-toc-link mono">
                  {content.ui.citeHeading}
                </a>
              </li>
            )}
          </ul>
        </nav>
      </header>

      <div className="note-reading-column">
        {noteEntry.fullNote.sections.map((sec, idx) => (
          <section key={sec.heading} id={`note-sec-${idx}`} className="report-section">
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

        {noteEntry.bibtex && <CitationBlock bibtex={noteEntry.bibtex} />}
      </div>
    </article>
  );
};
