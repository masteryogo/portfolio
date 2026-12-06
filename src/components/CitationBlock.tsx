import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const CitationBlock: React.FC<{ bibtex: string }> = ({ bibtex }) => {
  const { content } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="citation" className="citation-plate">
      <div className="citation-header">
        <h2 className="citation-heading mono">{content.ui.citeHeading}</h2>
        <button
          type="button"
          onClick={handleCopy}
          className={`citation-copy-btn mono ${copied ? 'is-copied' : ''}`}
        >
          {copied ? content.ui.copiedBibtex : content.ui.copyBibtex}
        </button>
      </div>
      <pre className="citation-pre mono">
        <code>{bibtex}</code>
      </pre>
    </section>
  );
};
