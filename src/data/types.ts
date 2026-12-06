export type Locale = 'en' | 'pt';

export type DiagramId = 'rppg' | 'dermamnist' | 'aktis' | 'pocketllm';

export interface ExternalLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SpecItem {
  label: string;
  value: string;
  mono?: boolean;
}

export interface AblationTable {
  caption: string;
  headers: string[];
  numericColumns?: number[];
  highlightRowIndex?: number;
  rows: string[][];
  footnote?: string;
}

export interface EquationBlock {
  label: string;
  latex: string;
  explanation: string;
}

export interface ResearchFigure {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface CaseSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  equation?: EquationBlock;
}

export interface CaseStudy {
  slug: string;
  diagramId: DiagramId;
  title: string;
  shortTitle: string;
  domain: string;
  accessLabel: string;
  period: string;
  protocolSummary: string;
  headlineMetric: string;
  summary: string;
  specs: SpecItem[];
  links: ExternalLink[];
  ablationTable?: AblationTable;
  figures?: ResearchFigure[];
  bibtex?: string;
  sections: CaseSection[];
}

export interface PublicationAndNote {
  slug: string;
  kind: string;
  year: string;
  title: string;
  venueOrContext: string;
  summary: string;
  readRoute?: string;
  links: ExternalLink[];
  bibtex?: string;
  fullNote?: {
    readingTime: string;
    abstract: string;
    sections: CaseSection[];
  };
}

export interface EcosystemGroup {
  domain: string;
  focus: string;
  tools: string[];
}

export interface TrajectoryEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights?: string[];
}

export interface OpenSourceHighlight {
  name: string;
  summary: string;
  stack: string;
  links: ExternalLink[];
}

export interface PortfolioContent {
  ui: {
    navCases: string;
    navWriting: string;
    navTrajectory: string;
    navContact: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    backToIndex: string;
    caseLedgerHeading: string;
    caseLedgerSub: string;
    colStudy: string;
    colProtocol: string;
    colFinding: string;
    writingHeading: string;
    writingSub: string;
    ecosystemHeading: string;
    ecosystemSub: string;
    trajectoryHeading: string;
    educationHeading: string;
    openSourceHeading: string;
    contactHeading: string;
    contactBody: string;
    specRailHeading: string;
    tocHeading: string;
    figuresHeading: string;
    citeHeading: string;
    copyBibtex: string;
    copiedBibtex: string;
    toggleBibtex: string;
    openFullRes: string;
    readReport: string;
    readNote: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  profile: {
    name: string;
    fullName: string;
    roleLine: string;
    location: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    scholarUrl?: string;
    orcidUrl?: string;
    lattesUrl?: string;
    cvPath: string;
    heroHeadline: string;
    heroBody: string;
  };
  cases: CaseStudy[];
  writing: PublicationAndNote[];
  ecosystem: EcosystemGroup[];
  experience: TrajectoryEntry[];
  education: TrajectoryEntry[];
  openSource: OpenSourceHighlight[];
}
