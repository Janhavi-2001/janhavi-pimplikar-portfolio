import mergeArtwork from "../../public/assets/merge-minimal.asset.json";
import foodArtwork from "../../public/assets/food-minimal.asset.json";
import driverArtwork from "../../public/assets/driver-minimal.asset.json";
import translationArtwork from "../../public/assets/translation-minimal.asset.json";
import pipelineArtwork from "../../public/assets/pipeline-minimal.asset.json";
import asuLogo from "../../public/assets/asu-logo.asset.json";
import thryvLogo from "../../public/assets/thryv-logo.asset.json";
import fairShareLogo from "../../public/assets/fairshare-logo.asset.json";
import resumeAsset from "../../public/assets/janhavi-resume-updated.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Github,
  Linkedin,
  X,
  Menu,
  Code2,
  Braces,
  Layers,
  Sparkles,
  Terminal,
  GraduationCap,
  Mail,
  Languages,
  Sun,
  Moon,
} from "lucide-react";
import { nextTheme, type Theme } from "../lib/theme";
import { portfolioAssetUrl } from "../lib/assets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janhavi Pimplikar — Software Engineer" },
      {
        name: "description",
        content:
          "Recent software engineering graduate. Exploring thoughtful software, creative solutions, and new opportunities.",
      },
      { property: "og:title", content: "Janhavi Pimplikar — Software Engineer" },
      {
        property: "og:description",
        content: "A little curiosity. A lot of code. Explore Janhavi's software engineering portfolio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const resumeUrl = portfolioAssetUrl(resumeAsset.url);
const asuLogoUrl = portfolioAssetUrl(asuLogo.url);
const thryvLogoUrl = portfolioAssetUrl(thryvLogo.url);
const fairShareLogoUrl = portfolioAssetUrl(fairShareLogo.url);
const projects = [
  {
    name: "MergeIt: Merge Conflict Resolution System",
    kind: "AI · DEVELOPER TOOL",
    description:
      "Helping developers resolve merge conflicts with AI. Co-engineered with a team of four, achieving 84% task completion across 50 evaluated resolutions.",
    tags: ["Preact", "FastAPI", "LLM APIs", "Prompt Engineering", "Docker"],
    theme: "flow",
    number: "01",
    detail:
      "Co-engineered an AI-based merge conflict resolution system in a team of four using Preact, FastAPI, LLM APIs, and prompt engineering. Achieved an 84% task completion rate across 50 evaluated AI resolutions.",
    metric: "84%",
    caption: "TASK COMPLETION",
    image: portfolioAssetUrl(mergeArtwork.url),
    imageAlt: "Minimal diagram of two code branches converging into a resolved merge",
  },
  {
    name: "FoodPriceNet: Ontological Modeling of Food Price Dynamics",
    kind: "SEMANTIC WEB · PUBLISHED RESEARCH · IEEE",
    description:
      "Connecting the dots behind food inflation. Led a five-member team to model price dynamics across 10+ food categories with a semantic knowledge graph.",
    tags: ["React.js", "Flask", "Apache Jena Fuseki", "SPARQL", "Docker"],
    theme: "commit",
    number: "02",
    detail:
      "Led a five-member team to build a semantic knowledge graph modeling price inflation dynamics across more than 10 food categories. Built with React.js, Flask, Apache Jena Fuseki, and SPARQL. Presented at the Semantic Data Integration Workshop (SDI 2026), with results published in IEEE Xplore.",
    metric: "10+",
    caption: "FOOD CATEGORIES",
    image: portfolioAssetUrl(foodArtwork.url),
    imageAlt: "Minimal food-category knowledge graph with a price trend line",
  },
  {
    name: "Inattentive Driver Identification Smart System",
    kind: "COMPUTER VISION · PUBLISHED RESEARCH · SPRINGER",
    description:
      "Recognizing distracted driving through deep learning. Collaborated in a team of four to achieve 95% testing accuracy on a custom image dataset.",
    tags: ["Python", "TensorFlow", "Keras"],
    theme: "mindful",
    number: "03",
    detail:
      "Inattentive Driver Identification Smart System: collaborated with a team of four to classify distracted driving behaviors in a custom image dataset, achieving 95% testing accuracy using Python, TensorFlow, and Keras. Results published in Lecture Notes in Networks and Systems (LNNS), Springer, Singapore.",
    metric: "95%",
    caption: "TESTING ACCURACY",
    image: portfolioAssetUrl(driverArtwork.url),
    imageAlt: "Minimal driver illustration with a computer vision attention detection frame",
  },
  {
    name: "TransManage",
    kind: "AI · TRANSLATION MANAGEMENT · PROTOTYPE",
    description:
      "A simple AI-assisted translation management prototype. Organizes multilingual content across projects and pages, with review workflows and translator feedback.",
    tags: ["React.js", "Spring Boot", "REST APIs", "JSON", "PostgreSQL", "Docker", "LLM APIs"],
    theme: "flow",
    number: "04",
    detail:
      "An AI-assisted translation management system prototype built with React.js and Spring Boot. Its four-tier hierarchy—Project → Page → TranslationKey → Translation—uses foreign keys, JPA mappings, constraints, and validation to preserve data integrity. Translations move from PENDING to IN_REVIEW, then REJECTED or APPROVED. Created/updated timestamps, translator notes, and flexible key types such as TITLE, TEXT, and BUTTON support content organization, quality review, and collaboration across multiple projects. Uses REST APIs, JSON, PostgreSQL, Docker containerization, and LLM APIs.",
    metric: "4",
    caption: "CONTENT TIERS",
    image: portfolioAssetUrl(translationArtwork.url),
    imageAlt: "Minimal document translation diagram with a review and approval workflow",
  },
  {
    name: "Neo4j–Kafka Pipeline",
    kind: "DATA STREAMING · CONTAINERIZED DEMO",
    description:
      "Streamlining data processing with a Neo4j–Kafka–Kubernetes pipeline. Streams sample Python events through Kafka into Neo4j to persist and visualize relationships.",
    tags: ["Python", "Kafka", "Neo4j", "Kubernetes", "Docker", "Zookeeper", "Helm"],
    theme: "mindful",
    number: "05",
    detail:
      "Streamlining Data Processing Using a Neo4j–Kafka–Kubernetes Pipeline: a lightweight demo that streams sample events from a Python producer into Kafka, then persists and visualizes relationships in Neo4j through a connector. Includes a minimal interface, a sanity-test harness, Docker artifacts, and Kubernetes manifests for Kafka, Zookeeper, and Neo4j. The setup uses Minikube for a local cluster and Helm for Neo4j deployment, with connector configuration and service access for running the pipeline locally or in a cluster.",
    metric: "→",
    caption: "EVENTS TO RELATIONSHIPS",
    image: portfolioAssetUrl(pipelineArtwork.url),
    imageAlt: "Minimal event stream moving through a message queue into a connected graph",
  },
];

function Portfolio() {
  const [introVisible, setIntroVisible] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => setIntroVisible(false);
    if (preference.matches) dismiss();
    const timer = window.setTimeout(dismiss, 2300);
    preference.addEventListener("change", dismiss);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", dismiss);
    };
  }, []);
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    return () => document.documentElement.classList.remove("dark");
  }, [theme]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 8);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);
  const [artworkPaused, setArtworkPaused] = useState(false);
  const [dialog, setDialog] = useState<{ title: string; content: string } | null>(null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".portfolio .section-label, .portfolio .about-content h2, .portfolio .about-description, .portfolio .language-fact, .portfolio .section-heading, .portfolio .sample-note, .portfolio .project-card, .portfolio .skill-item, .portfolio .experience-grid article, .portfolio .education-row, .portfolio .contact-heading, .portfolio .contact-bottom",
      ),
    );
    let observer: IntersectionObserver | undefined;
    function clearMotion() {
      observer?.disconnect();
      targets.forEach((target) => {
        target.classList.remove("reveal-pending", "reveal-visible");
        target.style.removeProperty("--reveal-delay");
      });
    }
    function startMotion() {
      clearMotion();
      if (preference.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("reveal-visible");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.08 },
      );
      targets.forEach((target, index) => {
        target.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
        if (target.getBoundingClientRect().top >= window.innerHeight) {
          target.classList.add("reveal-pending");
        }
        observer?.observe(target);
      });
    }
    startMotion();
    preference.addEventListener("change", startMotion);
    return () => {
      preference.removeEventListener("change", startMotion);
      clearMotion();
    };
  }, []);
  useEffect(() => {
    if (!dialog) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") setDialog(null);
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [dialog]);
  const contact = () => {
    window.location.href = "mailto:jpimplikar26@gmail.com";
  };
  return (
    <div className="portfolio" data-hydrated={hydrated ? "true" : "false"}>
      {introVisible && (
        <div className="portfolio-intro" aria-hidden="true" data-testid="portfolio-intro">
          <div className="intro-content">
            <span className="intro-eyebrow">SOFTWARE ENGINEER</span>
            <p className="intro-name">
              Janhavi Pimplikar<span>.</span>
            </p>
            <div className="intro-track">
              <span />
            </div>
            <span className="intro-caption">A little curiosity. A lot of code.</span>
          </div>
        </div>
      )}
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <a className="wordmark" href="#home" aria-label="Janhavi home">
          jp<span>.</span>
        </a>
        <nav aria-label="Main navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {[
            ["About", "about"],
            ["Projects", "projects"],
            ["Skills", "skills"],
            ["Experience", "experience"],
            ["Education", "education"],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <div className="header-controls">
          <button
            className="theme-toggle"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            onClick={() => setTheme(nextTheme)}
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span /> OPEN TO SOFTWARE ENGINEERING ROLES
            </div>
            <p className="hero-intro">
              Hey, I’m Janhavi <span className="wave">✳</span>
            </p>
            <h1>
              Curiosity.
              <br />
              Code.
              <br />
              <span>A little spark.</span>
            </h1>
            <p className="hero-description">
              A recent software engineering graduate turning
              <br className="desktop-break" /> thoughtful ideas into purposeful digital experiences.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button-primary">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a className="button-text" href={resumeUrl} target="_blank" rel="noopener noreferrer">
                View résumé <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="hero-note">
              <span className="mini-line" /> A fresh perspective. A builder’s mindset.
            </div>
          </div>
          <div className={`hero-art${artworkPaused ? " artwork-paused" : ""}`}>
            <div className="art-scene" aria-hidden="true">
              <div className="art-grid" />
              <span className="art-cross cross-one">+</span>
              <span className="art-cross cross-two">+</span>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="electric-sphere">
                <div className="sphere-core" />
              </div>
              <div className="code-float">
                <Braces size={25} />
              </div>
              <div className="spark-float">
                <Sparkles size={23} />
              </div>
              <div className="art-caption">
                <span /> IDEAS → SOMETHING REAL
              </div>
              <span className="art-coordinate">01 / IN THE MAKING</span>
            </div>
            <button
              className="art-motion-toggle"
              aria-label={artworkPaused ? "Resume artwork animation" : "Pause artwork animation"}
              onClick={() => setArtworkPaused((paused) => !paused)}
            >
              {artworkPaused ? "Resume motion" : "Pause motion"}
            </button>
          </div>
          <a href="#about" className="scroll-cue">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
          <span className="hero-side-note">BUILT WITH INTENTION, ALWAYS.</span>
        </section>
        <section id="about" className="about section-wrap">
          <div className="section-label">
            <span>01 / ABOUT ME</span>
            <span className="tiny-star">✳</span>
          </div>
          <div className="about-content">
            <h2>
              More than code.
              <br />
              <span>A mind that connects dots.</span>
            </h2>
            <div className="about-description">
              <p>
                I’m Janhavi Pimplikar, a software engineering graduate from Arizona State University, based in Tempe,
                Arizona. I turn curiosity into software that makes a difference.
              </p>
              <p>
                From customer-facing features at Thryv to AI-powered developer tools and published research, I enjoy
                connecting clean engineering with real-world problems. I’m ready for my next chapter in software
                engineering.
              </p>
              <div className="about-chips">
                <span>
                  <Code2 size={15} /> Builder at heart
                </span>
                <span>
                  <Sparkles size={15} /> Always learning
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="projects" className="projects section-wrap">
          <div className="section-label">02 / SELECTED WORK</div>
          <div className="section-heading">
            <h2>
              Ideas, brought to life<span className="accent-dot">.</span>
            </h2>
            <span>
              A few things I’ve been exploring <ArrowDown size={15} />
            </span>
          </div>
          <p className="sample-note">
            AI-powered tools, translation systems, data pipelines, and published research. Visuals are conceptual
            illustrations, not project screenshots.
          </p>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <button
                  className={`project-visual ${project.theme}`}
                  aria-label={`Explore ${project.name}`}
                  onClick={() => setDialog({ title: project.name, content: project.detail })}
                >
                  <span className="project-open">
                    <ArrowUpRight size={19} />
                  </span>
                  <img
                    className="project-image"
                    src={project.image}
                    alt={project.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                  />
                  <div className="project-metric">
                    <strong>{project.metric}</strong>
                    <span>{project.caption}</span>
                  </div>
                </button>
                <div className="project-meta">{project.kind}</div>
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <button
                    aria-label={`Read about ${project.name}`}
                    onClick={() => setDialog({ title: project.name, content: project.detail })}
                  >
                    <ArrowUpRight size={20} />
                  </button>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="skills section-wrap">
          <div className="section-label">03 / MY TOOLKIT</div>
          <div className="section-heading">
            <h2>
              The tools behind the ideas<span className="accent-dot">.</span>
            </h2>
            <span>Learning never stops.</span>
          </div>
          <p className="sample-note">Built through coursework, internships, and hands-on research.</p>
          <div className="skills-grid">
            {[
              { icon: Braces, title: "Languages", items: "Java · Python · JavaScript · SQL" },
              { icon: Layers, title: "Frontend", items: "React.js · Vue.js · Bootstrap · Laravel" },
              { icon: Terminal, title: "Backend & data", items: "FastAPI · Flask · PostgreSQL · MySQL" },
              { icon: Sparkles, title: "AI, ML & data", items: "TensorFlow · Keras · LLM APIs · Prompt Engineering" },
              {
                icon: Code2,
                title: "Tools & technologies",
                items: "Git/GitHub · Docker · Kubernetes · REST APIs · GraphQL · JIRA · GitHub Copilot · Claude Code",
              },
              {
                icon: GraduationCap,
                title: "Engineering practices",
                items: "Data Structures & Algorithms · OOP · Agile/Scrum · CI/CD · Unit Testing · Code Review",
              },
            ].map((item) => (
              <div className="skill-item" key={item.title}>
                <item.icon size={22} />
                <h3>{item.title}</h3>
                <p>{item.items}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="experience" className="experience section-wrap">
          <div className="section-label">04 / PROFESSIONAL & ACADEMIC EXPERIENCE</div>
          <div className="section-heading">
            <h2>
              Building. Teaching. Growing<span className="accent-dot">.</span>
            </h2>
            <span className="experience-order">Most recent first</span>
          </div>
          <div className="experience-grid experience-timeline">
            <article className="experience-item academic-experience">
              <span className="experience-date">OCT 2026 — DEC 2026</span>
              <span className="experience-rail" aria-hidden="true" />
              <div className="experience-content">
                <div className="experience-company">
                  <span className="experience-logo">
                    <img src={asuLogoUrl} alt="" loading="lazy" decoding="async" width={303} height={234} />
                  </span>
                  <h3>Arizona State University</h3>
                </div>
                <span className="experience-role">Instructional Assistant</span>
                <p>
                  <strong>SER 316</strong> · Software Enterprise I: Construction &amp; Transition Evaluated technical
                  assignments for 50+ students, assessing software development workflows, code quality, design
                  strategies, and code refactoring.
                </p>
              </div>
            </article>
            <article className="experience-item academic-experience">
              <span className="experience-date">AUG 2026 — DEC 2026</span>
              <span className="experience-rail" aria-hidden="true" />
              <div className="experience-content">
                <div className="experience-company">
                  <span className="experience-logo">
                    <img src={asuLogoUrl} alt="" loading="lazy" decoding="async" width={303} height={234} />
                  </span>
                  <h3>Arizona State University</h3>
                </div>
                <span className="experience-role">Course Grader</span>
                <p>
                  <strong>SER 315</strong> · Software Enterprise I: Tools &amp; Process
                  <br />
                  <strong>SER 531</strong> · Semantic Web Engineering
                </p>
              </div>
            </article>
            <article className="experience-item">
              <span className="experience-date">
                MAY 2026 — AUG 2026<span className="experience-meta">Tempe, AZ</span>
              </span>
              <span className="experience-rail" aria-hidden="true" />
              <div className="experience-content">
                <div className="experience-company">
                  <span className="experience-logo">
                    <img src={thryvLogoUrl} alt="" loading="lazy" decoding="async" width={1577} height={631} />
                  </span>
                  <h3>Thryv Inc.</h3>
                </div>
                <span className="experience-role">Technology Intern</span>
                <p>
                  Migrated GraphQL integrations to reusable Vue.js composables across 15+ files. Expanded Nylas-powered
                  messaging, shipped enhancements across 8+ application areas, and supported email disconnection across
                  5+ providers.
                </p>
              </div>
            </article>
            <article className="experience-item academic-experience">
              <span className="experience-date">MAR 2026 — MAY 2026</span>
              <span className="experience-rail" aria-hidden="true" />
              <div className="experience-content">
                <div className="experience-company">
                  <span className="experience-logo">
                    <img src={asuLogoUrl} alt="" loading="lazy" decoding="async" width={303} height={234} />
                  </span>
                  <h3>Arizona State University</h3>
                </div>
                <span className="experience-role">Instructional Assistant &amp; Course Grader</span>
                <p>
                  <strong>CSE 566</strong>
                  <br />
                  Software Project, Process, and Quality Management
                </p>
              </div>
            </article>
            <article className="experience-item">
              <span className="experience-date">
                NOV 2023 — AUG 2024<span className="experience-meta">Pune, India</span>
              </span>
              <span className="experience-rail" aria-hidden="true" />
              <div className="experience-content">
                <div className="experience-company">
                  <span className="experience-logo">
                    <img src={fairShareLogoUrl} alt="" loading="lazy" decoding="async" width={600} height={106} />
                  </span>
                  <h3>Fair Share IT Services Pvt. Ltd.</h3>
                </div>
                <span className="experience-role">Software Development Intern</span>
                <p>
                  Built a holiday management portal with Laravel and MySQL, developed 4+ responsive interfaces with
                  Bootstrap, and contributed to a 28% increase in organic search visibility through technical
                  improvements.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section id="education" className="education section-wrap">
          <div className="section-label">05 / THE FOUNDATION</div>
          <div className="education-row">
            <div>
              <GraduationCap size={28} />
              <h2>
                A strong foundation.
                <br />
                <span>An open-ended future.</span>
              </h2>
            </div>
            <div className="education-details">
              <h3>M.S. in Software Engineering</h3>
              <p>Arizona State University · Jan 2025 – Dec 2026</p>
              <h3 className="second-degree">B.E. in Computer Engineering</h3>
              <p>University of Pune · Aug 2019 – Jul 2023</p>
            </div>
          </div>
        </section>
        <section className="language-fact section-wrap" aria-labelledby="language-fact-title">
          <Languages size={30} aria-hidden="true" />
          <div>
            <span className="fact-eyebrow">A LITTLE FUN FACT</span>
            <h3 id="language-fact-title">Not all my languages are programming languages.</h3>
            <p>I love languages! I’m JLPT N3 certified in Japanese and currently a beginner in Mandarin.</p>
            <div className="language-badges">
              <span>Japanese · JLPT N3 certified</span>
              <span>Mandarin · Beginner</span>
            </div>
          </div>
        </section>
        <section id="contact" className="contact section-wrap">
          <div className="section-label">06 / WHAT’S NEXT?</div>
          <div className="contact-heading">
            <h2>
              Great things start
              <br />
              with a <span>hello.</span>
              <span className="contact-spark">✳</span>
            </h2>
            <button className="contact-arrow" aria-label="Get in touch" onClick={contact}>
              <ArrowUpRight size={43} />
            </button>
          </div>
          <div className="contact-bottom">
            <p>
              Have an opportunity, an idea, or just want to say hi?
              <br />
              I’d love to hear from you.
            </p>
            <a className="button-primary" href="mailto:jpimplikar26@gmail.com">
              Let’s connect <Mail size={17} />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div>
          <a className="wordmark" href="#home" aria-label="Back to top">
            jp<span>.</span>
          </a>
          <span>© {new Date().getFullYear()} Janhavi Pimplikar</span>
        </div>
        <span className="footer-note">A little curiosity. A lot of code.</span>
        <div className="socials">
          <a href="mailto:jpimplikar26@gmail.com" aria-label="Email Janhavi">
            <Mail size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/janhavi-pimplikar/"
            target="_blank"
            rel="noreferrer"
            aria-label="Janhavi on LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <a href="#home" aria-label="Scroll to top">
            <ArrowUpRight size={20} />
          </a>
        </div>
      </footer>
      {dialog && (
        <div className="dialog-backdrop" onClick={() => setDialog(null)}>
          <section
            className="detail-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className="dialog-close"
              aria-label="Close dialog"
              onClick={() => setDialog(null)}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  e.currentTarget.focus();
                }
              }}
            >
              <X size={22} />
            </button>
            <span className="dialog-spark">✳</span>
            <h2 id="dialog-title">{dialog.title}</h2>
            <p>{dialog.content}</p>
          </section>
        </div>
      )}
    </div>
  );
}
