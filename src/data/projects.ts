export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  status: 'placeholder' | 'published' | 'implemented' | 'built' | 'released';
  role: string;
  problem: string;
  approach: string;
  learnings: string;
  stack: string[];
  repositoryUrl: string;
  demoUrl: string;
  releaseUrl?: string;
  version?: string;
  license?: string;
};

/**
 * Mark a project as a placeholder only when it is intentionally presented as unfinished.
 * Public repository and demo links are optional and should only be added when supplied.
 */
export const projects: Project[] = [
  {
    slug: 'materials', number: '01', title: 'Materials',
    category: 'ANDROID APPLICATION',
    summary: 'A Kotlin and Firebase Android application for academic materials, with separate student and staff workflows, secure login, app security, and staff-managed uploads.',
    status: 'built',
    role: 'Android application developer · personally implemented secure login, app security, and academic-material uploads.',
    problem: 'Academic resources can be distributed across different communication channels, making it harder for students to find current materials and for staff to manage distribution consistently.',
    approach: 'Built with Kotlin and Firebase, Materials provides separate student and staff workflows. Ebirone personally implemented secure login, app security, and academic-material uploads. Specific Firebase services and file-handling details still need source review.',
    learnings: 'Implementation details, technical decisions, and development challenges can be documented accurately after reviewing the Android project source.',
    stack: ['Kotlin', 'Firebase', 'Android', 'Education Technology'], repositoryUrl: '', demoUrl: '',
  },
  {
    slug: 'redactai', number: '02', title: 'RedactAI',
    category: 'DOCUMENT PRIVACY / OPEN-SOURCE SOFTWARE',
    summary: "An open-source, local-first PDF redaction platform designed to detect, review and remove sensitive information from documents while keeping document processing on the user's computer.",
    status: 'released',
    role: 'Open-source software · initial public release v0.1.0.',
    problem: 'PDFs can contain sensitive information that should be identified, reviewed, and removed before a document is shared. RedactAI provides a local workflow for that process.',
    approach: 'The installed application scans supported PDF content locally, presents detections for review, accepts manual redaction regions, and verifies the exported PDF before offering it for download.',
    learnings: 'The release documentation describes the product workflow, local processing model, export checks, and platform limitations. No unverified performance or security outcome is claimed here.',
    stack: ['Python', 'FastAPI', 'PyMuPDF Lite', 'NLP', 'OCR'],
    repositoryUrl: 'https://github.com/Ebirone06/redactai-app',
    demoUrl: 'https://ebirone06.github.io/redactai-website/',
    releaseUrl: 'https://github.com/Ebirone06/redactai-app/releases/tag/v0.1.0',
    version: 'v0.1.0',
    license: 'GNU AGPL v3.0 only',
  },
];
