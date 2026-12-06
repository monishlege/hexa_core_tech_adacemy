import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import logoUrl from '../assets/hexacore-tech-academy.png';
import '../styles.css';

const STORAGE_KEYS = {
  programs: 'fieldnotes-programs-v1',
  saved: 'fieldnotes-saved-v1'
};

const starterPrograms = [
  {
    id: 'ai-robotics-foundations',
    title: 'AI, Robotics & Python Foundations',
    tier: 'school',
    duration: 'Flexible schedule',
    level: 'Beginner',
    format: 'Campus Bootcamp',
    description: 'A hands-on pathway for Classes 8–9, blending safe AI exploration, coding, and sensor-driven robotics.',
    techStack: ['Python', 'Arduino / ESP', 'Sensors', 'Visual AI', 'HTML', 'CSS'],
    modules: [
      'AI literacy, safe use & responsible design',
      'Train simple image and text models with visual tools',
      'Python foundations, algorithms & data handling',
      'Microcontroller logic with Arduino / ESP, sensors & actuators',
      'Build a simple web page with HTML and CSS',
      'Test, document & present a hands-on mini project'
    ],
    capstone: 'Choose a chatbot, a sensor-driven or obstacle-avoiding robot, or a small data project.'
  },
  {
    id: 'scratch-storytellers',
    title: 'Creative Coding: Stories in Scratch',
    tier: 'school',
    duration: '6 weeks',
    level: 'First steps',
    format: 'Live Cohort',
    description: 'Bring characters, games, and big ideas to life with your first creative code.',
    techStack: ['Scratch', 'Creative Coding', 'AI Basics'],
    modules: ['Meet the creative coder', 'Sprites, scenes & stories', 'Make it move with logic', 'Build a game that thinks', 'Share, remix & reflect'],
    capstone: 'An interactive story or game designed, coded, and shared with your community.'
  },
  {
    id: 'python-ai-explorers',
    title: 'Python & AI Explorers',
    tier: 'school',
    duration: '8 weeks',
    level: 'Beginner',
    format: 'Live Cohort',
    description: 'Explore how computers learn while building playful projects with Python.',
    techStack: ['Python', 'Machine Learning', 'Teachable Machine'],
    modules: ['Python: your creative toolkit', 'Data, patterns & predictions', 'Train your first model', 'Connect AI to Python', 'Build, test & present'],
    capstone: 'A smart classroom helper that recognizes patterns and responds to its user.'
  },
  {
    id: 'web-makers',
    title: 'Web Makers: Design to Code',
    tier: 'school',
    duration: '5 weeks',
    level: 'Beginner',
    format: 'Self-Paced',
    description: 'Turn your ideas into a website with hands-on HTML, CSS, and a touch of JavaScript.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    modules: ['How the web works', 'Structure a page with HTML', 'Style with color & layout', 'Add interactions', 'Publish your first site'],
    capstone: 'A personal portfolio site that introduces a cause, hobby, or original idea.'
  },
  {
    id: 'ml-makers',
    title: 'Machine Learning for Real Life',
    tier: 'pre-university',
    duration: '10 weeks',
    level: 'Intermediate',
    format: 'Live Cohort',
    description: 'Go from data to working models, and learn to ask better questions of both.',
    techStack: ['Python', 'Pandas', 'Machine Learning', 'Jupyter'],
    modules: ['Thinking in data', 'Python for analysis', 'Prepare and explore datasets', 'Train & evaluate models', 'Ethics, bias & better questions', 'Demo day'],
    capstone: 'A data-informed solution that predicts or explains a challenge in your community.'
  },
  {
    id: 'fullstack-foundations',
    title: 'Full-Stack Foundations with React',
    tier: 'pre-university',
    duration: '12 weeks',
    level: 'Intermediate',
    format: 'Campus Bootcamp',
    description: 'Design and build a responsive web app, from the first sketch to a live demo.',
    techStack: ['React', 'JavaScript', 'Node.js', 'APIs'],
    modules: ['UI thinking & web foundations', 'Modern JavaScript', 'React components & state', 'APIs and the server', 'Ship a full-stack app'],
    capstone: 'A useful, deployed web app built around a real problem you care about.'
  },
  {
    id: 'genai-rag-lab',
    title: 'Generative AI & RAG Systems',
    tier: 'college',
    duration: '8 weeks',
    level: 'Advanced',
    format: 'Live Cohort',
    description: 'Build grounded AI applications with retrieval, evaluation, and responsible design.',
    techStack: ['Python', 'LLMs', 'RAG', 'Vector DB', 'FastAPI'],
    modules: ['LLM application patterns', 'Embeddings & vector search', 'Build a retrieval pipeline', 'Evaluate quality & safety', 'Deploy an AI product'],
    capstone: 'A source-grounded research assistant with a measurable evaluation plan.'
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Native: Build & Deploy',
    tier: 'college',
    duration: '10 weeks',
    level: 'Advanced',
    format: 'Campus Bootcamp',
    description: 'Take a software project from local development to a reliable cloud deployment.',
    techStack: ['Docker', 'Cloud', 'CI/CD', 'Kubernetes'],
    modules: ['From code to container', 'Build a CI/CD pipeline', 'Cloud services & observability', 'Orchestration fundamentals', 'Reliability & release day'],
    capstone: 'A containerized application with an automated deployment and monitoring setup.'
  },
  {
    id: 'product-ai-studio',
    title: 'AI Product Studio',
    tier: 'college',
    duration: '6 weeks',
    level: 'Intermediate',
    format: 'Self-Paced',
    description: 'Shape a useful AI product through rapid prototyping, user feedback, and iteration.',
    techStack: ['React', 'Python', 'LLMs', 'Product Design'],
    modules: ['Find the human problem', 'Prototype an AI experience', 'Build a simple full-stack app', 'Test with real users', 'Pitch & polish'],
    capstone: 'A tested AI product prototype with a clear user story and iteration plan.'
  }
];

