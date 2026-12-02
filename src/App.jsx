import {
  ArrowUpRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  CircleUserRound,
  Code2,
  Cpu,
  Download,
  Eye,
  FileText,
  Github,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  PenLine,
  Play,
  Trophy,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { createContext, useContext, useEffect, useState } from "react";
import {
  achievements,
  education,
  experiences,
  hackathons,
  leadership,
  posters,
  profile,
  projects,
  publications,
  skills,
} from "./data/portfolio";

const ImageModalContext = createContext(() => {});

function ImageLightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        className="lightbox__close"
        type="button"
        onClick={onClose}
        aria-label="Close image"
        autoFocus
      >
        <X size={20} />
      </button>
      <figure className="lightbox__figure">
        <img src={image.src} alt={image.alt} />
        <figcaption>{image.caption}</figcaption>
      </figure>
    </div>
  );
}

function OpenableImage({ alt, caption, className = "", onError, src }) {
  const openImage = useContext(ImageModalContext);

  return (
    <button
      className={`image-trigger ${className}`.trim()}
      type="button"
      onClick={() => openImage({ src, alt, caption })}
      aria-label={`Open image: ${caption}`}
    >
      <img src={src} alt={alt} onError={onError} />
    </button>
  );
}

function TopNav({ currentPage, navigateTo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "About", href: "/" },
    { id: "projects", label: "Projects", href: "/projects" },
    { id: "hackathons", label: "Hackathons", href: "/hackathons" },
    { id: "posters", label: "Posters", href: "/posters" },
    { id: "cv", label: "CV", href: "/cv" },
  ];

  const handleLink = (event, href) => {
    setMenuOpen(false);
    if (!href.startsWith("/")) return;
    event.preventDefault();
    navigateTo(href);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="site-brand"
          href="/"
          onClick={(event) => handleLink(event, "/")}
        >
          {profile.name}
        </a>

        <button
          className="nav-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav
          className={`top-nav ${menuOpen ? "top-nav--open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`top-nav__link ${isActive ? "top-nav__link--active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => handleLink(event, item.href)}
              >
                {item.label}
              </a>
            );
          })}
          <a
            className="top-nav__resume"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={14} />
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionHeading({ icon: Icon, title, action }) {
  return (
    <div className="section-head">
      <h2>
        {Icon ? <Icon size={16} className="section-head__icon" aria-hidden="true" /> : null}
        <span>{title}</span>
      </h2>
      {action || null}
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <span className="inline-links">
      {project.github ? (
        <a href={project.github} target="_blank" rel="noreferrer">
          <Github size={13} />
          {project.edgeGithub ? "Core" : "Code"}
        </a>
      ) : null}
      {project.edgeGithub ? (
        <a href={project.edgeGithub} target="_blank" rel="noreferrer">
          <Cpu size={13} />
          Jetson
        </a>
      ) : null}
      {project.demo ? (
        <a href={project.demo} target="_blank" rel="noreferrer">
          <Play size={13} />
          Demo
        </a>
      ) : null}
    </span>
  );
}

