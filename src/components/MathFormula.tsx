import React, { useMemo } from 'react';
import katex from 'katex';
import { EquationBlock } from '../data/types';

export const MathFormula: React.FC<{ equation: EquationBlock }> = ({ equation }) => {
  const renderedHtml = useMemo(() => {
    return katex.renderToString(equation.latex, {
      displayMode: true,
      throwOnError: false,
      strict: 'ignore',
    });
  }, [equation.latex]);

  return (
    <div className="equation-plate">
      <div className="equation-label mono">{equation.label}</div>
      <div
        className="equation-math"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
      <p className="equation-note">{equation.explanation}</p>
    </div>
  );
};