const tierNames = {
  school: 'School',
  'pre-university': 'Pre-University',
  college: 'College'
};

const tierFilters = [
  { id: 'all', label: 'All' },
  { id: 'school', label: 'School' },
  { id: 'pre-university', label: 'Pre-University' },
  { id: 'college', label: 'College' }
];

const roadmapSteps = [
  {
    className: 'step-school',
    stage: '01 / EXPLORE',
    symbol: '✳',
    title: <>Start with<br />curiosity.</>,
    description: 'See technology as something you can shape, not just use.',
    tags: ['Scratch', 'Python', 'Robotics'],
    tier: 'Classes 6–10',
    marker: '→'
  },
  {
    className: 'step-pu',
    stage: '02 / EXPERIMENT',
    symbol: '⌘',
    title: <>Connect the<br />dots.</>,
    description: 'Turn core concepts into working apps and thoughtful experiments.',
    tags: ['Python', 'ML', 'Web apps'],
    tier: '11th–12th',
    marker: '→'
  },
  {
    className: 'step-college',
    stage: '03 / BUILD',
    symbol: '↗',
    title: <>Make it<br />matter.</>,
    description: 'Design, build, and deploy full-stack solutions to real problems.',
    tags: ['RAG', 'Cloud', 'Full-stack'],
    tier: 'UG / Engineering',
    marker: '✦'
  }
];

function useReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

function loadPrograms() {
  const rawPrograms = window.localStorage.getItem(STORAGE_KEYS.programs);
  if (rawPrograms === null) return starterPrograms;
  const parsed = JSON.parse(rawPrograms);
  if (!Array.isArray(parsed)) throw new Error('Saved program data must be a list.');
  const savedIds = new Set(parsed.map(program => program.id));
  return [...parsed, ...starterPrograms.filter(program => !savedIds.has(program.id))];
}

function loadSavedIds() {
  const rawIds = window.localStorage.getItem(STORAGE_KEYS.saved);
  if (rawIds === null) return [];
  const parsed = JSON.parse(rawIds);
  if (!Array.isArray(parsed) || parsed.some(id => typeof id !== 'string')) {
    throw new Error('Saved bookmarks must be a list of program IDs.');
  }
  return parsed;
}

