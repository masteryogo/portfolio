import React from 'react';
import { DiagramId, Locale } from '../../data/types';
import '../../styles/diagrams.css';

interface CaseDiagramProps {
  diagramId: DiagramId;
  locale: Locale;
}

export const CaseDiagram: React.FC<CaseDiagramProps> = ({ diagramId, locale }) => {
  const isPt = locale === 'pt';

  if (diagramId === 'rppg') {
    const caption = isPt
      ? 'Figura — Efeito da auditoria de timestamps de referência e FPS fracionário (35,138 fps) sobre o erro absoluto médio (MAE) e concordância clínica em ±3 bpm no UBFC-rPPG, antes de qualquer mudança de arquitetura.'
      : 'Figure — Impact of reference timestamp resampling and fractional container frame rate (35.138 fps) on mean absolute error (MAE) and ±3 bpm agreement on UBFC-rPPG, prior to any model weight changes.';

    const strip = isPt
      ? '11/42 sujeitos tinham subamostragem silenciosa no oxímetro · LOSO estresse (56 suj.): DeepPhys Δ = +0,8 bpm vs. clássico'
      : '11/42 subjects had silent oximeter timestamp gaps · Stress LOSO (56 subj.): DeepPhys Δ = +0.8 bpm vs. classical';

    return (
      <figure className="case-figure">
        <div className="case-figure-canvas">
          <svg viewBox="0 0 680 142" className="case-figure-svg" role="img" aria-label={caption}>
            <text x="12" y="24" fill="#141C24" fontSize="13" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">
              {isPt
                ? 'UBFC-rPPG (n = 42 sujeitos): impacto isolado da higiene temporal'
                : 'UBFC-rPPG (n = 42 subjects): isolated impact of clock hygiene'}
            </text>

            {/* Row 1: Unaudited clock */}
            <text x="12" y="66" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'Relógio bruto (35 fps)' : 'Raw clock (35 fps int)'}
            </text>
            <rect x="196" y="50" width="290" height="22" rx="2" fill="#E2E8F0" />
            <rect x="196" y="50" width="218" height="22" rx="2" fill="#94A3B8" />
            <text x="498" y="66" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '3,76 bpm · 63% ≤ 3 bpm' : '3.76 bpm · 63% ≤ 3 bpm'}
            </text>

            {/* Row 2: Audited PTS + Resampled GT */}
            <text x="12" y="112" fill="#141C24" fontSize="12" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'PTS exato (35,138 fps)' : 'Exact PTS (35.138 fps)'}
            </text>
            <rect x="196" y="96" width="290" height="22" rx="2" fill="#E2E8F0" />
            <rect x="196" y="96" width="102" height="22" rx="2" fill="#0F766E" />
            <text x="498" y="112" fill="#0F766E" fontSize="12" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '1,77 bpm · 88% ≤ 3 bpm' : '1.77 bpm · 88% ≤ 3 bpm'}
            </text>
          </svg>
        </div>
        <div className="case-figure-strip">{strip}</div>
        <figcaption className="case-figure-caption">{caption}</figcaption>
      </figure>
    );
  }

  if (diagramId === 'dermamnist') {
    const caption = isPt
      ? 'Figura — Comparação entre acurácia global enganosa e sensibilidade clínica a melanoma no conjunto de teste congelado (n = 2.005). A ResNet18_Weighted_Aug reduz falsos negativos mel → nv de 105 para 13 (−87,6%).'
      : 'Figure — Contrast between headline overall accuracy and clinical melanoma recall on the frozen test split (n = 2,005). ResNet18_Weighted_Aug cuts critical mel → nv false negatives from 105 to 13 (−87.6%).';

    const strip = isPt
      ? 'Balanced Acc IC 95%: Classic 0,516 [0,477; 0,552] · Std 0,593 [0,547; 0,636] · Weighted 0,685 [0,644; 0,727]'
      : 'Balanced Acc 95% CI: Classic 0.516 [0.477, 0.552] · Std 0.593 [0.547, 0.636] · Weighted 0.685 [0.644, 0.727]';

    return (
      <figure className="case-figure">
        <div className="case-figure-canvas">
          <svg viewBox="0 0 680 190" className="case-figure-svg" role="img" aria-label={caption}>
            <text x="12" y="22" fill="#141C24" fontSize="13" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">
              {isPt
                ? 'DermaMNIST (n = 2.005): Accuracy vs. Recall de Melanoma'
                : 'DermaMNIST (n = 2,005): Overall Accuracy vs. Melanoma Recall'}
            </text>

            {/* Legend */}
            <rect x="434" y="11" width="10" height="10" fill="#94A3B8" />
            <text x="450" y="20" fill="#526277" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              Accuracy
            </text>
            <rect x="530" y="11" width="10" height="10" fill="#0F766E" />
            <text x="546" y="20" fill="#0F766E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              Mel. Recall
            </text>

            {/* Model 1: Classic LGBM */}
            <text x="12" y="66" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              Classic_LGBM_Balanced
            </text>
            <rect x="210" y="50" width="259" height="11" fill="#94A3B8" />
            <text x="476" y="60" fill="#526277" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '76,2%' : '76.2%'}
            </text>
            <rect x="210" y="64" width="189" height="11" fill="#0F766E" opacity="0.75" />
            <text x="406" y="74" fill="#0F766E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '55,6%' : '55.6%'}
            </text>

            {/* Model 2: ResNet18 Standard */}
            <text x="12" y="118" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              ResNet18_Standard
            </text>
            <rect x="210" y="102" width="276" height="11" fill="#94A3B8" />
            <text x="492" y="112" fill="#141C24" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '81,3% (máx acc)' : '81.3% (max acc)'}
            </text>
            <rect x="210" y="116" width="137" height="11" fill="#B45309" />
            <text x="354" y="126" fill="#B45309" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '40,4% (105 mel→nv)' : '40.4% (105 mel→nv)'}
            </text>

            {/* Model 3: ResNet18 Weighted Aug */}
            <text x="12" y="170" fill="#141C24" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              ResNet18_Weighted_Aug
            </text>
            <rect x="210" y="154" width="249" height="11" fill="#94A3B8" />
            <text x="466" y="164" fill="#526277" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '73,3%' : '73.3%'}
            </text>
            <rect x="210" y="168" width="258" height="11" fill="#0F766E" />
            <text x="475" y="178" fill="#0F766E" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              {isPt ? '75,8% (13 mel→nv)' : '75.8% (13 mel→nv)'}
            </text>
          </svg>
        </div>
        <div className="case-figure-strip">{strip}</div>
        <figcaption className="case-figure-caption">{caption}</figcaption>
      </figure>
    );
  }

  if (diagramId === 'aktis') {
    const caption = isPt
      ? 'Figura — Acoplamento óptico-ergonômico no Aktis: distância nominal (500–700 mm), dimensionamento angular de alvos (1,0°–1,5°) e luminância reduzida de tela para preservar contraste periocular na webcam.'
      : 'Figure — Coupled optical-ergonomic budget in Aktis: viewing envelope (500–700 mm), angular target subtense (1.0°–1.5°), and low-luminance screen surfaces preserving webcam periocular contrast.';

    return (
      <figure className="case-figure">
        <div className="case-figure-canvas">
          <svg viewBox="0 0 680 186" className="case-figure-svg" role="img" aria-label={caption}>
            {/* Eye / Observer node */}
            <circle cx="68" cy="94" r="22" fill="#EEF2F6" stroke="#141C24" strokeWidth="1.5" />
            <circle cx="84" cy="94" r="6" fill="#0F766E" />
            <text x="24" y="136" fill="#141C24" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'Olho (RGB s/ IV)' : 'Eye (RGB, no IR)'}
            </text>

            {/* Viewing cone 500-700mm */}
            <polygon points="90,94 344,54 344,134" fill="rgba(29, 78, 216, 0.07)" stroke="#1D4ED8" strokeDasharray="4 3" />
            <line x1="90" y1="94" x2="344" y2="94" stroke="#0F766E" strokeWidth="1.5" />

            <text x="152" y="86" fill="#1D4ED8" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'θ = 1,0°–1,5°' : 'θ = 1.0°–1.5°'}
            </text>
            <text x="148" y="156" fill="#526277" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              d = 500–700 mm
            </text>

            {/* Low-luminance Display + Webcam plane */}
            <rect x="344" y="32" width="22" height="124" rx="2" fill="#141C24" />
            <circle cx="355" cy="24" r="4" fill="#0F766E" />
            <rect x="346" y="76" width="18" height="36" fill="#0F766E" />
            <text x="304" y="16" fill="#141C24" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              Webcam RGB
            </text>

            {/* Edge Pipeline boxes */}
            <line x1="366" y1="94" x2="404" y2="94" stroke="#141C24" strokeWidth="1.4" />
            <rect x="404" y="42" width="260" height="104" rx="2" fill="#EEF2F6" stroke="#CBD5E1" />
            <text x="418" y="66" fill="#141C24" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              YOLOv8-nano → ONNX Runtime
            </text>
            <text x="418" y="90" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'Landmarks + filtro temporal' : 'Landmarks + temporal filter'}
            </text>
            <text x="418" y="114" fill="#0F766E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'Seleção dwell + TTS/texto' : 'Dwell gate + speech/text'}
            </text>
            <text x="418" y="136" fill="#526277" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              {isPt ? 'Baixa luminância (sem glare)' : 'Low-luminance UI (no glare)'}
            </text>
          </svg>
        </div>
        <figcaption className="case-figure-caption">{caption}</figcaption>
      </figure>
    );
  }

  // pocketllm
  const caption = isPt
    ? 'Figura — Controle estático de admissão de memória do PocketLLM em um host de 8 GB de RAM: quantização de KV cache (Q8_0/Q4_0) e limite de contexto impedem a entrada em swap.'
    : 'Figure — PocketLLM static memory admission control on an 8 GB RAM host: KV-cache quantization (Q8_0/Q4_0) and bounded context prevent OS pagefile thrashing.';

  return (
    <figure className="case-figure">
      <div className="case-figure-canvas">
        <svg viewBox="0 0 680 156" className="case-figure-svg" role="img" aria-label={caption}>
          <text x="12" y="24" fill="#141C24" fontSize="13" fontWeight="600" fontFamily="IBM Plex Sans, sans-serif">
            {isPt
              ? 'Orçamento em host de 8 GB RAM: execução ingênua vs. admissão PocketLLM'
              : '8 GB RAM host budget: naive FP16 context vs. PocketLLM admission bound'}
          </text>

          {/* 8 GB Physical Ceiling line */}
          <line x1="532" y1="38" x2="532" y2="132" stroke="#B45309" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="480" y="148" fill="#B45309" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            {isPt ? 'Teto 8,0 GB RAM' : '8.0 GB RAM limit'}
          </text>

          {/* Naive bar overflowing into swap */}
          <text x="12" y="66" fill="#334155" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            {isPt ? 'Padrão (KV FP16)' : 'Default (FP16 KV)'}
          </text>
          <rect x="170" y="50" width="90" height="22" fill="#CBD5E1" />
          <rect x="260" y="50" width="170" height="22" fill="#94A3B8" />
          <rect x="430" y="50" width="180" height="22" fill="#B45309" opacity="0.85" />
          <text x="618" y="65" fill="#B45309" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            SWAP
          </text>

          {/* PocketLLM bounded bar */}
          <text x="12" y="112" fill="#141C24" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            PocketLLM (Q4 KV)
          </text>
          <rect x="170" y="96" width="90" height="22" fill="#CBD5E1" />
          <rect x="260" y="96" width="170" height="22" fill="#0F766E" />
          <rect x="430" y="96" width="66" height="22" fill="#1D4ED8" />
          <text x="542" y="112" fill="#0F766E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            0 swap
          </text>
        </svg>
      </div>
      <div className="case-figure-strip">
        {isPt
          ? '[SO ~2,1 GB] + [Pesos GGUF] + [KV Cache Q8_0/Q4_0 limitado + FlashAttn] ≤ RAM física'
          : '[OS ~2.1 GB] + [GGUF Weights] + [Bounded Q8_0/Q4_0 KV + FlashAttn] ≤ Physical RAM'}
      </div>
      <figcaption className="case-figure-caption">{caption}</figcaption>
    </figure>
  );
};
