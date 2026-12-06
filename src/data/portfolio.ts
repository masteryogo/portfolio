import { Locale, PortfolioContent } from './types';

export const portfolioData: Record<Locale, PortfolioContent> = {
  en: {
    ui: {
      navCases: 'Case studies',
      navWriting: 'Papers & notes',
      navTrajectory: 'Background',
      navContact: 'Contact',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied to clipboard',
      downloadCv: 'Curriculum vitae',
      backToIndex: 'All case studies and notes',
      caseLedgerHeading: 'Selected research & engineering studies',
      caseLedgerSub:
        'Empirical computer vision and inference systems documented with explicit baselines, split protocols, and operating limits.',
      colStudy: 'Study & domain',
      colProtocol: 'Validation protocol',
      colFinding: 'Primary finding & runtime',
      writingHeading: 'Publications & technical notes',
      writingSub:
        'Scientific reports and short methodological notes on video timing, evaluation hygiene, and class imbalance.',
      ecosystemHeading: 'Technical domain',
      ecosystemSub:
        'Core tools organized by engineering responsibility rather than arbitrary proficiency bars.',
      trajectoryHeading: 'Experience',
      educationHeading: 'Education',
      openSourceHeading: 'Open-source tooling',
      contactHeading: 'Direct contact',
      contactBody:
        'Open to applied research collaborations, M.Sc. research laboratories, and computer vision or ML engineering roles in deep-tech teams.',
      specRailHeading: 'Protocol specification',
      tocHeading: 'Contents',
      figuresHeading: 'Experimental figures',
      citeHeading: 'How to cite (BibTeX)',
      copyBibtex: 'Copy BibTeX',
      copiedBibtex: 'BibTeX copied',
      toggleBibtex: 'BibTeX',
      openFullRes: 'Open full-resolution figure',
      readReport: 'Read technical report',
      readNote: 'Read note',
      notFoundTitle: 'Entry not found',
      notFoundBody: 'The requested report or note does not exist at this address.',
    },
    profile: {
      name: 'João Pedro Matos',
      fullName: 'João Pedro de Oliveira Matos',
      roleLine: 'ML/AI & Computer Vision Engineer',
      location: 'Teresina, Brazil · UTC−3',
      email: 'matosjoaopedro.jp@gmail.com',
      githubUrl: 'https://github.com/masteryogo',
      linkedinUrl: 'https://www.linkedin.com/in/joao-pydro-matos/',
      // Fill as soon as profiles are created — UI renders them automatically when non-empty
      scholarUrl: '',
      orcidUrl: '',
      lattesUrl: '',
      cvPath: '/cv',
      heroHeadline:
        "Hi, I'm João Pedro — I research and build machine learning and computer vision systems.",
      heroBody:
        'My main interests sit between applied research and production engineering: implementing architectures from scratch in PyTorch, benchmarking them against classical baselines under leakage-free splits, and shipping calibrated models to cloud APIs and edge runtimes.',
    },
    cases: [
      {
        slug: 'rppg-clinical-video-pipeline',
        diagramId: 'rppg',
        title: 'Remote photoplethysmography (rPPG) from webcam video for clinical telehealth',
        shortTitle: 'Clinical rPPG on streaming video',
        domain: 'Physiological computer vision · Telehealth R&D',
        accessLabel: 'Production R&D · MedSafe (NDA)',
        period: 'Aug 2026 – Present',
        protocolSummary: '98 subjects (2 datasets) + 56-subject LOSO stress split',
        headlineMetric: '1.77 ± 1.86 bpm MAE · 88% within 3 bpm',
        summary:
          'End-to-end heart-rate estimation from standard RGB video: container clock auditing, multi-ROI skin tracking, unsupervised optical baselines (Green, CHROM, POS), from-scratch DeepPhys reimplementation in PyTorch, and Cloud Run deployment with explicit out-of-envelope refusal.',
        specs: [
          { label: 'Context', value: 'MedSafe Telehealth (NDA)' },
          { label: 'Cohort scale', value: '98 subjects · 56-subj LOSO', mono: true },
          { label: 'UBFC-rPPG MAE', value: '1.77 ± 1.86 bpm', mono: true },
          { label: 'Window agreement', value: '88% within ±3 bpm', mono: true },
          { label: 'Bland–Altman LoA', value: '[−7.8, +5.7] bpm', mono: true },
          { label: 'Stack', value: 'PyTorch, OpenCV, YOLOv8, MediaPipe, FastAPI, GCP Cloud Run' },
        ],
        links: [
          { label: 'Related note: fractional FPS & drift', href: '/notes/video-timing-and-label-drift' },
          { label: 'Related note: reporting LOSO ties', href: '/notes/when-classical-matches-deep' },
        ],
        ablationTable: {
          caption:
            'Table 1 — Progression of error and agreement across ingest audit, classical optical extraction, and cross-subject stress benchmarking.',
          headers: ['Pipeline stage / evaluation split', 'Subjects', 'Split regime', 'MAE (bpm)', '≤ 3 bpm', 'Diagnostic outcome'],
          numericColumns: [1, 3, 4],
          highlightRowIndex: 1,
          rows: [
            [
              'Classical POS/CHROM (raw reference clock)',
              '42',
              'Zero-label unsupervised',
              '3.76',
              '63%',
              'Silent timestamp under-reading in 11/42 subjects',
            ],
            [
              'Classical POS/CHROM (resampled clock + 35.138 fps)',
              '42',
              'Zero-label unsupervised',
              '1.77 ± 1.86',
              '88%',
              'LoA [−7.8, +5.7] bpm after fixing reference drift',
            ],
            [
              'Tuned classical baseline (hard stress task)',
              '56',
              'Versioned LOSO',
              'Reference',
              '—',
              'Speech + head motion, wrist-BVP contact reference',
            ],
            [
              'DeepPhys dual-stream CNN (trained from scratch)',
              '56',
              'Versioned LOSO',
              '+0.80 Δ',
              '—',
              'Statistically inseparable from classical baseline',
            ],
          ],
          footnote:
            'Proprietary clinical stress-split absolute figures remain under MedSafe NDA; public UBFC-rPPG validation and relative LOSO delta are reported exactly as measured.',
        },
        sections: [
          {
            heading: 'Physical problem and signal fragility',
            paragraphs: [
              'Blood volume pulse (BVP) modulates skin reflectance in consumer RGB cameras by roughly 1% of pixel intensity. Before any neural network or spectral estimator runs, three upstream artifacts routinely destroy the signal: bounding-box jitter across facial boundaries, inter-frame codec compression smoothing micro-color variations, and container frame-rate rounding.',
              'Rather than treating video frames as an clean tensor directory, this pipeline was engineered from the container metadata upward — auditing exact fractional frame rates, enforcing intra-frame decoding rules, and tracking multi-ROI facial skin masks with per-window stability gates.',
            ],
          },
          {
            heading: 'Data & clock audit that halved baseline error',
            paragraphs: [
              'Before training deep models, I implemented Green, CHROM, and Plane-Orthogonal-to-Skin (POS) from scratch across 98 subjects with zero frame-level supervision. Initial evaluation on UBFC-rPPG stalled at 3.76 bpm MAE and 63% agreement within 3 bpm.',
              'Inspecting individual error residuals revealed two silent timing defects rather than an estimator flaw: irregular contact-oximeter timestamps were under-reading ground truth in 11 of 42 subjects, and integer frame-rate assumptions (35 fps vs. actual 35.138 fps read from stream metadata) accumulated ~0.7 seconds of phase and label drift over a 180-second recording. Correcting reference resampling and exact frame timestamps cut MAE to 1.77 ± 1.86 bpm and raised ±3 bpm agreement to 88%.',
            ],
            equation: {
              label: 'Cumulative temporal drift under integer FPS rounding',
              latex: '\\Delta t_{\\text{drift}}(N) = N \\left( \\frac{1}{f_{\\text{nom}}} - \\frac{1}{f_{\\text{container}}} \\right) \\approx 180 \\cdot \\frac{35.138 - 35}{35} \\approx 0.71\\text{ s}',
              explanation:
                'Over a 3-minute telehealth clip, rounding 35.138 fps to 35 fps shifts heart-rate windows by nearly three-quarters of a cardiac cycle against contact ground truth.',
            },
          },
          {
            heading: 'From-scratch DeepPhys vs. tuned classical baseline on LOSO',
            paragraphs: [
              'To test whether learned spatio-temporal representations outperform analytical skin-optics projections under motion, I reimplemented DeepPhys (Chen & McDuff, ECCV 2018) directly from the paper in PyTorch — building the dual-stream motion and appearance attention architecture, normalized frame-difference inputs, and custom training loop with zero pretrained weights.',
              'Evaluated under versioned Leave-One-Subject-Out (LOSO) folds across 56 subjects performing speech and head-motion stress tasks (wrist-BVP reference), DeepPhys landed within 0.8 bpm of the tuned unsupervised baseline. Because confidence intervals overlapped across subjects, I reported the two approaches as statistically inseparable rather than claiming a deep-learning victory.',
            ],
          },
          {
            heading: 'Production contract and explicit refusal envelope',
            paragraphs: [
              'The validated pipeline was shipped as a containerized FastAPI service on GCP Cloud Run backed by an asynchronous job pool, versioned OpenAPI schemas, test fixtures, CLI tooling, and a strict checkpoint contract documenting exact tensor shapes, output semantics, and SHA-256 weight hashes.',
              'Crucially, error residuals were stratified by subject motion, facial illumination, and camera distance. Whenever incoming video violates validated SNR, ROI stability, or illumination bounds, the API explicitly refuses to emit a heart-rate estimate instead of returning an uncalibrated number in a clinical workflow.',
            ],
          },
        ],
      },
      {
        slug: 'dermamnist-imbalance-study',
        diagramId: 'dermamnist',
        title: 'Dermoscopic lesion classification under 58.7× class imbalance',
        shortTitle: 'DermaMNIST 64×64 imbalance study',
        domain: 'Medical imaging · Experimental methodology',
        accessLabel: 'Open research · MIT + 10p LaTeX paper',
        period: '2026',
        protocolSummary: 'n = 2,005 frozen test · 1,000× bootstrap 95% CI',
        headlineMetric: '75.8% melanoma recall · −87.6% critical FNs',
        summary:
          'Controlled empirical comparison between hand-crafted color/texture descriptors (RGB/HSV/CIE Lab, LBP, HOG + LightGBM) and ResNet-18 variants on DermaMNIST 64×64, exposing how global accuracy hides 59.6% missed melanomas.',
        specs: [
          { label: 'Dataset', value: 'DermaMNIST 64×64 (HAM10000)' },
          { label: 'Official split', value: '7,007 / 1,003 / 2,005', mono: true },
          { label: 'Imbalance ratio', value: '58.66× (nv vs. df)', mono: true },
          { label: 'Balanced Acc', value: '0.6850 [0.644, 0.727]', mono: true },
          { label: 'Melanoma recall', value: '0.7578 (+35.42 pp)', mono: true },
          { label: 'CPU inference', value: '6.06 ms / image', mono: true },
        ],
        links: [
          {
            label: 'GitHub repository',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia',
            external: true,
          },
          {
            label: '10-page LaTeX paper (PDF)',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia/blob/main/latex/main.pdf',
            external: true,
          },
          {
            label: 'Reproduce in Google Colab',
            href: 'https://colab.research.google.com/github/masteryogo/pesquisa-ia-dermatoscopia/blob/main/experimento_dermamnist.ipynb',
            external: true,
          },
        ],
        ablationTable: {
          caption:
            'Table 1 — Frozen test-set evaluation (n = 2,005, seed = 42, CPU) with 1,000-resample bootstrap 95% confidence intervals.',
          headers: [
            'Model',
            'Accuracy',
            'Balanced Acc (95% CI)',
            'Macro-F1',
            'Macro AUC',
            'Melanoma Recall',
            'CPU (ms/img)',
          ],
          numericColumns: [1, 2, 3, 4, 5, 6],
          highlightRowIndex: 3,
          rows: [
            ['Dummy_Majority', '0.6688', '0.1429 [0.143, 0.143]', '0.1145', '0.5000', '0.0000', '0.00'],
            ['Classic_LGBM_Balanced', '0.7621', '0.5155 [0.477, 0.552]', '0.5200', '0.9327', '0.5561', '7.10'],
            ['ResNet18_Standard', '0.8125', '0.5933 [0.547, 0.636]', '0.6388', '0.9414', '0.4036', '5.86'],
            ['ResNet18_Weighted_Aug', '0.7327', '0.6850 [0.644, 0.727]', '0.5899', '0.9480', '0.7578', '6.06'],
          ],
          footnote:
            'Note the accuracy trap: ResNet18_Standard achieves the highest overall accuracy (81.25%) while missing 133 of 223 test melanomas.',
        },
        figures: [
          {
            src: '/figures/dermamnist/fig5_matrizes_confusao.png',
            alt: 'Row-normalized confusion matrices comparing Classic LightGBM, Standard ResNet-18, and Weighted Augmented ResNet-18 across 7 dermoscopic lesion classes',
            title: 'Row-normalized confusion matrices (per-class recall on frozen test split, n = 2,005)',
            caption:
              'Standard ResNet-18 misclassifies 47% of melanomas (mel) as benign nevi (nv). Smoothed class weighting and hue-preserving augmentation cut mel → nv confusion to 6% while lifting melanoma recall from 0.40 to 0.76, dermatofibroma (df) from 0.35 to 0.74, and vascular lesions (vasc) from 0.72 to 0.86.',
          },
          {
            src: '/figures/dermamnist/fig7_analise_erros_visuais.png',
            alt: 'Qualitative failure-mode inspection of 10 misclassified 64x64 dermoscopy thumbnails with softmax probabilities',
            title: 'Qualitative failure-mode audit on 64×64 thumbnails (ResNet18_Weighted_Aug)',
            caption:
              'Top row: residual melanoma false negatives driven by hemorrhagic crusts mimicking vascular lesions (p(vasc)=0.98), low-contrast hypopigmented borders, and hair occlusion at 64×64 spatial resolution. Bottom row: high-confidence cross-class confusions across visually overlapping keratosis and basal-cell lesions.',
          },
        ],
        bibtex: `@software{matos2026dermamnist,
  author       = {Matos, Jo{\\~a}o Pedro and Soares, Helton and Magalh{\\~a}es, Jo{\\~a}o Guilherme and Alves, Izaque and Lima, Melchisedek and Henrique, Thalys},
  title        = {Classifica{\\c{c}}{\\~a}o de Les{\\~o}es Dermatosc{\\'o}picas em Baixa Resolu{\\c{c}}{\\~a}o sob Forte Desbalanceamento: Baselines Cl{\\'a}ssicos versus ResNet-18 no DermaMNIST},
  year         = {2026},
  month        = dec,
  version      = {1.0.0},
  organization = {UNINOVAFAPI},
  url          = {https://github.com/masteryogo/pesquisa-ia-dermatoscopia}
}`,
        sections: [
          {
            heading: 'Research question and the global accuracy trap',
            paragraphs: [
              'In 7-class dermoscopic classification on DermaMNIST (64×64 thumbnails derived from HAM10000), benign melanocytic nevi (nv) represent 66.95% of samples while dermatofibroma (df) accounts for 1.15% — a 58.66× training imbalance. Standard cross-entropy optimization rewards majority-class bias while appearing strong on headline accuracy.',
              'Indeed, an unmitigated ResNet-18 reaches 81.25% overall accuracy on the 2,005-image frozen test split yet detects only 40.36% of melanomas (90/223), misclassifying 105 melanomas (47.1%) directly as benign nevi — an unacceptable failure mode in triage support.',
            ],
          },
          {
            heading: 'Classical domain baseline before neural networks',
            paragraphs: [
              'Before fitting convolutional models, we built an explicit feature-engineering baseline combining multi-space color moments (RGB, HSV, perceptual CIE Lab), radial center-to-border lesion contrast, Local Binary Patterns (LBP), and Histogram of Oriented Gradients (HOG) fed into a class-balanced LightGBM classifier.',
              'Remarkably, this classical pipeline achieved 0.9327 Macro ROC-AUC and outperformed standard ResNet-18 on melanoma sensitivity (55.61% vs. 40.36%) while training in 91.1 seconds on CPU — establishing a non-trivial bar that naive deep learning failed to clear on clinical sensitivity.',
            ],
          },
          {
            heading: 'Domain-faithful augmentation and smoothed class weighting',
            paragraphs: [
              'To correct majority bias without corrupting diagnostic chromophores, ResNet18_Weighted_Aug pairs smoothed inverse-frequency class weights with geometric invariance (rotations, flips) and strictly zero hue jitter (hue = 0). Arbitrary hue shifts alter melanin-brown and hemoglobin-red signatures that separate melanoma and vascular lesions from benign nevi.',
              'On the frozen test split, this raised Balanced Accuracy to 0.6850 [0.644, 0.727] — non-overlapping in 95% CI against both Standard ResNet-18 (0.5933) and Classical LightGBM (0.5155) — while lifting Macro AUC to 0.9480 and Melanoma Recall to 75.78%. Critical melanoma-to-nevus false negatives dropped from 105 to 13 cases (−87.6%).',
            ],
            equation: {
              label: 'Smoothed inverse-frequency class weighting',
              latex: 'w_c = \\left( \\frac{N}{K \\cdot n_c} \\right)^{\\gamma}, \\quad \\gamma \\in (0, 1)',
              explanation:
                'Dampening raw inverse class counts prevents gradient instability on ultra-rare classes (58.7× ratio) while shifting the decision boundary away from benign-majority collapse.',
            },
          },
          {
            heading: 'Explicit precision–sensitivity trade-off and inference cost',
            paragraphs: [
              'Reporting sensitivity gains without precision cost is incomplete. Raising melanoma recall from 40.36% to 75.78% lowered melanoma precision from 0.5921 to 0.4005 and Macro-F1 from 0.6388 to 0.5899, while simultaneously raising benign nevus negative-screening precision to 96.49% — a trade-off aligned with high-sensitivity triage rather than autonomous diagnosis.',
              'CPU single-image latency remained at 6.06 ms/image (vs. 7.10 ms/image for multi-descriptor extraction + LightGBM), showing that representation learning matched classical CPU latency once feature-extraction overhead was accounted for.',
            ],
          },
        ],
      },
      {
        slug: 'aktis-gaze-communication',
        diagramId: 'aktis',
        title: 'Aktis — Commodity-webcam gaze communication for ALS and stroke patients',
        shortTitle: 'Aktis assistive gaze tracking',
        domain: 'Edge computer vision · Assistive optics & HCI',
        accessLabel: 'Founder & CV Engineer · Active R&D',
        period: '2025 – Present',
        protocolSummary: 'Low-end laptop CPU (ONNX) · 500–700 mm optical geometry',
        headlineMetric: 'Zero IR hardware · 1.0°–1.5° angular targets',
        summary:
          'Real-time eye-gaze communication running on standard laptop webcams without specialized infrared illuminators — co-designing YOLOv8-nano ONNX edge inference, temporal gaze smoothing, and low-luminance angular UI geometry.',
        specs: [
          { label: 'Role', value: 'Founder & Computer Vision Engineer' },
          { label: 'Sensor constraint', value: 'Standard RGB webcam (no IR)' },
          { label: 'Inference engine', value: 'YOLOv8-nano → ONNX Runtime', mono: true },
          { label: 'Viewing envelope', value: '500–700 mm distance', mono: true },
          { label: 'Target subtense', value: '1.0°–1.5° visual angle', mono: true },
          { label: 'Selection model', value: 'Temporal smoothing + dwell gate' },
        ],
        links: [
          { label: 'Contact for clinical / research demo', href: 'mailto:matosjoaopedro.jp@gmail.com', external: true },
        ],
        sections: [
          {
            heading: 'Hardware accessibility barrier in augmentative communication',
            paragraphs: [
              'Commercial eye-tracking communication boards for patients with amyotrophic lateral sclerosis (ALS) or brainstem stroke rely on dedicated near-infrared (NIR) corneal-reflection bars that remain prohibitively expensive across Latin America. Commodity laptop webcams are ubiquitous, yet suffer from low spatial resolution on the iris, variable room illumination, and CPU-only budgets on entry-level consumer hardware.',
              'Aktis treats camera physics, edge inference latency, and user-interface radiometry as one coupled optical system rather than separate model and frontend tasks.',
            ],
          },
          {
            heading: 'Edge detection and temporal gaze regression stack',
            paragraphs: [
              'A lightweight YOLOv8-nano face and periocular detector is exported to ONNX Runtime for deterministic low-latency execution on CPU-bound laptops without discrete GPUs. Refined eye-region landmarks feed a calibrated gaze regressor coupled with temporal low-pass filtering to suppress landmark micro-jitter during fixation.',
              'Intentional key selection uses adaptive dwell-time gating so involuntary saccades do not trigger spurious character emissions while preserving typing throughput.',
            ],
          },
          {
            heading: 'Interface specified from optical and radiometric constraints',
            paragraphs: [
              'In monocular RGB gaze estimation without corneal glints, interface aesthetics directly alter sensor signal-to-noise ratio. A bright white UI washes out the user’s face with screen glare, causing webcam auto-exposure to clip scleral-iris contrast whenever the patient shifts gaze across the monitor.',
              'Accordingly, every interactive surface in Aktis uses a calibrated low-luminance dark palette to stabilize camera exposure, and target hitboxes are sized strictly from angular resolution limits — subtending 1.0° to 1.5° of visual angle at a 500–700 mm seating distance rather than arbitrary pixel dimensions.',
            ],
            equation: {
              label: 'Physical target width from angular resolution budget',
              latex: 'W_{\\text{min}}(d, \\theta) = 2 d \\tan\\!\\left(\\frac{\\theta}{2}\\right) \\;\\xrightarrow{d=600\\text{ mm},\\; \\theta=1.25^\\circ}\\; 13.1\\text{ mm}',
              explanation:
                'Sizing targets in degrees of visual subtense bounds false activations to the measured angular dispersion of webcam gaze regression.',
            },
          },
        ],
      },
      {
        slug: 'pocketllm-constrained-inference',
        diagramId: 'pocketllm',
        title: 'PocketLLM — Anti-swap local LLM runtime and hybrid router for 4–8 GB RAM hosts',
        shortTitle: 'PocketLLM anti-swap runtime',
        domain: 'Inference systems · Memory-constrained edge',
        accessLabel: 'Open source · Python, llama.cpp, Tauri v2',
        period: '2026',
        protocolSummary: 'SIMD/VRAM hardware profiler · Q8_0 / Q4_0 KV quantization',
        headlineMetric: 'Zero-swap budget on 4–8 GB RAM · OpenAI-compatible',
        summary:
          'Local inference daemon and hybrid cloud/edge router that profiles host RAM, AVX2/AVX-512 capabilities, and GPU/iGPU headroom to select GGUF weights, bound context windows, and quantize KV caches before swap thrashing occurs.',
        specs: [
          { label: 'Target hardware', value: 'Consumer PCs (4–8 GB RAM+)' },
          { label: 'Runtime core', value: 'FastAPI + native llama-server', mono: true },
          { label: 'Backends', value: 'CPU (AVX2/512), Vulkan, CUDA, Metal' },
          { label: 'Memory control', value: 'KV cache Q8_0/Q4_0 + ctx cap', mono: true },
          { label: 'Local RAG', value: 'SQLite FTS5 (BM25) · zero PyTorch' },
          { label: 'Clients', value: 'Typer/Rich TUI + Tauri v2 / React' },
        ],
        links: [
          {
            label: 'GitHub repository',
            href: 'https://github.com/masteryogo',
            external: true,
          },
        ],
        sections: [
          {
            heading: 'Why naive local LLM launchers fail on 4–8 GB machines',
            paragraphs: [
              'Most local LLM wrappers let users pull a 7B Q4 model onto an 8 GB Windows laptop with default 8k–32k context windows and FP16 KV caches. As soon as conversation history grows, resident memory crosses physical RAM headroom, triggering OS pagefile thrashing and collapsing generation throughput by an order of magnitude.',
              'PocketLLM removes Docker virtualization overhead and treats memory budgeting as a static admission-control problem prior to process spawn.',
            ],
          },
          {
            heading: 'Hardware-aware admission control and KV quantization',
            paragraphs: [
              'The hardware inspector probes available physical RAM, CPU instruction sets (AVX2, AVX-512), and discrete or integrated GPU backends (Vulkan, CUDA, Metal). From a curated GGUF catalog (1B to 32B+), it selects the largest model guaranteed to fit in resident memory alongside OS overhead, locks maximum context length, and enables Flash Attention with Q8_0 or Q4_0 KV-cache quantization.',
              'For local retrieval-augmented generation without loading a second heavy Python ML stack, document indexing runs on SQLite FTS5 (diacritic-aware BM25) paired with optional embeddings served by the same native llama-server process.',
            ],
            equation: {
              label: 'Resident memory admission bound',
              latex: 'M_{\\text{weights}} + 2 L \\cdot n_{\\text{ctx}} \\cdot d_{\\text{kv}} \\cdot b_{\\text{kv}} + M_{\\text{compute}} \\le M_{\\text{avail}} - M_{\\text{OS}}',
              explanation:
                'Bounding context length n_ctx and KV bytes-per-element b_kv (Q8_0 / Q4_0) prevents runtime swap cliff as multi-turn sessions fill context.',
            },
          },
          {
            heading: 'Deterministic hybrid routing and provenance telemetry',
            paragraphs: [
              'Behind an OpenAI-compatible /v1 endpoint, the router supports strict offline execution (local), free-tier cloud rotation across Groq, Gemini, and OpenRouter with automatic HTTP 429 backoff, and transparent fallback to the local GGUF engine.',
              'Every response emits explicit X-PocketLLM-* provenance headers and context-saturation warnings (70% amber, 90% critical in the streaming terminal UI) before sliding-window truncation silently drops early instructions.',
            ],
          },
        ],
      },
    ],
    writing: [
      {
        slug: 'dermamnist-scientific-report',
        kind: 'Scientific report · 10 pages (LaTeX)',
        year: '2026',
        title:
          'Dermoscopic lesion classification under strong class imbalance (DermaMNIST 64×64): classical baselines vs. class-mitigated ResNet-18',
        venueOrContext: 'UNINOVAFAPI · Computer Science · Reproducible code, BibTeX & Colab',
        summary:
          'Full experimental study with 1,000-resample bootstrap confidence intervals, normalized confusion matrices, and domain-faithful augmentation analysis across 7 dermoscopic lesion categories.',
        readRoute: '/cases/dermamnist-imbalance-study',
        links: [
          {
            label: 'Read PDF (GitHub)',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia/blob/main/latex/main.pdf',
            external: true,
          },
          {
            label: 'Open notebook in Colab',
            href: 'https://colab.research.google.com/github/masteryogo/pesquisa-ia-dermatoscopia/blob/main/experimento_dermamnist.ipynb',
            external: true,
          },
          {
            label: 'Repository & CITATION.cff',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia',
            external: true,
          },
        ],
        bibtex: `@software{matos2026dermamnist,
  author       = {Matos, Jo{\\~a}o Pedro and Soares, Helton and Magalh{\\~a}es, Jo{\\~a}o Guilherme and Alves, Izaque and Lima, Melchisedek and Henrique, Thalys},
  title        = {Classifica{\\c{c}}{\\~a}o de Les{\\~o}es Dermatosc{\\'o}picas em Baixa Resolu{\\c{c}}{\\~a}o sob Forte Desbalanceamento: Baselines Cl{\\'a}ssicos versus ResNet-18 no DermaMNIST},
  year         = {2026},
  month        = dec,
  version      = {1.0.0},
  organization = {UNINOVAFAPI},
  url          = {https://github.com/masteryogo/pesquisa-ia-dermatoscopia}
}`,
      },
      {
        slug: 'video-timing-and-label-drift',
        kind: 'Technical note · Video metrology',
        year: '2026',
        title:
          'Fractional frame rates (35.138 fps), irregular reference clocks, and silent label drift in physiological video',
        venueOrContext: 'Field note from 98-subject rPPG pipeline engineering',
        summary:
          'Why auditing container metadata and contact-sensor resampling cut MAE from 3.76 to 1.77 bpm before changing a single model weight.',
        readRoute: '/notes/video-timing-and-label-drift',
        links: [],
        bibtex: `@misc{matos2026videodrift,
  author       = {Matos, Jo{\\~a}o Pedro de Oliveira},
  title        = {Fractional Frame Rates (35.138 fps), Irregular Reference Clocks, and Silent Label Drift in Physiological Video},
  year         = {2026},
  howpublished = {Technical Note},
  url          = {https://masteryogo.github.io/portfolio/notes/video-timing-and-label-drift}
}`,
        fullNote: {
          readingTime: '4 min read',
          abstract:
            'In continuous video machine learning, supervision often comes from an external physiological sensor sampled on an independent clock. When container frame rates are rounded to integers or reference timestamps drop samples silently, model benchmarks measure clock desynchronization rather than visual estimation error.',
          sections: [
            {
              heading: '1. The symptom: high variance that model tuning cannot fix',
              paragraphs: [
                'While benchmarking unsupervised remote photoplethysmography (Green, CHROM, POS) across 42 subjects on UBFC-rPPG, window-level heart-rate error initially sat at 3.76 bpm MAE, with only 63% of windows falling within 3 bpm of the contact pulse oximeter.',
                'Inspecting spectral peaks showed clean cardiac harmonics in the optical trace — yet predicted heart rates systematically diverged from reference labels in the second half of recordings for 11 out of 42 subjects.',
              ],
            },
            {
              heading: '2. Two independent timing bugs masquerading as model error',
              paragraphs: [
                'First, contact reference files were assumed to be uniformly sampled. Plotting inter-sample intervals (Δt) exposed irregular timestamp gaps in 11 subjects that compressed reference timelines during naive index-based windowing.',
                'Second, video ingestion pipelines commonly cast OpenCV CAP_PROP_FPS or nominal header rates to integers (35 fps). Reading exact stream container rational timebases revealed true capture rates such as 35.138 fps. Across a 180-second session (6,325 frames), assuming 35.000 fps introduces ~0.71 seconds of cumulative drift — enough to misalign sliding evaluation windows and phase-sensitive training targets.',
              ],
              bullets: [
                'Always compute frame timestamps from exact stream PTS (presentation timestamps) rather than frame_idx / round(fps).',
                'Audit frame counts against container duration and reject variable-frame-rate clips with unlogged frame drops.',
                'Enforce intra-frame or lossless/high-bitrate codecs before optical micro-signal extraction; inter-frame P/B macroblock quantization suppresses ~1% skin chrominance fluctuations.',
              ],
            },
            {
              heading: '3. Quantitative impact',
              paragraphs: [
                'Fixing reference timestamp resampling and container timing alone — with zero modifications to POS/CHROM projection math — reduced MAE from 3.76 bpm to 1.77 ± 1.86 bpm and raised ±3 bpm window agreement from 63% to 88% (Bland–Altman limits of [−7.8, +5.7] bpm).',
                'Had a deep neural network been trained before this audit, either it would have memorized dataset-specific clock drift artifacts or failed silently on properly synchronized production streams.',
              ],
            },
          ],
        },
      },
      {
        slug: 'when-classical-matches-deep',
        kind: 'Technical note · Evaluation hygiene',
        year: '2026',
        title:
          'Reporting statistical ties: when a from-scratch CNN lands within 0.8 bpm of a classical baseline on LOSO',
        venueOrContext: 'Methodological note on subject-disjoint evaluation',
        summary:
          'Why leave-one-subject-out (LOSO) stress splits erase optimistic frame-level gains, and why reporting inseparability is an engineering asset.',
        readRoute: '/notes/when-classical-matches-deep',
        links: [],
        bibtex: `@misc{matos2026losoties,
  author       = {Matos, Jo{\\~a}o Pedro de Oliveira},
  title        = {Reporting Statistical Ties: When a From-Scratch CNN Lands Within 0.8 bpm of a Classical Baseline on LOSO},
  year         = {2026},
  howpublished = {Technical Note},
  url          = {https://masteryogo.github.io/portfolio/notes/when-classical-matches-deep}
}`,
        fullNote: {
          readingTime: '4 min read',
          abstract:
            'Published computer vision benchmarks frequently compare a heavily tuned neural architecture against an untuned classical strawman — or worse, evaluate continuous video on random window splits where adjacent frames from the same person appear in both train and test.',
          sections: [
            {
              heading: '1. Why random window splits leak identity and illumination',
              paragraphs: [
                'In facial video analysis and medical imaging, consecutive windows share skin tone, ambient spectrum, camera sensor noise, and vascular geometry. Under a random 80/20 window split, high-capacity networks learn subject-specific shortcuts that collapse as soon as an unseen patient sits in front of a different webcam.',
                'To evaluate generalization honestly under clinical telehealth conditions (speech, head rotation, wrist-BVP reference), we locked 56 versioned Leave-One-Subject-Out (LOSO) folds.',
              ],
            },
            {
              heading: '2. Matching engineering effort across classical and neural tracks',
              paragraphs: [
                'I reimplemented DeepPhys (Chen & McDuff, ECCV 2018) from scratch in PyTorch alongside a carefully engineered unsupervised baseline combining YOLOv8 + MediaPipe multi-ROI skin segmentation, temporal stability gating, and tuned CHROM/POS projection.',
                'Across all 56 stress-task subjects, DeepPhys landed within 0.8 bpm of the classical pipeline, with overlapping subject-level confidence intervals. Rather than cherry-picking favourable subsets or claiming superiority on noise, the benchmark report recorded both models as statistically inseparable.',
              ],
            },
            {
              heading: '3. Deployment consequence',
              paragraphs: [
                'Knowing when a zero-weight analytical estimator matches a dual-stream convolutional network directly informs production architecture: classical optical projections provide deterministic failure modes, negligible CPU footprint, and an immediate sanity check alongside learned models inside an explicit operating envelope.',
              ],
            },
          ],
        },
      },
    ],
    ecosystem: [
      {
        domain: 'Computer vision & temporal signals',
        focus: 'Video ingest hygiene, multi-ROI tracking, spectral/optical projection, and edge detection.',
        tools: [
          'PyTorch',
          'OpenCV',
          'YOLOv8',
          'MediaPipe',
          'ONNX Runtime',
          'rPPG (Green / CHROM / POS / DeepPhys)',
          'LBP / HOG / CIE Lab',
          'Container PTS & codec audit',
        ],
      },
      {
        domain: 'Experimental ML & statistical validation',
        focus: 'Leakage-free splitting, classical baselines, non-parametric intervals, and clinical calibration.',
        tools: [
          'Leave-One-Subject-Out (LOSO)',
          'Patient-disjoint splits',
          'Bootstrap 95% CI',
          'Bland–Altman analysis',
          'LightGBM / Scikit-learn',
          'Class-imbalance mitigation',
          'Operating-envelope refusal',
        ],
      },
      {
        domain: 'Inference systems & production backends',
        focus: 'Reproducible model serving, memory-bounded local runtimes, and asynchronous APIs.',
        tools: [
          'Python',
          'FastAPI',
          'Docker',
          'GCP Cloud Run',
          'llama.cpp / GGUF / KV quantization',
          'PostgreSQL & SQLite FTS5',
          'RabbitMQ / Celery',
          'Git & Linux',
        ],
      },
      {
        domain: 'Interfaces & developer tooling',
        focus: 'Technical tools, desktop shells, and agentic MCP workflows.',
        tools: ['TypeScript', 'React', 'Tauri v2', 'Electron', 'Go (MCP & TUI)', 'LangGraph'],
      },
    ],
    experience: [
      {
        role: 'AI / Computer Vision Engineer',
        organization: 'MedSafe',
        location: 'Teresina, Brazil (Remote)',
        period: 'Aug 2026 – Present',
        summary:
          'Owning remote photoplethysmography (rPPG) research and production engineering from raw video ingest to Cloud Run deployment.',
        highlights: [
          'Reimplemented DeepPhys (ECCV 2018) in PyTorch from scratch and benchmarked it against custom Green/CHROM/POS pipelines across 98 subjects and 56-subject versioned LOSO folds.',
          'Audited irregular contact-reference timestamps and fractional container frame rates (35.138 fps), cutting UBFC-rPPG MAE from 3.76 to 1.77 ± 1.86 bpm (88% ≤ 3 bpm).',
          'Shipped containerized FastAPI inference to GCP Cloud Run with traceable checkpoint contracts and explicit refusal outside validated motion/illumination bounds.',
        ],
      },
      {
        role: 'Founder & Computer Vision Engineer',
        organization: 'Aktis (Assistive Vision Project)',
        location: 'Teresina, Brazil',
        period: '2025 – Present',
        summary:
          'Developing commodity-webcam eye-gaze communication for ALS and stroke patients without infrared hardware.',
        highlights: [
          'Exported YOLOv8-nano periocular detection to ONNX Runtime with landmark gaze regression and dwell selection for low-end laptops.',
          'Specified angular UI target geometry (1.0°–1.5° at 500–700 mm) and low-luminance palettes to preserve facial camera exposure.',
        ],
      },
      {
        role: 'Software Engineer',
        organization: 'Soma Mais',
        location: 'Teresina, Brazil',
        period: 'May 2026 – Aug 2026',
        summary:
          'Built asynchronous Python/FastAPI and NestJS backend services over PostgreSQL, Docker, and RabbitMQ, integrating production LLM/LangGraph workflows.',
      },
      {
        role: 'Systems & IT Engineering Intern',
        organization: 'Bright Bee School',
        location: 'Teresina, Brazil',
        period: 'May 2025 – May 2026',
        summary:
          'Built internal React and FastAPI systems, Celery/RabbitMQ asynchronous workers, SQL Server pipelines, and Dockerized multi-container services.',
      },
    ],
    education: [
      {
        role: 'B.Sc. in Computer Science',
        organization: 'UNINOVAFAPI',
        location: 'Teresina, Brazil',
        period: '2025 – 2029',
        summary:
          'Undergraduate research focus on computer vision, classical-vs-deep empirical benchmarks, and medical image analysis.',
      },
    ],
    openSource: [
      {
        name: 'ideatree (@masteryogo/ideatree)',
        summary:
          'Tree-based structured ideation engine written in Go combining an MCP server for coding agents with a live Watch-mode TUI over a single .ideas/tree.json graph and one-command SPEC.md compilation.',
        stack: 'Go · Model Context Protocol (MCP) · Terminal UI · npm cross-platform binaries',
        links: [
          { label: 'GitHub', href: 'https://github.com/masteryogo/ideatree', external: true },
          { label: 'npm package', href: 'https://www.npmjs.com/package/@masteryogo/ideatree', external: true },
        ],
      },
    ],
  },

  pt: {
    ui: {
      navCases: 'Estudos de caso',
      navWriting: 'Artigos & notas',
      navTrajectory: 'Trajetória',
      navContact: 'Contato',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado',
      downloadCv: 'Currículo (CV)',
      backToIndex: 'Todos os estudos e notas',
      caseLedgerHeading: 'Estudos de pesquisa aplicada & engenharia',
      caseLedgerSub:
        'Sistemas empíricos de visão computacional e inferência documentados com baselines explícitos, protocolo de split sem vazamento e envelope operacional.',
      colStudy: 'Estudo & domínio',
      colProtocol: 'Protocolo de validação',
      colFinding: 'Achado principal & custo',
      writingHeading: 'Publicações & notas técnicas',
      writingSub:
        'Relatórios científicos e notas metodológicas curtas sobre sincronia temporal em vídeo, higiene de avaliação e desbalanceamento severo.',
      ecosystemHeading: 'Domínio técnico',
      ecosystemSub:
        'Ferramental organizado por responsabilidade de engenharia — sem barras subjetivas de porcentagem.',
      trajectoryHeading: 'Experiência',
      educationHeading: 'Formação acadêmica',
      openSourceHeading: 'Ferramentas open source',
      contactHeading: 'Contato direto',
      contactBody:
        'Aberto a colaborações em pesquisa aplicada, laboratórios de mestrado/P&D e posições de engenharia em Visão Computacional e Machine Learning.',
      specRailHeading: 'Especificação do protocolo',
      tocHeading: 'Sumário',
      figuresHeading: 'Figuras experimentais',
      citeHeading: 'Como citar (BibTeX)',
      copyBibtex: 'Copiar BibTeX',
      copiedBibtex: 'BibTeX copiado',
      toggleBibtex: 'BibTeX',
      openFullRes: 'Abrir figura em resolução original',
      readReport: 'Ler relatório técnico',
      readNote: 'Ler nota técnica',
      notFoundTitle: 'Registro não encontrado',
      notFoundBody: 'O estudo de caso ou nota técnica solicitada não existe neste endereço.',
    },
    profile: {
      name: 'João Pedro Matos',
      fullName: 'João Pedro de Oliveira Matos',
      roleLine: 'Engenheiro de ML/IA & Visão Computacional',
      location: 'Teresina, Brasil · UTC−3',
      email: 'matosjoaopedro.jp@gmail.com',
      githubUrl: 'https://github.com/masteryogo',
      linkedinUrl: 'https://www.linkedin.com/in/joao-pydro-matos/',
      scholarUrl: '',
      orcidUrl: '',
      lattesUrl: '',
      cvPath: '/cv',
      heroHeadline:
        'Olá, sou o João Pedro — pesquiso e construo sistemas de machine learning e visão computacional.',
      heroBody:
        'Meus interesses ficam entre pesquisa aplicada e engenharia de produção: implementar arquiteturas do zero em PyTorch, confrontá-las com baselines clássicos em splits sem vazamento e levar modelos calibrados para APIs e dispositivos de borda.',
    },
    cases: [
      {
        slug: 'rppg-clinical-video-pipeline',
        diagramId: 'rppg',
        title: 'Fotopletismografia remota (rPPG) em vídeo de webcam para telessaúde clínica',
        shortTitle: 'rPPG clínico em vídeo contínuo',
        domain: 'Visão computacional fisiológica · P&D em Telessaúde',
        accessLabel: 'P&D em Produção · MedSafe (NDA)',
        period: 'Ago 2026 – Presente',
        protocolSummary: '98 sujeitos (2 datasets) + LOSO de estresse em 56 sujeitos',
        headlineMetric: '1,77 ± 1,86 bpm MAE · 88% até 3 bpm',
        summary:
          'Estimação ponta a ponta de frequência cardíaca em vídeo RGB convencional: auditoria de relógio de container, rastreio de pele multi-ROI, extratores ópticos não supervisionados (Green, CHROM, POS), reimplementação da DeepPhys do zero em PyTorch e deploy no Cloud Run com recusa explícita fora do envelope validado.',
        specs: [
          { label: 'Contexto', value: 'MedSafe Telessaúde (NDA)' },
          { label: 'Escala amostral', value: '98 sujeitos · LOSO 56 suj.', mono: true },
          { label: 'MAE UBFC-rPPG', value: '1,77 ± 1,86 bpm', mono: true },
          { label: 'Concordância', value: '88% dentro de ±3 bpm', mono: true },
          { label: 'Bland–Altman LoA', value: '[−7,8; +5,7] bpm', mono: true },
          { label: 'Stack', value: 'PyTorch, OpenCV, YOLOv8, MediaPipe, FastAPI, GCP Cloud Run' },
        ],
        links: [
          { label: 'Nota relacionada: FPS fracionário e drift', href: '/notes/video-timing-and-label-drift' },
          { label: 'Nota relacionada: reportando empates em LOSO', href: '/notes/when-classical-matches-deep' },
        ],
        ablationTable: {
          caption:
            'Tabela 1 — Progressão de erro e concordância entre auditoria de ingestão, extração óptica clássica e benchmark cross-subject sob estresse.',
          headers: ['Etapa / regime de avaliação', 'Sujeitos', 'Regime de split', 'MAE (bpm)', '≤ 3 bpm', 'Diagnóstico experimental'],
          numericColumns: [1, 3, 4],
          highlightRowIndex: 1,
          rows: [
            [
              'POS/CHROM clássico (relógio bruto de referência)',
              '42',
              'Não supervisionado',
              '3,76',
              '63%',
              'Subamostragem silenciosa do oxímetro em 11/42 sujeitos',
            ],
            [
              'POS/CHROM clássico (relógio reamostrado + 35,138 fps)',
              '42',
              'Não supervisionado',
              '1,77 ± 1,86',
              '88%',
              'LoA [−7,8; +5,7] bpm após corrigir drift temporal',
            ],
            [
              'Baseline clássico ajustado (protocolo de estresse)',
              '56',
              'LOSO versionado',
              'Referência',
              '—',
              'Fala + movimento cefálico, referência BVP de pulso',
            ],
            [
              'DeepPhys dual-stream CNN (treinada do zero)',
              '56',
              'LOSO versionado',
              '+0,80 Δ',
              '—',
              'Estatisticamente inseparável do baseline clássico',
            ],
          ],
          footnote:
            'Números absolutos do split proprietário sob estresse permanecem protegidos por NDA da MedSafe; a validação pública no UBFC-rPPG e o delta relativo em LOSO são reportados exatamente como aferidos.',
        },
        sections: [
          {
            heading: 'Problema físico e fragilidade do sinal óptico',
            paragraphs: [
              'O pulso de volume sanguíneo (BVP) modula a refletância da pele em câmeras RGB comerciais em apenas ~1% da intensidade de pixel. Antes que qualquer rede neural ou estimador espectral atue, três artefatos a montante destroem o sinal: jitter de bounding box nas bordas faciais, compressão inter-frame suavizando microvariações cromáticas e arredondamento da taxa de quadros do container.',
              'Em vez de tratar quadros de vídeo como pastas estáticas de tensores, o pipeline foi construído da leitura de metadados do container para cima — auditando FPS fracionário exato, exigindo decodificação intra-frame e rastreando máscaras faciais multi-ROI com métricas explícitas de estabilidade por janela.',
            ],
          },
          {
            heading: 'Auditoria de relógio e rótulos que reduziu o erro pela metade',
            paragraphs: [
              'Antes de treinar redes profundas, implementei os algoritmos Green, CHROM e POS do zero sobre 98 sujeitos sem supervisão frame a frame. A primeira rodada no UBFC-rPPG estacionou em 3,76 bpm de MAE e 63% das janelas dentro de 3 bpm.',
              'A inspeção dos resíduos revelou dois defeitos silenciosos de sincronia, e não falha do estimador óptico: timestamps irregulares do oxímetro de contato subestimavam o ground truth em 11 dos 42 sujeitos, e a leitura inteira de taxa de quadros (35 fps contra 35,138 fps reais nos metadados do container) acumulava ~0,7 s de deriva de rótulo a cada clipe de 180 s. Corrigir a reamostragem e o eixo de tempo derrubou o MAE para 1,77 ± 1,86 bpm e elevou a concordância em ±3 bpm para 88%.',
            ],
            equation: {
              label: 'Deriva temporal acumulada por arredondamento inteiro de FPS',
              latex: '\\Delta t_{\\text{drift}}(N) = N \\left( \\frac{1}{f_{\\text{nom}}} - \\frac{1}{f_{\\text{container}}} \\right) \\approx 180 \\cdot \\frac{35{,}138 - 35}{35} \\approx 0{,}71\\text{ s}',
              explanation:
                'Em uma teleconsulta de 3 minutos, arredondar 35,138 fps para 35 fps desloca as janelas de avaliação em quase três quartos de ciclo cardíaco frente ao sensor de contato.',
            },
          },
          {
            heading: 'DeepPhys do zero vs. baseline clássico em LOSO rigoroso',
            paragraphs: [
              'Para testar se representações espaço-temporais aprendidas superam projeções analíticas sob movimento real, reimplementei a arquitetura DeepPhys (Chen & McDuff, ECCV 2018) diretamente a partir do artigo em PyTorch — rede dual-stream de aparência e movimento com atenção espacial, diferenças normalizadas de frames e loop de treino próprio sem pesos pré-treinados.',
              'Avaliada sob protocolo Leave-One-Subject-Out (LOSO) versionado em 56 sujeitos realizando tarefas de estresse com fala e movimentação (referência wrist-BVP), a DeepPhys ficou a 0,8 bpm do baseline clássico ajustado. Diante da sobreposição estatística entre sujeitos, reportei os dois modelos como estatisticamente inseparáveis em vez de reivindicar vitória artificial da rede neural.',
            ],
          },
          {
            heading: 'Contrato de produção e envelope explícito de recusa',
            paragraphs: [
              'O serviço validado foi publicado em contêiner FastAPI no GCP Cloud Run com pool assíncrono de jobs, contrato OpenAPI versionado com fixtures, cliente CLI e contrato estrito de checkpoint documentando shape de entrada, semântica de saída e hashes rastreáveis.',
              'Os erros foram estratificados por nível de movimento, iluminação facial e distância à câmera: quando um vídeo viola as faixas validadas de SNR, estabilidade de ROI ou luminância, a API recusa explicitamente emitir batimentos em vez de retornar um número confiante e incorreto em contexto clínico.',
            ],
          },
        ],
      },
      {
        slug: 'dermamnist-imbalance-study',
        diagramId: 'dermamnist',
        title: 'Classificação de lesões dermatoscópicas sob desbalanceamento severo de 58,7×',
        shortTitle: 'Desbalanceamento DermaMNIST 64×64',
        domain: 'Imagem médica · Metodologia experimental',
        accessLabel: 'Pesquisa aberta · MIT + Artigo LaTeX 10p',
        period: '2026',
        protocolSummary: 'n = 2.005 teste congelado · Bootstrap 1.000× IC 95%',
        headlineMetric: '75,8% recall melanoma · −87,6% FNs críticos',
        summary:
          'Comparação experimental controlada entre descritores clássicos de cor/textura (RGB/HSV/CIE Lab, LBP, HOG + LightGBM) e variantes da ResNet-18 no DermaMNIST 64×64, expondo como a acurácia global esconde 59,6% de melanomas perdidos.',
        specs: [
          { label: 'Dataset', value: 'DermaMNIST 64×64 (HAM10000)' },
          { label: 'Split oficial', value: '7.007 / 1.003 / 2.005', mono: true },
          { label: 'Razão de desbalanço', value: '58,66× (nv vs. df)', mono: true },
          { label: 'Balanced Acc', value: '0,6850 [0,644; 0,727]', mono: true },
          { label: 'Recall Melanoma', value: '0,7578 (+35,42 p.p.)', mono: true },
          { label: 'Inferência CPU', value: '6,06 ms / imagem', mono: true },
        ],
        links: [
          {
            label: 'Repositório no GitHub',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia',
            external: true,
          },
          {
            label: 'Artigo científico LaTeX (PDF, 10p)',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia/blob/main/latex/main.pdf',
            external: true,
          },
          {
            label: 'Reproduzir no Google Colab',
            href: 'https://colab.research.google.com/github/masteryogo/pesquisa-ia-dermatoscopia/blob/main/experimento_dermamnist.ipynb',
            external: true,
          },
        ],
        ablationTable: {
          caption:
            'Tabela 1 — Avaliação no conjunto de teste congelado (n = 2.005, seed = 42, CPU) com intervalos de confiança de 95% via bootstrap (1.000 reamostragens).',
          headers: [
            'Modelo',
            'Accuracy',
            'Balanced Acc (IC 95%)',
            'Macro-F1',
            'Macro AUC',
            'Recall Melanoma',
            'CPU (ms/img)',
          ],
          numericColumns: [1, 2, 3, 4, 5, 6],
          highlightRowIndex: 3,
          rows: [
            ['Dummy_Majority', '0,6688', '0,1429 [0,143; 0,143]', '0,1145', '0,5000', '0,0000', '0,00'],
            ['Classic_LGBM_Balanced', '0,7621', '0,5155 [0,477; 0,552]', '0,5200', '0,9327', '0,5561', '7,10'],
            ['ResNet18_Standard', '0,8125', '0,5933 [0,547; 0,636]', '0,6388', '0,9414', '0,4036', '5,86'],
            ['ResNet18_Weighted_Aug', '0,7327', '0,6850 [0,644; 0,727]', '0,5899', '0,9480', '0,7578', '6,06'],
          ],
          footnote:
            'Armadilha da acurácia global: a ResNet18_Standard obtém a maior acurácia (81,25%), mas deixa passar 133 dos 223 melanomas do teste.',
        },
        figures: [
          {
            src: '/figures/dermamnist/fig5_matrizes_confusao.png',
            alt: 'Matrizes de confusão normalizadas por linha comparando LightGBM Clássico, ResNet-18 Padrão e ResNet-18 Ponderada + Augmentation nas 7 classes dermatoscópicas',
            title: 'Matrizes de confusão normalizadas por linha (recall por classe no teste congelado, n = 2.005)',
            caption:
              'A ResNet-18 padrão confunde 47% dos melanomas (mel) com nevos benignos (nv). Com ponderação suavizada e augmentation sem jitter de matiz (hue = 0), o erro crítico mel → nv cai para 6%, elevando o recall de melanoma de 0,40 para 0,76, dermatofibroma (df) de 0,35 para 0,74 e lesões vasculares (vasc) de 0,72 para 0,86.',
          },
          {
            src: '/figures/dermamnist/fig7_analise_erros_visuais.png',
            alt: 'Inspeção qualitativa de modos de falha em 10 lesões dermatoscópicas 64x64 classificadas incorretamente com probabilidades preditas',
            title: 'Auditoria visual de modos de falha em imagens 64×64 (ResNet18_Weighted_Aug)',
            caption:
              'Linha superior: falsos negativos residuais de melanoma causados por crostas hemorrágicas mimetizando lesão vascular (p(vasc)=0,98), bordas hipopigmentadas de baixo contraste e oclusão por pelos em 64×64 pixels. Linha inferior: confusões de alta confiança entre ceratoses e carcinomas basocelulares morfologicamente sobrepostos.',
          },
        ],
        bibtex: `@software{matos2026dermamnist,
  author       = {Matos, Jo{\\~a}o Pedro and Soares, Helton and Magalh{\\~a}es, Jo{\\~a}o Guilherme and Alves, Izaque and Lima, Melchisedek and Henrique, Thalys},
  title        = {Classifica{\\c{c}}{\\~a}o de Les{\\~o}es Dermatosc{\\'o}picas em Baixa Resolu{\\c{c}}{\\~a}o sob Forte Desbalanceamento: Baselines Cl{\\'a}ssicos versus ResNet-18 no DermaMNIST},
  year         = {2026},
  month        = dec,
  version      = {1.0.0},
  organization = {UNINOVAFAPI},
  url          = {https://github.com/masteryogo/pesquisa-ia-dermatoscopia}
}`,
        sections: [
          {
            heading: 'Pergunta de pesquisa e a armadilha da acurácia global',
            paragraphs: [
              'Na classificação multiclasse de 7 lesões dermatoscópicas no DermaMNIST (64×64 derivado do HAM10000), nevos melanocíticos benignos (nv) compõem 66,95% da base enquanto dermatofibromas (df) representam 1,15% — desbalanceamento de 58,66× no treino. A entropia cruzada padrão premia o colapso na classe majoritária exibindo acurácia aparente elevada.',
              'Na prática, a ResNet-18 padrão atinge 81,25% de acurácia global no teste congelado (n = 2.005), porém detecta apenas 40,36% dos melanomas (90/223), rotulando 105 melanomas (47,1%) diretamente como nevo benigno — o erro mais grave possível em triagem dermatoscópica.',
            ],
          },
          {
            heading: 'Baseline clássico de domínio antes de redes neurais',
            paragraphs: [
              'Antes de treinar CNNs, construí um baseline explícito de engenharia de atributos combinando momentos de cor em múltiplos espaços (RGB, HSV e CIE Lab perceptual), contraste radial centro-borda da lesão, Local Binary Patterns (LBP) e Histogram of Oriented Gradients (HOG) com LightGBM balanceado.',
              'Esse baseline clássico alcançou 0,9327 de Macro ROC-AUC e superou a ResNet-18 padrão na sensibilidade ao melanoma (55,61% contra 40,36%) treinando em 91,1 s em CPU — provando que deep learning sem mitigação de desbalanceamento perde para atributos clássicos bem escolhidos na classe crítica.',
            ],
          },
          {
            heading: 'Augmentation fiel ao domínio dermatoscópico e perda ponderada suavizada',
            paragraphs: [
              'Para corrigir o viés majoritário sem adulterar cromóforos diagnósticos, a ResNet18_Weighted_Aug combina pesos inversos suavizados por classe com invariâncias geométricas e restrição estrita hue = 0. Alterações arbitrárias de matiz corrompem assinaturas de melanina e hemoglobina essenciais para separar melanomas e lesões vasculares de nevos.',
              'No teste congelado, a Balanced Accuracy subiu para 0,6850 [0,644; 0,727] — sem sobreposição de IC 95% frente à ResNet-18 padrão (0,5933) e ao LightGBM clássico (0,5155) — elevando o Macro AUC para 0,9480 e o Recall de Melanoma para 75,78%. Falsos negativos críticos mel → nv caíram de 105 para 13 casos (−87,6%).',
            ],
            equation: {
              label: 'Ponderação inversa suavizada por frequência de classe',
              latex: 'w_c = \\left( \\frac{N}{K \\cdot n_c} \\right)^{\\gamma}, \\quad \\gamma \\in (0, 1)',
              explanation:
                'O amortecimento exponencial evita explosão de gradiente nas classes raras (razão 58,7×) enquanto desloca a fronteira de decisão contra falsos negativos malignos.',
            },
          },
          {
            heading: 'Trade-off explícito precisão–sensibilidade e custo de inferência',
            paragraphs: [
              'Reportar ganho de recall omitindo o custo em precisão seria desonesto: elevar o recall de melanoma de 40,36% para 75,78% reduz a precisão em melanoma de 0,5921 para 0,4005 e o Macro-F1 de 0,6388 para 0,5899, ao passo que eleva a precisão da classe benigna nv para 96,49% — perfil coerente com triagem assistida de alta sensibilidade.',
              'Em CPU, a inferência ficou em 6,06 ms/imagem (contra 7,10 ms/imagem da extração manual de descritores + LightGBM), mantendo viabilidade em hardware modesto.',
            ],
          },
        ],
      },
      {
        slug: 'aktis-gaze-communication',
        diagramId: 'aktis',
        title: 'Aktis — Comunicação controlada pelo olhar em webcam comum para pacientes com ELA e AVC',
        shortTitle: 'Aktis rastreio ocular assistivo',
        domain: 'Visão em borda (Edge CV) · Óptica assistiva & IHC',
        accessLabel: 'Fundador & Eng. de Visão · P&D ativo',
        period: '2025 – Presente',
        protocolSummary: 'CPU de entrada (ONNX) · Geometria óptica 500–700 mm',
        headlineMetric: 'Zero hardware infravermelho · Alvos de 1,0°–1,5°',
        summary:
          'Rastreamento ocular em tempo real operando em webcams comuns sem iluminadores infravermelhos — integrando detecção YOLOv8-nano em ONNX Runtime, suavização temporal e interface dimensionada por ângulo visual e baixa luminância.',
        specs: [
          { label: 'Papel', value: 'Fundador & Engenheiro de Visão Computacional' },
          { label: 'Restrição óptica', value: 'Webcam RGB comum (sem IV)' },
          { label: 'Motor de inferência', value: 'YOLOv8-nano → ONNX Runtime', mono: true },
          { label: 'Distância nominal', value: '500–700 mm da tela', mono: true },
          { label: 'Tamanho angular', value: '1,0°–1,5° de ângulo visual', mono: true },
          { label: 'Acionamento', value: 'Filtro temporal + seleção por dwell' },
        ],
        links: [
          { label: 'Contato para demonstração técnica / clínica', href: 'mailto:matosjoaopedro.jp@gmail.com', external: true },
        ],
        sections: [
          {
            heading: 'Barreira de hardware na comunicação alternativa e aumentativa (CAA)',
            paragraphs: [
              'Sistemas comerciais de comunicação pelo olhar para pessoas com esclerose lateral amiotrófica (ELA) ou sequelas severas de AVC dependem de barras dedicadas de luz infravermelha próxima (NIR) de custo proibitivo no Brasil. Webcams integradas a notebooks populares são acessíveis, mas impõem baixa resolução na região periocular, iluminação doméstica variável e orçamento estrito de CPU.',
              'O Aktis trata óptica de captura, inferência em borda e radiometria da interface como um único sistema físico acoplado.',
            ],
          },
          {
            heading: 'Pilha de detecção em borda e regressão temporal do olhar',
            paragraphs: [
              'Um detector facial e ocular YOLOv8-nano é exportado para ONNX Runtime garantindo execução determinística em notebooks de entrada sem GPU dedicada. Os landmarks oculares alimentam um regressor geométrico de olhar combinado a filtragem passa-baixa temporal para conter micro-oscilações durante a fixação.',
              'A confirmação de teclas utiliza seleção por tempo de permanência (dwell-time) calibrada para evitar disparos acidentais durante sacadas oculares rápidas.',
            ],
          },
          {
            heading: 'Interface especificada por restrições ópticas medidas, não gosto subjetivo',
            paragraphs: [
              'Em estimação monocular RGB sem reflexo corneano infravermelho, a cor da tela afeta diretamente a relação sinal-ruído da câmera: interfaces claras lavam o rosto do paciente em luz difusa, forçando a autoexposição da webcam a comprimir o contraste entre esclera e íris.',
              'Por isso, o Aktis adota uma paleta de baixa luminância medida para não degradar a captura facial e dimensiona todos os alvos interativos por subtensão angular — entre 1,0° e 1,5° de ângulo visual a 500–700 mm de distância — compatibilizando a interface à dispersão angular real do regressor.',
            ],
            equation: {
              label: 'Largura física mínima do alvo a partir da resolução angular',
              latex: 'W_{\\text{min}}(d, \\theta) = 2 d \\tan\\!\\left(\\frac{\\theta}{2}\\right) \\;\\xrightarrow{d=600\\text{ mm},\\; \\theta=1{,}25^\\circ}\\; 13{,}1\\text{ mm}',
              explanation:
                'Especificar alvos em graus visuais amarra a ergonomia de seleção diretamente ao erro angular medido da webcam.',
            },
          },
        ],
      },
      {
        slug: 'pocketllm-constrained-inference',
        diagramId: 'pocketllm',
        title: 'PocketLLM — Runtime local anti-swap e roteador híbrido para máquinas de 4–8 GB de RAM',
        shortTitle: 'PocketLLM runtime anti-swap',
        domain: 'Sistemas de inferência · Borda restrita em memória',
        accessLabel: 'Open source · Python, llama.cpp, Tauri v2',
        period: '2026',
        protocolSummary: 'Profiler SIMD/VRAM · Quantização de KV cache Q8_0 / Q4_0',
        headlineMetric: 'Orçamento zero-swap em 4–8 GB RAM · OpenAI-compatible',
        summary:
          'Daemon local de inferência e roteador híbrido nuvem/borda que inspeciona RAM livre, instruções AVX2/AVX-512 e GPU/iGPU para escolher modelos GGUF seguros, limitar janela de contexto e quantizar KV cache antes de ocorrer paginação em disco.',
        specs: [
          { label: 'Hardware-alvo', value: 'PCs modestos (4–8 GB RAM+)' },
          { label: 'Núcleo de execução', value: 'FastAPI + llama-server nativo', mono: true },
          { label: 'Aceleração', value: 'CPU (AVX2/512), Vulkan, CUDA, Metal' },
          { label: 'Controle de memória', value: 'KV cache Q8_0/Q4_0 + trava de ctx', mono: true },
          { label: 'RAG local', value: 'SQLite FTS5 (BM25) · zero PyTorch' },
          { label: 'Clientes', value: 'TUI Typer/Rich + Desktop Tauri v2' },
        ],
        links: [
          {
            label: 'Perfil GitHub',
            href: 'https://github.com/masteryogo',
            external: true,
          },
        ],
        sections: [
          {
            heading: 'Por que empacotadores comuns de LLM travam máquinas de 4–8 GB',
            paragraphs: [
              'Ferramentas locais costumam permitir carregar um modelo 7B Q4 em notebooks de 8 GB com contexto padrão de 8k–32k e KV cache em FP16. Assim que a conversa cresce, a memória residente ultrapassa a RAM física livre, acionando swap em disco e derrubando a geração em mais de uma ordem de grandeza.',
              'O PocketLLM elimina a sobrecarga de Docker e trata alocação de memória como controle estático de admissão antes de subir o processo nativo.',
            ],
          },
          {
            heading: 'Controle de admissão sensível ao hardware e quantização de KV cache',
            paragraphs: [
              'O inspetor de hardware mede RAM livre real, extensões vetoriais de CPU (AVX2, AVX-512) e GPUs dedicadas ou integradas (Vulkan, CUDA, Metal). A partir de um catálogo curado de pesos GGUF (1B a 32B+), seleciona o maior modelo seguro sem swap, trava o ctx_size e ativa Flash Attention com KV cache quantizado em Q8_0 ou Q4_0.',
              'Para oferecer RAG local sem carregar PyTorch na memória, a indexação textual usa SQLite FTS5 (BM25 com tratamento de acentuação) combinada a embeddings opcionais servidos pelo próprio binário do llama-server.',
            ],
            equation: {
              label: 'Restrição de admissão em memória física residente',
              latex: 'M_{\\text{pesos}} + 2 L \\cdot n_{\\text{ctx}} \\cdot d_{\\text{kv}} \\cdot b_{\\text{kv}} + M_{\\text{compute}} \\le M_{\\text{disp}} - M_{\\text{SO}}',
              explanation:
                'Travar n_ctx e os bytes por elemento do cache b_kv (Q8_0 / Q4_0) impede o colapso por paginação conforme os turnos acumulam contexto.',
            },
          },
          {
            heading: 'Roteamento híbrido determinístico e telemetria de proveniência',
            paragraphs: [
              'Sob uma API compatível com OpenAI (/v1), o roteador opera em modo estritamente offline (local), rotação entre provedores gratuitos (Groq, Gemini, OpenRouter) em caso de erro 429 e fallback transparente para o motor local.',
              'Toda resposta explicita qual motor respondeu via headers X-PocketLLM-* e sinaliza saturação da janela de contexto no terminal (alerta em 70% e 90%) antes que o início da conversa seja truncado silenciosamente.',
            ],
          },
        ],
      },
    ],
    writing: [
      {
        slug: 'dermamnist-scientific-report',
        kind: 'Artigo científico · 10 páginas (LaTeX)',
        year: '2026',
        title:
          'Classificação de lesões dermatoscópicas sob forte desbalanceamento (DermaMNIST 64×64): baselines clássicos vs. ResNet-18 com mitigação de classe',
        venueOrContext: 'UNINOVAFAPI · Ciência da Computação · Código aberto, BibTeX & Colab',
        summary:
          'Estudo experimental completo com intervalos de confiança via bootstrap (1.000×), matrizes de confusão normalizadas e análise de data augmentation fiel aos cromóforos dermatoscópicos.',
        readRoute: '/cases/dermamnist-imbalance-study',
        links: [
          {
            label: 'Ler PDF (GitHub)',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia/blob/main/latex/main.pdf',
            external: true,
          },
          {
            label: 'Abrir notebook no Colab',
            href: 'https://colab.research.google.com/github/masteryogo/pesquisa-ia-dermatoscopia/blob/main/experimento_dermamnist.ipynb',
            external: true,
          },
          {
            label: 'Repositório & CITATION.cff',
            href: 'https://github.com/masteryogo/pesquisa-ia-dermatoscopia',
            external: true,
          },
        ],
        bibtex: `@software{matos2026dermamnist,
  author       = {Matos, Jo{\\~a}o Pedro and Soares, Helton and Magalh{\\~a}es, Jo{\\~a}o Guilherme and Alves, Izaque and Lima, Melchisedek and Henrique, Thalys},
  title        = {Classifica{\\c{c}}{\\~a}o de Les{\\~o}es Dermatosc{\\'o}picas em Baixa Resolu{\\c{c}}{\\~a}o sob Forte Desbalanceamento: Baselines Cl{\\'a}ssicos versus ResNet-18 no DermaMNIST},
  year         = {2026},
  month        = dec,
  version      = {1.0.0},
  organization = {UNINOVAFAPI},
  url          = {https://github.com/masteryogo/pesquisa-ia-dermatoscopia}
}`,
      },
      {
        slug: 'video-timing-and-label-drift',
        kind: 'Nota técnica · Metrologia de vídeo',
        year: '2026',
        title:
          'Taxas de quadros fracionárias (35,138 fps), relógios de referência irregulares e deriva silenciosa de rótulos em vídeo fisiológico',
        venueOrContext: 'Nota de engenharia a partir de pipeline rPPG em 98 sujeitos',
        summary:
          'Como auditar metadados de container e reamostragem do oxímetro derrubou o MAE de 3,76 para 1,77 bpm antes de alterar qualquer peso de modelo.',
        readRoute: '/notes/video-timing-and-label-drift',
        links: [],
        bibtex: `@misc{matos2026videodrift,
  author       = {Matos, Jo{\\~a}o Pedro de Oliveira},
  title        = {Taxas de Quadros Fracion{\\'a}rias (35,138 fps), Rel{\\'o}gios de Refer{\\^e}ncia Irregulares e Deriva Silenciosa de R{\\'o}tulos em V{\\'i}deo Fisiol{\\'o}gico},
  year         = {2026},
  howpublished = {Technical Note},
  url          = {https://masteryogo.github.io/portfolio/notes/video-timing-and-label-drift}
}`,
        fullNote: {
          readingTime: '4 min de leitura',
          abstract:
            'Em aprendizado de máquina sobre vídeo contínuo, a supervisão frequentemente vem de sensores fisiológicos amostrados em um relógio independente. Quando o FPS do container é arredondado para inteiro ou o sinal de contato perde amostras silenciosamente, o benchmark passa a medir dessincronia de relógio em vez de erro visual.',
          sections: [
            {
              heading: '1. O sintoma: variância alta que ajuste de modelo não resolve',
              paragraphs: [
                'Ao avaliar extratores ópticos não supervisionados (Green, CHROM e POS) em 42 sujeitos do UBFC-rPPG, o erro inicial estacionou em 3,76 bpm de MAE, com apenas 63% das janelas a até 3 bpm do oxímetro de contato.',
                'Os espectros ópticos mostravam harmônicos cardíacos limpos, mas a frequência estimada divergia sistematicamente da referência na metade final dos vídeos em 11 dos 42 sujeitos.',
              ],
            },
            {
              heading: '2. Dois defeitos temporais disfarçados de erro algorítmico',
              paragraphs: [
                'Primeiro, os arquivos de referência de contato eram tratados como uniformemente amostrados; inspecionar os intervalos Δt revelou saltos irregulares de timestamp em 11 sujeitos que comprimiam a linha do tempo no janelamento por índice.',
                'Segundo, leitores padrão frequentemente truncam a taxa nominal do vídeo para inteiro (35 fps). A leitura exata da base temporal do container revelou taxas reais como 35,138 fps: em um clipe de 180 segundos (6.325 quadros), assumir 35,000 fps acumula ~0,71 s de deriva — suficiente para desalinhar janelas deslizantes e alvos sensíveis à fase.',
              ],
              bullets: [
                'Calcular o instante de cada frame pelos presentation timestamps (PTS) do stream, nunca por indice_frame / round(fps).',
                'Auditar contagem de quadros frente à duração do container e rejeitar vídeos de taxa variável com quedas não registradas.',
                'Exigir codecs intra-frame ou alto bitrate antes de extrair micro-sinais ópticos (~1% de variação de intensidade).',
              ],
            },
            {
              heading: '3. Impacto quantitativo direto',
              paragraphs: [
                'Apenas corrigir a reamostragem do ground truth e o FPS fracionário — sem tocar na projeção matemática de POS ou CHROM — reduziu o MAE de 3,76 para 1,77 ± 1,86 bpm e elevou a concordância em ±3 bpm de 63% para 88% (limites de Bland–Altman de [−7,8; +5,7] bpm).',
                'Treinar uma rede neural antes dessa auditoria teria ensinado o modelo a compensar artefatos de relógio do dataset ou mascarado falhas graves em produção.',
              ],
            },
          ],
        },
      },
      {
        slug: 'when-classical-matches-deep',
        kind: 'Nota técnica · Higiene experimental',
        year: '2026',
        title:
          'Reportando empates estatísticos: quando uma CNN treinada do zero fica a 0,8 bpm do baseline clássico em LOSO',
        venueOrContext: 'Nota metodológica sobre avaliação disjunta por sujeito',
        summary:
          'Por que splits Leave-One-Subject-Out (LOSO) sob estresse eliminam ganhos ilusórios de splits por janela, e por que reportar inseparabilidade fortalece decisões de engenharia.',
        readRoute: '/notes/when-classical-matches-deep',
        links: [],
        bibtex: `@misc{matos2026losoties,
  author       = {Matos, Jo{\\~a}o Pedro de Oliveira},
  title        = {Reportando Empates Estat{\\'i}sticos: Quando uma CNN Treinada do Zero Fica a 0,8 bpm do Baseline Cl{\\'a}ssico em LOSO},
  year         = {2026},
  howpublished = {Technical Note},
  url          = {https://masteryogo.github.io/portfolio/notes/when-classical-matches-deep}
}`,
        fullNote: {
          readingTime: '4 min de leitura',
          abstract:
            'Benchmarks de visão computacional frequentemente comparam uma arquitetura neural exaustivamente ajustada contra um baseline clássico negligenciado — ou avaliam vídeo contínuo em splits aleatórios de janelas onde o mesmo indivíduo aparece no treino e no teste.',
          sections: [
            {
              heading: '1. Por que splits aleatórios de janelas vazam identidade e iluminação',
              paragraphs: [
                'Em vídeo facial e imagem clínica, janelas vizinhas compartilham tom de pele, espectro da lâmpada, ruído do sensor e anatomia vascular. Em um split aleatório 80/20 de janelas, redes de alta capacidade memorizam atalhos do indivíduo que colapsam diante de um paciente inédito.',
                'Para medir generalização real sob condições clínicas severas (fala, rotação de cabeça e referência BVP de pulso), fixamos 56 folds versionados em Leave-One-Subject-Out (LOSO).',
              ],
            },
            {
              heading: '2. Simetria de esforço entre baseline clássico e rede profunda',
              paragraphs: [
                'Reimplementei a DeepPhys (Chen & McDuff, ECCV 2018) do zero em PyTorch e a comparei contra um pipeline não supervisionado igualmente bem engenheirado (segmentação multi-ROI YOLOv8 + MediaPipe, filtro de estabilidade espacial e projeção CHROM/POS calibrada).',
                'Nos 56 sujeitos sob estresse, a DeepPhys terminou a 0,8 bpm do pipeline clássico, com intervalos de confiança sobrepostos entre sujeitos. Em vez de selecionar subconjuntos favoráveis, o relatório registrou ambos como estatisticamente inseparáveis.',
              ],
            },
            {
              heading: '3. Consequência direta em produção',
              paragraphs: [
                'Saber exatamente quando um estimador óptico analítico empata com uma CNN dual-stream guia a arquitetura de produção: métodos analíticos oferecem modos de falha interpretáveis, custo de CPU mínimo e verificação cruzada imediata dentro do envelope operacional validado.',
              ],
            },
          ],
        },
      },
    ],
    ecosystem: [
      {
        domain: 'Visão computacional & sinais temporais',
        focus: 'Higiene de ingestão de vídeo, rastreio multi-ROI, projeção espectral/óptica e detecção em borda.',
        tools: [
          'PyTorch',
          'OpenCV',
          'YOLOv8',
          'MediaPipe',
          'ONNX Runtime',
          'rPPG (Green / CHROM / POS / DeepPhys)',
          'LBP / HOG / CIE Lab',
          'Auditoria de PTS & codecs',
        ],
      },
      {
        domain: 'ML experimental & validação estatística',
        focus: 'Splits sem vazamento, baselines clássicos obrigatórios, intervalos não-paramétricos e calibração.',
        tools: [
          'Leave-One-Subject-Out (LOSO)',
          'Splits disjuntos por paciente',
          'Bootstrap IC 95%',
          'Análise de Bland–Altman',
          'LightGBM / Scikit-learn',
          'Mitigação de desbalanceamento',
          'Recusa fora do envelope operacional',
        ],
      },
      {
        domain: 'Sistemas de inferência & produção',
        focus: 'Serving reprodutível, runtimes locais limitados em RAM e APIs assíncronas.',
        tools: [
          'Python',
          'FastAPI',
          'Docker',
          'GCP Cloud Run',
          'llama.cpp / GGUF / KV quantizado',
          'PostgreSQL & SQLite FTS5',
          'RabbitMQ / Celery',
          'Git & Linux',
        ],
      },
      {
        domain: 'Interfaces & ferramental de engenharia',
        focus: 'Aplicações desktop leves, ferramentas de terminal e fluxos MCP.',
        tools: ['TypeScript', 'React', 'Tauri v2', 'Electron', 'Go (MCP & TUI)', 'LangGraph'],
      },
    ],
    experience: [
      {
        role: 'Engenheiro de IA / Visão Computacional',
        organization: 'MedSafe',
        location: 'Teresina, Brasil (Remoto)',
        period: 'Ago 2026 – Presente',
        summary:
          'Responsável ponta a ponta pela pesquisa e engenharia de produção em fotopletismografia remota (rPPG), da ingestão de vídeo bruto ao deploy no Cloud Run.',
        highlights: [
          'Reimplementação da DeepPhys (ECCV 2018) do zero em PyTorch e avaliação honesta contra pipelines próprios Green/CHROM/POS em 98 sujeitos e 56 folds LOSO versionados.',
          'Auditoria de timestamps irregulares de referência e FPS fracionário de container (35,138 fps), reduzindo o MAE no UBFC-rPPG de 3,76 para 1,77 ± 1,86 bpm (88% ≤ 3 bpm).',
          'Deploy de serviço FastAPI assíncrono em GCP Cloud Run com contrato rastreável de checkpoint e recusa explícita fora das condições validadas.',
        ],
      },
      {
        role: 'Fundador & Engenheiro de Visão Computacional',
        organization: 'Aktis (Projeto de Tecnologia Assistiva)',
        location: 'Teresina, Brasil',
        period: '2025 – Presente',
        summary:
          'Desenvolvimento de comunicação controlada pelo olhar em webcam comum para pacientes com ELA e AVC, sem hardware infravermelho.',
        highlights: [
          'Exportação de detector periocular YOLOv8-nano para ONNX Runtime com regressão de olhar por landmarks e seleção por dwell em notebooks de entrada.',
          'Especificação óptica de alvos em graus visuais (1,0°–1,5° a 500–700 mm) e paleta de baixa luminância para preservar a exposição da captura facial.',
        ],
      },
      {
        role: 'Engenheiro de Software',
        organization: 'Soma Mais',
        location: 'Teresina, Brasil',
        period: 'Mai 2026 – Ago 2026',
        summary:
          'Desenvolvimento de serviços backend assíncronos em Python/FastAPI e NestJS com PostgreSQL, Docker e RabbitMQ, além de integração de fluxos com LLMs e LangGraph.',
      },
      {
        role: 'Estagiário de Engenharia de Sistemas & TI',
        organization: 'Bright Bee School',
        location: 'Teresina, Brasil',
        period: 'Mai 2025 – Mai 2026',
        summary:
          'Construção de sistemas internos em React e FastAPI, workers assíncronos com Celery/RabbitMQ, extração em SQL Server e ambientes Docker multi-container.',
      },
    ],
    education: [
      {
        role: 'Bacharelado em Ciência da Computação',
        organization: 'UNINOVAFAPI',
        location: 'Teresina, Brasil',
        period: '2025 – 2029',
        summary:
          'Foco em pesquisa aplicada em visão computacional, benchmarks empíricos entre métodos clássicos e redes profundas e análise de imagens médicas.',
      },
    ],
    openSource: [
      {
        name: 'ideatree (@masteryogo/ideatree)',
        summary:
          'Motor de ideação estruturada em árvore escrito em Go, unindo servidor MCP para agentes de código e TUI em modo Watch sobre um único grafo .ideas/tree.json com compilação direta para SPEC.md.',
        stack: 'Go · Model Context Protocol (MCP) · Terminal UI · Binários nativos via npm',
        links: [
          { label: 'GitHub', href: 'https://github.com/masteryogo/ideatree', external: true },
          { label: 'Pacote npm', href: 'https://www.npmjs.com/package/@masteryogo/ideatree', external: true },
        ],
      },
    ],
  },
};