function matchesSearch(program, rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;
  const searchableText = [
    program.title,
    program.description,
    program.level,
    ...program.techStack.flatMap(tech => [tech, tech.toLowerCase() === 'machine learning' ? 'ML' : '']),
    ...program.modules
  ].join(' ').toLowerCase();
  return query === 'ml' ? /\bml\b/.test(searchableText) : searchableText.includes(query);
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' footer-brand' : ''}`} href="#" aria-label="Hexacore Tech Academy home">
      <img className="brand-logo" src={logoUrl} alt="" />
      <span>hexacore<span className="brand-light"> / tech academy</span></span>
    </a>
  );
}

function ProgramCard({ program, isSaved, onToggleSaved, onViewDetails, index }) {
  const [revealRef, isVisible] = useReveal();

  return (
    <article
      className={`program-card reveal-item${isVisible ? ' is-visible' : ''}`}
      ref={revealRef}
      style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}
    >
      <div className="card-top">
        <span className="tier-badge" data-tier={program.tier}>{tierNames[program.tier] || program.tier}</span>
        <button
          className={`bookmark-button${isSaved ? ' is-saved' : ''}`}
          type="button"
          onClick={() => onToggleSaved(program.id)}
          aria-label={`${isSaved ? 'Remove saved' : 'Save'} ${program.title}`}
          aria-pressed={isSaved}
        >
          {isSaved ? '♥' : '♡'}
        </button>
      </div>
      <h3>{program.title}</h3>
      <p className="card-description">{program.description}</p>
      <div className="card-meta"><span>{program.duration}</span><span>{program.level}</span></div>
      <div className="card-tags">
        {program.techStack.slice(0, 4).map(tech => <span className="tech-pill" key={tech}>{tech}</span>)}
      </div>
      <div className="card-bottom">
        <span className="card-format">{program.format}</span>
        <button className="details-button" type="button" onClick={() => onViewDetails(program)}>
          View syllabus &amp; details <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}

function RoadmapStep({ step, index }) {
  const [revealRef, isVisible] = useReveal();

  return (
    <article
      className={`roadmap-step ${step.className} reveal-item${isVisible ? ' is-visible' : ''}`}
      ref={revealRef}
      style={{ animationDelay: `${index * 140}ms` }}
    >
      <div className="step-top"><span>{step.stage}</span><span className="step-symbol">{step.symbol}</span></div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
      <div className="step-tags">{step.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="step-bottom"><span>{step.tier}</span><span>{step.marker}</span></div>
    </article>
  );
}

function ProgramDetailsDialog({ program, dialogRef, onClose }) {
  const [success, setSuccess] = useState('');

  useEffect(() => setSuccess(''), [program?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (program && dialog && !dialog.open) dialog.showModal();
    if (!program && dialog?.open) dialog.close();
  }, [dialogRef, program]);

  function handleSubmit(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name');
    setSuccess(`Thanks${name ? `, ${name}` : ''} — your form is complete. This preview does not send requests yet.`);
    event.currentTarget.reset();
  }

  return (
    <dialog
      className="program-dialog"
      id="details-dialog"
      ref={dialogRef}
      aria-label="Program syllabus and inquiry"
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <button className="dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close dialog">×</button>
      {program && (
        <div>
          <div className="dialog-kicker">{tierNames[program.tier] || program.tier} / {program.format}</div>
          <div className="dialog-title-row">
            <h2 id="details-title">{program.title}</h2>
            <span className="tier-badge" data-tier={program.tier}>{tierNames[program.tier] || program.tier}</span>
          </div>
          <p className="dialog-lead">{program.description}</p>
          <div className="dialog-meta"><span>{program.duration}</span><span>{program.level}</span><span>{program.format}</span></div>
          <section className="detail-block">
            <h3>Your learning path</h3>
            <ol className="module-list">{program.modules.map(module => <li key={module}>{module}</li>)}</ol>
          </section>
          <section className="detail-block">
            <h3>Tools in your toolkit</h3>
            <div className="detail-tags">{program.techStack.map(tech => <span className="tech-pill" key={tech}>{tech}</span>)}</div>
          </section>
          <section className="detail-block">
            <h3>Make it real / Capstone</h3>
            <div className="capstone-card">{program.capstone}</div>
          </section>
          <section className="inquiry-panel">
            <h3>Want the full syllabus?</h3>
            <p>Leave your details to request the program outline.</p>
            <form className="inquiry-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="inquiry-name">Your name</label>
              <input id="inquiry-name" name="name" required placeholder="Your name" />
              <label className="sr-only" htmlFor="inquiry-email">Email address</label>
              <input id="inquiry-email" name="email" type="email" required placeholder="Email address" />
              <button className="button button-dark" type="submit">Request syllabus</button>
            </form>
            {success && <p className="form-success" role="status">{success}</p>}
          </section>
        </div>
      )}
    </dialog>
  );
}

function App() {
  const [programs, setPrograms] = useState(loadPrograms);
  const [savedIds, setSavedIds] = useState(loadSavedIds);
  const [activeTier, setActiveTier] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [format, setFormat] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [storageError, setStorageError] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const searchRef = useRef(null);
  const detailsDialogRef = useRef(null);

  const tools = useMemo(() => new Set(programs.flatMap(program => program.techStack)), [programs]);
  const filteredPrograms = useMemo(() => programs.filter(program =>
    (activeTier === 'all' || program.tier === activeTier)
    && (format === 'all' || program.format === format)
    && matchesSearch(program, searchTerm)
    && (!savedOnly || savedIds.includes(program.id))
  ), [activeTier, format, programs, savedIds, savedOnly, searchTerm]);

  useEffect(() => {
    function handleShortcut(event) {
      const target = event.target;
      const isEditing = target instanceof HTMLElement && target.matches('input, textarea, select');
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !isEditing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    let frame = 0;
    function updateProgress() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);
      });
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', updateProgress);
      cancelAnimationFrame(frame);
    };
  }, []);

  function clearFilters() {
    setActiveTier('all');
    setSearchTerm('');
    setFormat('all');
    setSavedOnly(false);
  }

  function toggleSaved(id) {
    const nextSavedIds = savedIds.includes(id)
      ? savedIds.filter(savedId => savedId !== id)
      : [...savedIds, id];
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(nextSavedIds));
      setSavedIds(nextSavedIds);
      setStorageError('');
    } catch (error) {
      setStorageError(`Could not save this bookmark in your browser: ${error.message}`);
    }
  }

  const resultsLabel = filteredPrograms.length === programs.length
    ? 'Showing all programs'
    : `Showing ${filteredPrograms.length} of ${programs.length} programs`;

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <header className="site-header">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#programs">Programs</a>
          <a href="#roadmap">Our approach</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> A learning path for every next step</div>
            <h1 id="hero-title">Learn AI.<br />Build what’s <em>next.</em></h1>
            <p className="hero-intro">Hands-on AI, robotics, and software programs that grow with you — from a first experiment to a project you can share.</p>
            <a className="button button-lime" href="#programs">Browse programs <span aria-hidden="true">↘</span></a>
            <div className="tier-overview" aria-label="Programs for three learning stages">
              <div><span className="tier-number">01</span><span>Schools <small>Classes 6–10</small></span></div>
              <div><span className="tier-number">02</span><span>Pre-University <small>11th–12th</small></span></div>
              <div><span className="tier-number">03</span><span>Colleges <small>UG / Engineering</small></span></div>
            </div>
          </div>
          <div className="hero-art" aria-label="A visual map of learning paths">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <span className="orbit-label label-school">SCHOOL</span>
            <span className="orbit-label label-pu">PRE-U</span>
            <span className="orbit-label label-college">COLLEGE</span>
            <div className="orbit-center logo-center"><img className="hero-logo" src={logoUrl} alt="Hexacore Tech Academy logo" /></div>
            <div className="floating-note note-top"><span className="note-icon">⌘</span><span>Learn by<br />making</span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-lime">↗</span><span>Skills that<br />stack up</span></div>
            <div className="hero-stats">
              <div><strong id="program-count">{String(programs.length).padStart(2, '0')}</strong><span>programs</span></div>
              <i />
              <div><strong id="tool-count">{String(tools.size).padStart(2, '0')}</strong><span>technologies</span></div>
            </div>
          </div>
        </section>

        <div className="tech-marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map(loop => (
              <span className="marquee-group" key={loop}>
                <span>ARTIFICIAL INTELLIGENCE</span><i>✳</i>
                <span>ROBOTICS</span><i>✳</i>
                <span>CREATIVE CODING</span><i>✳</i>
                <span>FUTURE BUILDERS</span><i>✳</i>
                <span>GENERATIVE AI</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="program-section" id="programs" aria-labelledby="programs-title">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow">The learning library <span className="heading-line" /></div>
              <h2 id="programs-title">Pick your starting point.</h2>
            </div>
            <p>Explore practical programs in AI, robotics, and software, designed for each learning stage.</p>
          </div>

          <div className="filters" aria-label="Filter programs">
            <div className="filter-top">
              <div className="tier-tabs" role="group" aria-label="Filter by learning tier">
                {tierFilters.map(tier => (
                  <button
                    className={`tier-tab${activeTier === tier.id ? ' is-active' : ''}`}
                    data-tier={tier.id}
                    type="button"
                    aria-pressed={activeTier === tier.id}
                    onClick={() => setActiveTier(tier.id)}
                    key={tier.id}
                  >
                    {tier.id === 'all'
                      ? <>All <span id="all-count">{String(programs.length).padStart(2, '0')}</span></>
                      : tier.label}
                  </button>
                ))}
              </div>
              <label className="format-select">
                <span className="sr-only">Filter by format</span>
                <select id="format-filter" value={format} onChange={event => setFormat(event.target.value)}>
                  <option value="all">All formats</option>
                  <option value="Live Cohort">Live Cohort</option>
                  <option value="Campus Bootcamp">Campus Bootcamp</option>
                  <option value="Self-Paced">Self-Paced</option>
                </select>
                <span aria-hidden="true">⌄</span>
              </label>
            </div>
            <div className="filter-bottom">
              <label className="search-box">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <input id="program-search" aria-label="Search programs by technology" ref={searchRef} type="search" value={searchTerm} onChange={event => setSearchTerm(event.target.value)} placeholder="Search Python, RAG, React, ML…" autoComplete="off" />
                <kbd>/</kbd>
              </label>
              <button id="saved-toggle" className="saved-toggle" type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(value => !value)}>
                <span aria-hidden="true">♡</span> Saved only <span className="toggle-track"><i /></span>
              </button>
            </div>
          </div>

          <div className="results-meta"><span id="results-count">{resultsLabel}</span><button id="clear-filters" type="button" onClick={clearFilters}>Clear filters <span aria-hidden="true">↗</span></button></div>
          {storageError && <p className="form-error" role="alert">{storageError}</p>}
          {filteredPrograms.length > 0 ? (
            <div className="program-grid" id="program-grid" aria-live="polite">
              {filteredPrograms.map((program, index) => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  isSaved={savedIds.includes(program.id)}
                  onToggleSaved={toggleSaved}
                  onViewDetails={setSelectedProgram}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">⌕</span>
              <h3>No programs found</h3>
              <p>Try a different search or clear your filters.</p>
              <button className="button button-dark" id="empty-clear" type="button" onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </section>

        <section className="roadmap-section" id="roadmap" aria-labelledby="roadmap-title">
          <div className="roadmap-head">
            <div>
              <div className="eyebrow section-eyebrow">The bigger picture <span className="heading-line" /></div>
              <h2 id="roadmap-title">Skills that grow<br />with you.</h2>
            </div>
            <p>Each chapter builds on the last. Follow your curiosity all the way from your first experiment to an idea you can ship.</p>
          </div>
          <div className="roadmap-track">
            {roadmapSteps.map((step, index) => <RoadmapStep step={step} index={index} key={step.className} />)}
          </div>
          <div className="roadmap-caption"><span>ONE CONTINUOUS JOURNEY</span><span>Built for the way you think, at every age.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <Brand footer />
        <span>Curiosity, meet capability.</span>
        <a href="#programs">Explore the library ↑</a>
      </footer>

      <ProgramDetailsDialog
        program={selectedProgram}
        dialogRef={detailsDialogRef}
        onClose={() => setSelectedProgram(null)}
      />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
