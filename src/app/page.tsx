import Image from "next/image";
import Footer from "@/components/Footer";
import {
  FadeIn,
  MotionArticle,
  MotionDiv,
  StaggerGroup,
  StaggerItem,
} from "@/components/Motion";

const portraitSrc = "/brian.jpg";

const heroSignals = [
  { label: "Location", value: "Batangas, Philippines" },
  { label: "Focus", value: "AI systems, web apps, IoT" },
  { label: "Status", value: "Open to roles and collaborations" },
  { label: "Stack", value: "React, Next.js, Node.js, Python" },
];

const spotlightPoints = [
  {
    title: "Product-minded",
    copy:
      "I care about interfaces that make complex systems feel obvious, calm, and fast to use.",
  },
  {
    title: "Systems-aware",
    copy:
      "My work spans frontend, APIs, deployments, and data flow so the whole product stays coherent.",
  },
  {
    title: "Production-focused",
    copy:
      "I build with maintainability, responsiveness, and real-world delivery in mind rather than demo-only polish.",
  },
];

type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  image?: string;
  tone: "teal" | "amber";
  stack: string[];
  problem: string[];
  approach: string[];
  challenges: string[];
  impact: string[];
  metrics: string[];
  bars?: number[];
};

const caseStudies: CaseStudy[] = [
  {
    id: "01",
    title: "AutoPulse",
    subtitle: "Predictive Vehicle Diagnostic System",
    role: "IoT + Machine Learning thesis project",
    summary:
      "AutoPulse turns raw OBD-II telemetry into early warning signals using a Raspberry Pi capture pipeline, Flask backend, Random Forest inference, and a web dashboard.",
    image: "/autopulse.jpg",
    tone: "teal",
    stack: ["OBD-II", "Raspberry Pi", "Flask", "Python", "Random Forest", "Web Dashboard"],
    problem: [
      "Drivers and small service teams need early warnings before a failure becomes expensive.",
      "Sensor data is noisy, fragmented, and not useful without a clear workflow.",
      "Most student IoT demos stop at a prototype and never show an end-to-end product story.",
    ],
    approach: [
      "Built an edge-to-web pipeline that captures telemetry from a Raspberry Pi and sends it into the application layer.",
      "Used a Random Forest model to classify diagnostic patterns from vehicle data.",
      "Connected model output to a dashboard so the system is understandable outside of a lab setting.",
    ],
    challenges: [
      "Managing noisy live telemetry and keeping the edge pipeline stable.",
      "Balancing model performance with explainability for a non-technical audience.",
      "Communicating a technical thesis as a credible product rather than a school assignment.",
    ],
    impact: [
      "Won Best Thesis Award.",
      "Demonstrated a complete IoT + ML workflow from device capture to dashboard.",
      "Proved I can connect hardware, backend, and frontend into one coherent product.",
    ],
    metrics: ["Best Thesis Award", "End-to-end IoT + ML", "Raspberry Pi telemetry"],
  },
  {
    id: "02",
    title: "Lung Disease Classification",
    subtitle: "CNN-based Deep Learning Model",
    role: "Applied machine learning project",
    summary:
      "A CNN-based deep learning workflow for lung image classification with approximately 95% accuracy, covering preprocessing, training, evaluation, and model refinement.",
    tone: "amber",
    stack: ["Python", "TensorFlow", "CNN", "NumPy", "Pandas", "Jupyter"],
    problem: [
      "Medical image classification problems require disciplined preprocessing and evaluation.",
      "A useful model needs to be repeatable, not just accurate in a notebook.",
      "The result should be explainable enough to support further iteration and review.",
    ],
    approach: [
      "Built a CNN pipeline around preprocessing, training, validation, and evaluation.",
      "Used Python data tooling to organize the dataset and analyze the training process.",
      "Iterated on the model to improve accuracy and stability rather than chasing a single metric.",
    ],
    challenges: [
      "Handling dataset quality and preprocessing choices that materially affect performance.",
      "Avoiding overfitting while still pushing the model toward a strong validation result.",
      "Translating a technical ML notebook into a portfolio-ready case study.",
    ],
    impact: [
      "Reached approximately 95% accuracy on the evaluated dataset.",
      "Strengthened my understanding of CNN training workflows.",
      "Gave me a strong applied-ML story for interviews and screening rounds.",
    ],
    metrics: ["~95% accuracy", "CNN workflow", "Applied deep learning"],
    bars: [72, 88, 64, 95],
  },
];

