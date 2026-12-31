import {
  ArrowLeft, ArrowUpRight, BookOpenCheck, Check, CircleAlert, Download,
  FileCheck2, FileLock2, FileText, Fingerprint, Globe2, GitBranch,
  ScanSearch, ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { redactAiRelease, type Project } from '../data/projects';
import { Reveal } from '../components/Reveal';

const capabilities = [
  { title: 'Supported information detection', icon: ScanSearch, copy: 'Choose among 18 industry profiles and 19 categories, then combine supported rules and detection options.' },
  { title: 'Review each finding', icon: BookOpenCheck, copy: 'Inspect masked detections, review page context, and accept or reject individual suggestions.' },
  { title: 'Manual redaction regions', icon: FileLock2, copy: 'Add or adjust regions directly on a page alongside automated findings.' },
  { title: 'Optional local OCR', icon: FileText, copy: 'English OCR can inspect text in raster pages and embedded images when local Tesseract data is available.' },
  { title: 'Export verification', icon: FileCheck2, copy: 'The application reopens its export and checks accepted targets and selected structure removals before offering it.' },
  { title: 'Optional audit report', icon: ShieldCheck, copy: 'Download a JSON report with processing counts, warnings, verification results, and SHA-256 hashes.' },
];

const workflow = [
  { title: 'Choose scope', copy: 'Select profiles, categories, and supported detection rules.' },
  { title: 'Scan locally', copy: 'Process the selected PDF in the installed application on the local computer.' },
  { title: 'Review and redact', copy: 'Accept or reject detections and add manual page regions.' },
  { title: 'Verify and export', copy: 'Check the generated PDF, then save the verified document and optional report.' },
];

const limitations = [
  'Linux x86-64 with Python 3.12 is the verified platform; Windows and macOS are unverified.',
  'The Linux distribution is a source ZIP archive. Native installers are not available.',
  'The release archive is unsigned; the release provides a separate SHA-256 checksum for integrity checking.',
  'English OCR is optional and requires local Tesseract language data. Detection and OCR have documented coverage limits.',
  'Review automatic detections and the final export before sharing. Some PDF structures may prevent verified export.',
];

export function RedactAICaseStudy({ project }: { project: Project }) {
  return (
    <main className="project-detail section-wrap redactai-detail">
      <div className="detail-top-nav"><Link to="/#work" className="back-link"><ArrowLeft size={15} /> Back to selected work</Link><span className="detail-index">CASE STUDY / {project.number}</span></div>

      <Reveal className="redactai-hero">
        <div className="redactai-hero-copy">
          <p className="eyebrow"><span>{project.number}</span> / DOCUMENT PRIVACY · OPEN SOURCE</p>
          <h1>RedactAI<span>.</span></h1>
          <p className="redactai-tagline">Your documents. Your device. Your control.</p>
          <p className="detail-lede">{project.summary}</p>
          <div className="redactai-meta">
            <span><small>RELEASE</small>{project.version}</span>
            <span><small>LICENSE</small>{project.license}</span>
            <span><small>VERIFIED PLATFORM</small>Linux x86-64 · Python 3.12</span>
          </div>
          <div className="redactai-status"><Check size={14} /> Released · Open Source</div>
          <div className="redactai-actions">
            <a className="button button-light" href={project.demoUrl} target="_blank" rel="noreferrer">Visit official website <Globe2 size={15} /></a>
            <a className="text-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">View source code <GitBranch size={15} /></a>
            <a className="text-link" href={project.releaseUrl} target="_blank" rel="noreferrer">View GitHub release <Download size={15} /></a>
          </div>
        </div>
        <div className="redactai-visual" role="img" aria-label="Concept illustration: the RedactAI website links to a local PDF review and redaction workflow">
          <div className="redactai-visual-grid" />
          <div className="redactai-visual-site"><Globe2 size={16} /><span>PRODUCT WEBSITE</span><small>Information &amp; release link</small></div>
          <div className="redactai-visual-connector" />
          <div className="redactai-visual-local"><FileText size={23} /><div><strong>LOCAL WORKSPACE</strong><small>Scan · review · redact</small></div><ShieldCheck size={20} /></div>
          <div className="redactai-visual-redactions"><span /><span /><span /></div>
          <span className="redactai-visual-caption">CONCEPT DIAGRAM · PDF PROCESSING STAYS LOCAL</span>
        </div>
      </Reveal>

      <section className="redactai-case-section redactai-problem-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>01</span> / THE PROBLEM</p><h2>Sensitive details can remain<br /><span>inside a shared PDF.</span></h2></Reveal>
        <Reveal className="redactai-section-copy"><p>Before a PDF is shared, a reviewer may need to find sensitive information, choose what to remove, and check that the result no longer exposes the selected content.</p><p>RedactAI brings scanning, human review, redaction, and export checks into a local-first workflow. Its public website provides product information and release links; document processing runs in the installed application on the user’s computer.</p></Reveal>
      </section>

      <section className="redactai-case-section redactai-capabilities-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>02</span> / CORE CAPABILITIES</p><h2>Find, review<br /><span>and verify.</span></h2><p className="redactai-section-note">Detection combines pattern matching and natural language processing with optional English OCR and human review.</p></Reveal>
        <div className="redactai-capability-grid">
          {capabilities.map(({ title, icon: Icon, copy }, index) => <Reveal key={title} delay={index * 55}><article className="redactai-capability-card"><span className="redactai-capability-icon"><Icon size={18} /></span><span className="redactai-capability-number">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article></Reveal>)}
        </div>
      </section>

      <section className="redactai-case-section redactai-technology-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>03</span> / TECHNOLOGY</p><h2>Python application.<br /><span>PDF-focused tooling.</span></h2></Reveal>
        <Reveal className="redactai-technology-card"><div className="redactai-tech-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><p>The source lists FastAPI, PyMuPDF Lite 2.2, and spaCy. PyMuPDF provides PDF and OCR APIs; English OCR is optional and uses local Tesseract language data. The release audit reports MuPDF 1.28.6 in the PyMuPDF Lite wheel.</p><div className="redactai-tech-foot"><span>APPLICATION SOURCE</span><span>PYTHON 3.12 VERIFIED TARGET</span></div></Reveal>
      </section>

      <section className="redactai-case-section redactai-architecture-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>04</span> / SYSTEM ARCHITECTURE</p><h2>The site distributes.<br /><span>The local app processes.</span></h2></Reveal>
        <Reveal className="redactai-architecture-card">
          <div className="redactai-distribution-flow"><div><Globe2 size={18} /><strong>Public product website</strong><small>Product information</small></div><span /><div><GitBranch size={18} /><strong>GitHub release</strong><small>Source ZIP + checksum</small></div><span /><div><Download size={18} /><strong>Local installation</strong><small>Dependencies set up on device</small></div></div>
          <div className="redactai-local-boundary"><div className="redactai-local-label"><ShieldCheck size={15} /> INSTALLED APPLICATION · LOCAL COMPUTER</div><div className="redactai-processing-flow">{['PDF workspace', 'Detection', 'Review & redact', 'Verification', 'PDF + audit report'].map((step, index) => <div className="redactai-flow-step" key={step}><span>0{index + 1}</span><strong>{step}</strong></div>)}</div></div>
          <p className="redactai-architecture-note">The product website is separate from the installed application. The release documentation says document content is processed locally and is not sent to external services. Installation does download dependencies and optional language data.</p>
        </Reveal>
      </section>

      <section className="redactai-case-section redactai-workflow-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>05</span> / DOCUMENT WORKFLOW</p><h2>From selected PDF<br /><span>to checked export.</span></h2></Reveal>
        <Reveal className="redactai-workflow-list"><p className="redactai-diagram-note"><Fingerprint size={15} /> User review remains part of the process.</p>{workflow.map((step, index) => <div className="redactai-workflow-step" key={step.title}><span className="redactai-step-number">0{index + 1}</span><span className="redactai-step-icon">{index === 0 ? <ScanSearch size={17} /> : index === 1 ? <FileText size={17} /> : index === 2 ? <FileLock2 size={17} /> : <FileCheck2 size={17} />}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></div>)}</Reveal>
      </section>

      <section className="redactai-case-section redactai-privacy-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>06</span> / SECURITY &amp; PRIVACY</p><h2>Local processing<br /><span>with stated boundaries.</span></h2></Reveal>
        <Reveal className="redactai-privacy-card"><div className="redactai-privacy-intro"><ShieldCheck size={19} /><div><strong>Documented local-first design</strong><p>The release documentation describes a loopback application that keeps document work on the local computer.</p></div></div><ul><li>Document bytes are not sent to external services during processing, according to the README.</li><li>Review results use a bounded in-memory cache; inactive jobs expire after 30 minutes and may be evicted sooner.</li><li>Uploads are limited to 32 MiB and 500 pages.</li><li>The local single-computer setup is distinct from a shared hosted deployment, which the documentation says needs additional controls.</li></ul><p>These are release-documentation statements, not an independent security certification or a guarantee that all sensitive information will be found.</p></Reveal>
      </section>

      <section className="redactai-case-section redactai-engineering-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>07</span> / ENGINEERING CONSIDERATIONS</p><h2>PDF redaction needs<br /><span>more than a black box.</span></h2></Reveal>
        <Reveal className="redactai-engineering-copy"><p>The documented export path applies PDF redaction, writes a complete rewritten file, reopens the result, and checks accepted page regions and selected structure removals. The application can block an export when verification fails.</p><p>The README also documents areas that may need separate review, including signatures, forms, hidden values, inactive layers, embedded files, cropped content, and prior revisions. It does not claim to detect every sensitive item or every PDF structure.</p></Reveal>
      </section>

      <section className="redactai-case-section redactai-validation-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>08</span> / TESTING &amp; VALIDATION</p><h2>Release checks<br /><span>with documented scope.</span></h2></Reveal>
        <Reveal className="redactai-validation-card"><div className="redactai-validation-top"><span className="redactai-capability-icon"><Check size={18} /></span><div><strong>{project.version} release documentation</strong><p>Automated pytest instructions, package verification, and a synthetic-PDF smoke-test workflow are documented.</p></div></div><div className="redactai-validation-facts"><span>RELEASE TARGET <b>Linux x86-64 · Python 3.12</b></span><span>OCR <b>Optional · English</b></span><span>PACKAGE INTEGRITY <b>SHA-256 checksum supplied</b></span></div><p>Verification covers accepted targets and documented export checks.</p></Reveal>
      </section>

      <section className="redactai-case-section redactai-release-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>09</span> / OPEN-SOURCE RELEASE</p><h2>{project.version} —<br /><span>{redactAiRelease.title}</span></h2></Reveal>
        <Reveal className="redactai-release-card"><div className="redactai-release-copy"><p>This update improves export consistency after the initial v0.1.0 release. Once the local app accepts a review change, previous verified PDF and audit download links are revoked. Fresh verification is required before the updated export becomes available. Previously downloaded files cannot be recalled. The local-first workflow is unchanged.</p><div className="redactai-release-links"><a className="button button-light" href={project.demoUrl} target="_blank" rel="noreferrer">Visit official website <ArrowUpRight size={15} /></a><a className="button button-light" href={project.repositoryUrl} target="_blank" rel="noreferrer">View source code <ArrowUpRight size={15} /></a><a className="text-link" href={project.releaseUrl} target="_blank" rel="noreferrer">View GitHub release <ArrowUpRight size={15} /></a><a className="text-link" href={redactAiRelease.sourceZipUrl} target="_blank" rel="noreferrer">Download Linux source ZIP <Download size={15} /></a></div></div><div className="redactai-release-stamp"><span>OPEN SOURCE</span><strong>{project.version}</strong><small>{project.license}</small></div></Reveal>
      </section>

      <section className="redactai-case-section redactai-limitations-section">
        <Reveal className="redactai-section-heading"><p className="eyebrow"><span>10</span> / KNOWN LIMITATIONS</p><h2>Know the release<br /><span>before installing.</span></h2></Reveal>
        <Reveal className="redactai-limitations-card"><div className="redactai-privacy-intro"><CircleAlert size={19} /><div><strong>{project.version} scope</strong><p>Confirmed in the official release documentation.</p></div></div><ul>{limitations.map((item) => <li key={item}>{item}</li>)}</ul></Reveal>
      </section>

      <div className="detail-next"><div><p className="eyebrow">NEXT UP</p><h2>More work, more learning.</h2></div><Link to="/#work" className="round-arrow" aria-label="Return to all projects"><ArrowUpRight size={23} /></Link></div>
    </main>
  );
}