function ProjectRow({ project, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className="list-row">
      <div className="list-row__top">
        <div className="list-row__title-wrap">
          <button
            type="button"
            className="list-row__toggle"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            {expanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            <span>{project.title}</span>
          </button>
          {project.timeframe ? (
            <span className="meta-note">{project.timeframe}</span>
          ) : null}
        </div>
        <ProjectLinks project={project} />
      </div>

      <p className="list-row__summary">{project.bullets[0]}</p>

      {expanded ? (
        <div className="list-row__details">
          {project.bullets.length > 1 ? (
            <ul>
              {project.bullets.slice(1).map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
          <p className="list-row__stack">{project.tags.join(" · ")}</p>
        </div>
      ) : null}
    </article>
  );
}

function PublicationAuthors({ authors = [] }) {
  return (
    <p className="pub-authors">
      {authors.map((author, index) => (
        <span
          className={author === profile.name ? "pub-author--self" : ""}
          key={author}
        >
          {author}
          {index < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

function HomePage({ navigateTo }) {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const recentRoles = experiences.slice(0, 4);
  const selectedPublications = publications.slice(0, 3);

  return (
    <div className="page-stack">
      <section className="hero-block" id="about">
        <div className="hero-block__copy">
          <p className="hero-block__meta">
            <MapPin size={13} />
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span>M.S. AI Systems, UF (Expected May 2027)</span>
          </p>
          <h1>{profile.name}</h1>
          <p className="hero-block__lead">
            I am an AI Systems graduate student and software engineer working across
            multimodal models, agentic workflows, and edge deployment. I focus on
            taking research ideas—from VLM fine-tuning and LangChain agents to
            Jetson inference and LLM evaluation—and making them hold up in real use.
          </p>
          <p className="hero-block__sub">
            Currently a Graduate Research Assistant at{" "}
            <a
              href="https://faculty.eng.ufl.edu/sermos-lab/"
              target="_blank"
              rel="noreferrer"
            >
              SERMOS Lab
            </a>{" "}
            and MS AIS Social Media Ambassador at the University of Florida.
            Previously interned at KPMG India, Evy (Prepify), and the University
            of Notre Dame.
          </p>

          <div className="profile-links" aria-label="Links and profiles">
            <a href={`mailto:${profile.email}`}>
              <Mail size={14} /> Email
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={14} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href={profile.scholar} target="_blank" rel="noreferrer">
              <GraduationCap size={14} /> Scholar
            </a>
            <a href={profile.orcid} target="_blank" rel="noreferrer">
              <CircleUserRound size={14} /> ORCID
            </a>
            <a href={profile.medium} target="_blank" rel="noreferrer">
              <PenLine size={14} /> Medium
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              <Download size={14} /> Resume PDF
            </a>
          </div>
        </div>

        <figure className="hero-portrait">
          <OpenableImage
            src={profile.photo}
            alt="Portrait of Mrunal Vibhute"
            caption="Mrunal Vibhute · Gainesville, FL"
          />
        </figure>
      </section>

      <section className="content-section" id="selected-work">
        <SectionHeading
          icon={Cpu}
          title="Selected Projects"
          action={
            <a
              className="section-more"
              href="/projects"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/projects");
              }}
            >
              All projects ({projects.length}) <ArrowUpRight size={14} />
            </a>
          }
        />
        <div className="editorial-list">
          {featuredProjects.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="content-section" id="experience">
        <SectionHeading
          icon={Briefcase}
          title="Experience"
          action={
            <a
              className="section-more"
              href="/cv#experience"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/cv#experience");
              }}
            >
              Full CV <ArrowUpRight size={14} />
            </a>
          }
        />
        <div className="two-col-list">
          {recentRoles.map((role) => (
            <article className="two-col-row" key={`${role.date}-${role.title}`}>
              <p className="two-col-row__date">{role.date}</p>
              <div className="two-col-row__body">
                <h3>
                  {role.title} <span>· {role.organization}</span>
                </h3>
                <p>{role.description}</p>
                {role.links ? (
                  <div className="inline-links inline-links--spaced">
                    {role.links.map((link) => (
                      <a
                        href={link.href}
                        key={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="publications">
        <SectionHeading
          icon={BookOpen}
          title="Selected Publications"
          action={
            <a
              className="section-more"
              href="/cv#publications"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/cv#publications");
              }}
            >
              All papers ({publications.length}) <ArrowUpRight size={14} />
            </a>
          }
        />
        <div className="two-col-list">
          {selectedPublications.map((pub) => (
            <article className="two-col-row" key={pub.title}>
              <p className="two-col-row__date">{pub.year}</p>
              <div className="two-col-row__body">
                <h3>
                  <a href={pub.read} target="_blank" rel="noreferrer">
                    {pub.title} <ArrowUpRight size={14} />
                  </a>
                </h3>
                <PublicationAuthors authors={pub.authors} />
                <p className="pub-venue">{pub.venue}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="skills">
        <SectionHeading icon={Wrench} title="Technical Toolkit" />
        <div className="two-col-list two-col-list--compact">
          {skills.slice(0, 5).map((group) => (
            <div className="two-col-row two-col-row--compact" key={group.title}>
              <p className="two-col-row__label">{group.title}</p>
              <p className="two-col-row__items">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section" id="contact">
        <SectionHeading icon={Mail} title="Contact" />
        <p className="contact-note">
          Graduating May 2027 and seeking full-time AI/ML and software engineering
          opportunities. Reach out anytime at{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a> or connect via{" "}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>{" "}
          and{" "}
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </section>
    </div>
  );
}

function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: `All (${projects.length})`, icon: Layers },
    {
      id: "ai-systems",
      label: `AI Systems & Agents (${projects.filter((p) => p.domain === "ai-systems").length})`,
      icon: Bot,
    },
    {
      id: "perception-ml",
      label: `Perception & ML (${projects.filter((p) => p.domain === "perception-ml").length})`,
      icon: Eye,
    },
    {
      id: "software-web",
      label: `3D & Software (${projects.filter((p) => p.domain === "software-web").length})`,
      icon: Code2,
    },
  ];

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.domain === filter);

  return (
    <div className="page-stack">
      <header className="page-intro">
        <h1>Projects</h1>
        <p>
          A chronological index of my AI systems, multimodal models, edge
          deployments, 3D digital twins, and software builds. Click any title to
          expand implementation details.
        </p>
        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {filters.map((item) => {
            const Icon = item.icon;
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-btn ${active ? "filter-btn--active" : ""}`}
                onClick={() => setFilter(item.id)}
              >
                <Icon size={13} />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="editorial-list">
        {visibleProjects.map((project) => (
          <ProjectRow key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}

function HackathonsPage() {
  return (
    <div className="page-stack">
      <header className="page-intro">
        <h1>Hackathons</h1>
        <p>
          Competitions and sprint builds—from medical imaging VLMs and AI
          learning platforms to conversational edge assistants, medical data
          analysis, and IoT systems.
        </p>
      </header>

      <div className="two-col-list">
        {hackathons.map((hackathon) => {
          const isWinner = hackathon.achievement.toLowerCase().includes("winner");
          return (
            <article className="two-col-row" key={hackathon.title}>
              <p className="two-col-row__date">{hackathon.timeframe}</p>
              <div className="two-col-row__body">
                <div className="hackathon-title-row">
                  <h3>{hackathon.title}</h3>
                  <span
                    className={`status-note ${isWinner ? "status-note--highlight" : ""}`}
                  >
                    {isWinner ? <Trophy size={13} /> : <Award size={13} />}
                    {hackathon.achievement}
                  </span>
                </div>
                <ul className="clean-bullets">
                  {hackathon.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                {hackathon.links ? (
                  <div className="inline-links inline-links--spaced">
                    {hackathon.links.map((link) => (
                      <a
                        href={link.href}
                        key={link.label}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={13} />
                        {link.label} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function PosterImage({ image }) {
  const [isMissing, setIsMissing] = useState(false);

  if (isMissing) {
    return (
      <div className="poster-placeholder">
        <span>Image coming soon</span>
        <small>{image.src}</small>
      </div>
    );
  }

  return (
    <OpenableImage
      src={image.src}
      alt={image.alt}
      caption={image.caption}
      onError={() => setIsMissing(true)}
    />
  );
}

function PostersPage() {
  return (
    <div className="page-stack">
      <header className="page-intro">
        <h1>Research Posters</h1>
        <p>
          Symposium posters and presentations from research internships and
          graduate AI system projects. Click any image to view full size.
        </p>
      </header>

      <div className="poster-stack">
        {posters.map((poster) => (
          <article className="poster-entry" key={poster.title}>
            <div className="poster-entry__meta">
              <span>
                <Calendar size={13} /> {poster.date}
              </span>
              <span>
                <MapPin size={13} /> {poster.symposium} · {poster.location}
              </span>
            </div>
            <h2>{poster.title}</h2>
            <p>{poster.description}</p>
            <div className="poster-grid">
              {poster.images.map((image) => (
                <figure className="poster-fig" key={image.src}>
                  <PosterImage image={image} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CVPage({ navigateTo }) {
  const cvTitles = [
    "Co-Wingman - Edge AI & Real-Time Speech Anxiety Detection",
    "Hurricane Ian Flood Assessment Agent",
    "Adversarial Jailbreak Detection System for LLMs",
    "PRISM - Product Risk Identification & Simulation Agent",
    "Medical Image Classification Using BiomedCLIP",
    "HushGrid - 3D AeroAcoustic Data Center Digital Twin",
    "FeedForward - AI Educational Discovery Platform",
    "RAMPART - Renewable Advection Mesh for Power Alert & Ramp Tracking",
  ];
  const selectedProjects = cvTitles
    .map((title) => projects.find((project) => project.title === title))
    .filter(Boolean);

  return (
    <div className="page-stack">
      <header className="cv-top" id="cv-overview">
        <div className="cv-top__row">
          <div>
            <h1>{profile.name}</h1>
            <p className="cv-top__role">
              AI/ML Researcher &amp; Software Engineer · {profile.location}
            </p>
          </div>
          <a
            className="cv-download"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            <Download size={14} /> Download PDF
          </a>
        </div>

        <p className="cv-top__summary">
          AI systems graduate student and software engineer working across applied
          research, production GenAI, multimodal systems, edge AI, and trustworthy
          machine learning. Expected M.S. graduation in May 2027.
        </p>

        <div className="profile-links">
          <a href={`mailto:${profile.email}`}>
            <Mail size={14} /> {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={14} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={14} /> LinkedIn
          </a>
          <a href={profile.scholar} target="_blank" rel="noreferrer">
            <GraduationCap size={14} /> Google Scholar
          </a>
          <a href={profile.orcid} target="_blank" rel="noreferrer">
            <CircleUserRound size={14} /> ORCID
          </a>
        </div>
      </header>

      <section className="content-section" id="education">
        <SectionHeading icon={GraduationCap} title="Education" />
        <div className="two-col-list">
          {education.map((item) => (
            <article className="two-col-row" key={`${item.date}-${item.title}`}>
              <p className="two-col-row__date">{item.date}</p>
              <div className="two-col-row__body">
                <h3>
                  {item.title}
                  {item.detail ? <span> · {item.detail}</span> : null}
                </h3>
                <p className="pub-venue">{item.organization}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="experience">
        <SectionHeading icon={Briefcase} title="Research & Engineering Experience" />
        <div className="two-col-list">
          {experiences.map((item) => (
            <article className="two-col-row" key={`${item.date}-${item.title}`}>
              <p className="two-col-row__date">{item.date}</p>
              <div className="two-col-row__body">
                <h3>
                  {item.title} <span>· {item.organization}</span>
                </h3>
                <ul className="clean-bullets">
                  {(item.cvBullets || [item.description]).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {item.links ? (
                  <div className="inline-links inline-links--spaced">
                    {item.links.map((link) => (
                      <a
                        href={link.href}
                        key={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="cv-projects">
        <SectionHeading
          icon={Cpu}
          title="Selected Projects"
          action={
            <a
              className="section-more"
              href="/projects"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/projects");
              }}
            >
              Complete archive <ArrowUpRight size={14} />
            </a>
          }
        />
        <div className="editorial-list">
          {selectedProjects.map((project) => (
            <ProjectRow key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="content-section" id="publications">
        <SectionHeading icon={BookOpen} title="Publications" />
        <div className="two-col-list">
          {publications.map((publication) => (
            <article className="two-col-row" key={publication.title}>
              <p className="two-col-row__date">{publication.year}</p>
              <div className="two-col-row__body">
                <h3>
                  <a
                    href={publication.read || publication.doi}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {publication.title} <ArrowUpRight size={14} />
                  </a>
                </h3>
                <PublicationAuthors authors={publication.authors} />
                <p className="pub-venue">{publication.venue}</p>
                <p>{publication.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="cv-achievements">
        <SectionHeading
          icon={Award}
          title="Honors & Achievements"
          action={
            <a
              className="section-more"
              href="/hackathons"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/hackathons");
              }}
            >
              Hackathons <ArrowUpRight size={14} />
            </a>
          }
        />
        <div className="two-col-list two-col-list--compact">
          {achievements.map((item) => (
            <div
              className="two-col-row two-col-row--compact"
              key={`${item.year}-${item.description}`}
            >
              <p className="two-col-row__date">{item.year}</p>
              <p className="two-col-row__items">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section" id="leadership">
        <SectionHeading icon={Users} title="Leadership & Service" />
        <div className="two-col-list">
          {leadership.map((item) => (
            <article
              className="two-col-row"
              key={`${item.title}-${item.organization}`}
            >
              <p className="two-col-row__date">{item.timeframe}</p>
              <div className="two-col-row__body">
                <h3>
                  {item.title} <span>· {item.organization}</span>
                </h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="skills">
        <SectionHeading icon={Wrench} title="Technical Skills" />
        <div className="two-col-list two-col-list--compact">
          {skills.slice(0, 5).map((group) => (
            <div className="two-col-row two-col-row--compact" key={group.title}>
              <p className="two-col-row__label">{group.title}</p>
              <p className="two-col-row__items">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [selectedImage, setSelectedImage] = useState(null);
  const normalizedPath = currentPath.replace(/\/$/, "") || "/";
  const currentPage =
    normalizedPath === "/projects"
      ? "projects"
      : normalizedPath === "/hackathons"
        ? "hackathons"
        : normalizedPath === "/posters"
          ? "posters"
          : normalizedPath === "/cv"
            ? "cv"
            : "home";

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const titles = {
      cv: `${profile.name} | Curriculum Vitae`,
      projects: `${profile.name} | Projects`,
      hackathons: `${profile.name} | Hackathons`,
      posters: `${profile.name} | Research Posters`,
      home: `${profile.name} | AI/ML Researcher`,
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  const navigateTo = (path) => {
    const [pathname, hash] = path.split("#");
    window.history.pushState({}, "", path);
    setCurrentPath(pathname || "/");

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 0);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <ImageModalContext.Provider value={setSelectedImage}>
      <div className="site-shell">
        <TopNav currentPage={currentPage} navigateTo={navigateTo} />
        <main className="site-main">
          {currentPage === "projects" ? (
            <ProjectsPage />
          ) : currentPage === "hackathons" ? (
            <HackathonsPage />
          ) : currentPage === "posters" ? (
            <PostersPage />
          ) : currentPage === "cv" ? (
            <CVPage navigateTo={navigateTo} />
          ) : (
            <HomePage navigateTo={navigateTo} />
          )}
        </main>
        <footer className="site-footer">
          <span>© 2026 {profile.name}</span>
          <span>
            <ImageIcon size={12} aria-hidden="true" />{" "}
            <a
              href="/posters"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/posters");
              }}
            >
              Research Posters
            </a>
          </span>
        </footer>
      </div>
      <ImageLightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </ImageModalContext.Provider>
  );
}