const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "HTML5", "CSS3"],
    span: "lg:col-span-5",
  },
  {
    label: "Interfaces",
    items: ["React", "React Native", "Next.js", "Expo", "WordPress", "Figma"],
    span: "lg:col-span-7",
  },
  {
    label: "Systems",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Git", "Render"],
    span: "lg:col-span-6",
  },
  {
    label: "Data + Delivery",
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Supabase", "Vercel"],
    span: "lg:col-span-6",
  },
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-5 py-4 sm:px-8">
          <a href="#top" className="brand-lockup">
            <Image
              src={portraitSrc}
              alt="Brian Hernandez portrait"
              width={56}
              height={56}
              className="brand-avatar"
              priority
            />
            <span className="brand-text">
              Brian<span className="text-[var(--teal-glow)]">.</span>
            </span>
          </a>

          <nav className="topbar-nav order-3 flex basis-full items-center gap-2 overflow-x-auto pb-1 md:order-none md:ml-auto md:basis-auto md:overflow-visible">
            {[
              ["About", "#about"],
              ["Work", "#work"],
              ["Projects", "#projects"],
              ["Skills", "#skills"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="nav-pill">
                {label}
              </a>
            ))}
          </nav>

          <a href="mailto:brianhernandez2019@gmail.com" className="btn-glow text-sm">
            Hire me
          </a>
        </div>
      </header>

      <main id="top" className="portfolio-shell">
        <section className="hero-shell">
          <div className="hero-backdrop" aria-hidden>
            <div className="hero-orb hero-orb-a" />
            <div className="hero-orb hero-orb-b" />
            <div className="hero-grid-overlay" />
            <div className="hero-fog" />
          </div>

          <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 sm:px-8 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-20 lg:pt-16">
            <FadeIn className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Software engineer building AI-powered products
              </p>

              <h1 className="hero-title font-[family-name:var(--font-syne)]">
                <span className="hero-title-line hero-title-line-muted">Designing systems</span>
                <span className="hero-title-line hero-title-line-accent">that feel premium.</span>
                <span className="hero-title-line">Brian Hernandez.</span>
              </h1>

              <p className="hero-intro">
                I build software across web, mobile, backend, and AI with a product-minded approach.
                The goal is simple: make technical work feel clear, elegant, and trustworthy.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn-glow">
                  Explore selected work
                </a>
                <a href="#contact" className="btn-glass">
                  Start a conversation
                </a>
              </div>

              <div className="hero-tags">
                {[
                  "AI systems",
                  "Frontend design",
                  "IoT + hardware",
                  "Production APIs",
                ].map((item) => (
                  <span key={item} className="hero-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="hero-stats">
                {heroSignals.map((signal) => (
                  <div key={signal.label} className="hero-stat glass">
                    <span className="hero-stat-label">{signal.label}</span>
                    <span className="hero-stat-value">{signal.value}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={120} className="hero-aside">
              <MotionDiv className="portrait-stage">
                <div className="portrait-ring" aria-hidden />
                <div className="portrait-card glass">
                  <div className="portrait-frame">
                    <Image
                      src={portraitSrc}
                      alt="Brian Hernandez portrait"
                      fill
                      priority
                      className="object-cover object-center"
                      sizes="(max-width: 1024px) 92vw, 44vw"
                    />
                    <div className="portrait-label">
                      <p className="portrait-kicker">Available now</p>
                      <p className="portrait-name">Brian R. J. Hernandez</p>
                    </div>
                  </div>
                </div>
              </MotionDiv>

              <div className="hero-aside-grid">
                <MotionArticle className="mini-panel glass">
                  <p className="mini-panel-label">Current focus</p>
                  <p className="mini-panel-copy">AI systems, responsive interfaces, and reliable product delivery.</p>
                </MotionArticle>

                <MotionArticle className="mini-panel glass">
                  <p className="mini-panel-label">Core stack</p>
                  <p className="mini-panel-copy">React, Next.js, React Native, Node.js, FastAPI, PostgreSQL.</p>
                </MotionArticle>
              </div>

              <div className="hero-ribbon glass">
                <div className="hero-ribbon-track">
                  <span>Batangas</span>
                  <span>Computer Science</span>
                  <span>AutoPulse thesis</span>
                  <span>Product engineering</span>
                  <span>AI + Frontend</span>
                  <span>Batangas</span>
                  <span>Computer Science</span>
                  <span>AutoPulse thesis</span>
                  <span>Product engineering</span>
                  <span>AI + Frontend</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <section id="about" className="content-section">
          <div className="section-header mx-auto max-w-7xl px-5 sm:px-8">
            <FadeIn>
              <p className="section-kicker">About</p>
              <h2 className="section-title">A product mindset, not a template portfolio mindset.</h2>
              <p className="section-intro">
                I focus on software that feels intentional: clear hierarchy, useful motion, and systems that are easy to understand at a glance.
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
            <FadeIn>
              <MotionArticle className="manifesto glass">
                <div className="manifesto-accent" aria-hidden />
                <p className="manifesto-label">Why I design this way</p>
                <h3 className="manifesto-title font-[family-name:var(--font-syne)]">
                  I like software that feels calm, premium, and obvious to use.
                </h3>
                <p className="manifesto-copy">
                  I&apos;m Brian Ronnie J. Hernandez, a Computer Science graduate from De La Salle Lipa.
                  My work sits at the intersection of interfaces, APIs, hardware, and applied AI.
                  I try to make every system feel coherent from the first screen to the last request.
                </p>

                <div className="manifesto-strip">
                  {[
                    ["Build", "Production-ready systems with clean edges."],
                    ["Refine", "Spacing, motion, and hierarchy that guide the eye."],
                    ["Ship", "Software that holds up outside of demos."],
                  ].map(([title, copy]) => (
                    <div key={title} className="manifesto-point">
                      <span className="manifesto-point-title">{title}</span>
                      <span className="manifesto-point-copy">{copy}</span>
                    </div>
                  ))}
                </div>
              </MotionArticle>
            </FadeIn>

            <StaggerGroup className="about-stack">
              {spotlightPoints.map((point) => (
                <StaggerItem key={point.title}>
                  <MotionArticle className="about-card glass">
                    <p className="about-card-label">{point.title}</p>
                    <p className="about-card-copy">{point.copy}</p>
                  </MotionArticle>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="work" className="content-section">
          <div className="section-header mx-auto max-w-7xl px-5 sm:px-8">
            <FadeIn>
              <p className="section-kicker">Experience</p>
              <h2 className="section-title">A timeline that proves the work is real.</h2>
              <p className="section-intro">
                The portfolio should read like a short story: where I learned, what I built, and how that experience shaped the way I work now.
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <FadeIn>
              <MotionArticle className="timeline-slab glass">
                <p className="timeline-year">2026</p>
                <p className="timeline-role">Web Development Intern</p>
                <p className="timeline-meta">Knowles Training Institute</p>
                <p className="timeline-copy">
                  I worked across responsive WordPress builds, XAMPP setups, deployment debugging, and team collaboration in Agile sprints.
                </p>
              </MotionArticle>
            </FadeIn>

            <MotionArticle className="timeline-card glass">
              <div className="timeline-head">
                <span className="timeline-badge">Jan - Apr 2026</span>
                <span className="timeline-badge timeline-badge-alt">Production work</span>
              </div>

              <h3 className="timeline-title font-[family-name:var(--font-syne)]">
                Knowles Training Institute
              </h3>

              <div className="timeline-grid">
                <div className="timeline-column">
                  <p className="timeline-column-label">Responsibilities</p>
                  <ul className="timeline-list">
                    <li>Built and customized responsive WordPress sites with HTML, CSS, and JavaScript.</li>
                    <li>Configured XAMPP environments and resolved deployment and debugging issues.</li>
                    <li>Collaborated with mentors and peers using REST APIs, databases, and Git.</li>
                  </ul>
                </div>

                <div className="timeline-column timeline-column-quiet">
                  <p className="timeline-column-label">Result</p>
                  <p className="timeline-result">
                    I left with a stronger production mindset and a clearer sense of how to keep interfaces polished under real constraints.
                  </p>
                </div>
              </div>
            </MotionArticle>
          </div>
        </section>

        <section id="case-studies" className="content-section">
          <div className="section-header mx-auto max-w-7xl px-5 sm:px-8">
            <FadeIn>
              <p className="section-kicker">Case studies</p>
              <h2 className="section-title">Two projects that explain what I can build and how I think.</h2>
              <p className="section-intro">
                These are written like recruiter-ready project stories: the problem, the approach, the technical stack, the challenges, and the outcomes.
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:px-8">
            {caseStudies.map((study) => (
              <MotionArticle key={study.id} className={`case-study glass case-study-${study.tone}`}>
                <div className="case-study-layout">
                  <div className="case-study-visual">
                    <CaseStudyPreview study={study} />
                  </div>

                  <div className="case-study-content">
                    <div className="case-study-head">
                      <p className="case-study-kicker">{study.role}</p>
                      <h3 className="case-study-title font-[family-name:var(--font-syne)]">{study.title}</h3>
                      <p className="case-study-summary">{study.summary}</p>
                    </div>

                    <div className="case-study-grid">
                      <div className="case-study-block">
                        <p className="case-study-label">Problem</p>
                        <ul className="case-study-list">
                          {study.problem.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="case-study-block">
                        <p className="case-study-label">Approach</p>
                        <ul className="case-study-list">
                          {study.approach.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="case-study-block">
                        <p className="case-study-label">Challenges</p>
                        <ul className="case-study-list">
                          {study.challenges.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="case-study-block">
                        <p className="case-study-label">Impact</p>
                        <ul className="case-study-list">
                          {study.impact.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="case-study-meta">
                      <div className="project-chip-row">
                        {study.stack.map((item) => (
                          <span key={item} className="skill-pill">
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="case-study-metrics">
                        {study.metrics.map((metric) => (
                          <span key={metric} className="case-study-metric glass">
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </MotionArticle>
            ))}
          </div>

          <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8">
            <MotionArticle className="project-note glass">
              <p className="project-note-label">Additional work</p>
              <p className="project-note-copy">
                Website-RP, WordPress builds, and responsive React/Node applications round out the portfolio, but the two case studies above are the strongest proof of product thinking and execution.
              </p>
            </MotionArticle>
          </div>
        </section>

        <section id="skills" className="content-section">
          <div className="section-header mx-auto max-w-7xl px-5 sm:px-8">
            <FadeIn>
              <p className="section-kicker">Capabilities</p>
              <h2 className="section-title">A bento-style skill map, but only where it helps.</h2>
              <p className="section-intro">
                These cards are arranged to create visual rhythm while keeping the content scannable on every screen size.
              </p>
            </FadeIn>
          </div>

          <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:auto-rows-[minmax(220px,auto)]">
            {skillGroups.map((group, index) => (
              <MotionArticle key={group.label} className={`${group.span} skill-tile-wrap`}>
                <div className="skill-tile glass">
                  <div className="skill-tile-top">
                    <p className="skill-tile-label">{group.label}</p>
                    <span className="skill-tile-index">0{index + 1}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionArticle>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section pb-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <MotionArticle className="contact-shell glass">
              <div className="contact-copy">
                <p className="section-kicker">Contact</p>
                <h2 className="contact-title font-[family-name:var(--font-syne)]">
                  Let&apos;s build something that feels premium and works in production.
                </h2>
                <p className="contact-intro">
                  If you&apos;re hiring, collaborating, or evaluating fit, reach out directly through the links below.
                </p>
              </div>

              <div className="contact-links">
                <a href="mailto:brianhernandez2019@gmail.com" className="contact-link btn-glow">
                  brianhernandez2019@gmail.com
                </a>
                <a href="tel:+639564768712" className="contact-link btn-glass">
                  +63 956 476 8712
                </a>
                <a href="https://www.linkedin.com/in/brian-hernandez-968970392/" target="_blank" rel="noopener noreferrer" className="contact-link btn-glass">
                  LinkedIn
                </a>
                <a href="https://github.com/Bribribri0" target="_blank" rel="noopener noreferrer" className="contact-link btn-glass">
                  GitHub
                </a>
              </div>
            </MotionArticle>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
function ProjectPreview({
  tone,
  title,
  subtitle,
  compact = false,
  image,
}: {
  tone: "teal" | "amber" | "ice";
  title: string;
  subtitle: string;
  compact?: boolean;
  image?: string;
}) {
  return (
    <div className={`project-preview project-preview-${tone} ${compact ? "project-preview-compact" : ""}`}>
      <div className="project-preview-header">
        <span className="preview-dot" />
        <span className="preview-dot preview-dot-alt" />
        <span className="preview-dot preview-dot-soft" />
      </div>
      <div className="project-preview-body">
        <div className="project-preview-grid" aria-hidden>
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="project-preview-orb" />
        {image ? (
          <div className="project-preview-media" aria-hidden>
            <Image src={image} alt={`${title} preview`} width={680} height={380} className="object-cover" />
          </div>
        ) : null}
        <div className="project-preview-copy">
          <p className="project-preview-subtitle">{subtitle}</p>
          <h4 className="project-preview-title font-[family-name:var(--font-syne)]">{title}</h4>
        </div>
      </div>
    </div>
  );
}

function CaseStudyPreview({ study }: { study: CaseStudy }) {
  if (study.image) {
    return <ProjectPreview tone={study.tone} title={study.title} subtitle={study.subtitle} image={study.image} />;
  }

  return (
    <div className={`case-study-preview case-study-preview-${study.tone}`}>
      <div className="case-study-preview-header">
        <span className="preview-dot" />
        <span className="preview-dot preview-dot-alt" />
        <span className="preview-dot preview-dot-soft" />
      </div>

      <div className="case-study-preview-body">
        <div className="case-study-preview-copy">
          <p className="case-study-preview-subtitle">{study.subtitle}</p>
          <h4 className="case-study-preview-title font-[family-name:var(--font-syne)]">{study.title}</h4>
          <p className="case-study-preview-description">
            CNN workflow, preprocessing discipline, and a strong validation story for real interview conversations.
          </p>
        </div>

        <div className="case-study-bars" aria-hidden>
          {(study.bars ?? [64, 82, 58, 91]).map((bar, index) => (
            <span key={`${study.id}-${index}`} style={{ height: `${bar}%` }} />
          ))}
        </div>

        <div className="case-study-score glass">
          {study.metrics[0]}
        </div>
      </div>
    </div>
  );
}
