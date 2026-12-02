import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Layers3,
  Sparkles,
  MapPinHouse,
  Workflow,
  HandCoins,
  PlaneTakeoff,
  HeartHandshake,
  CarFront,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Aiman Ali",
  initials: "AA",
  role: "Software Developer",
  location: "Pakistan · Open to opportunities",
  intro:
    "I build modern, scalable web applications with a focus on clean interfaces, reliable functionality, and thoughtful user experiences.",
  about:
    "I am a Software Developer with experience building frontend applications and product features across accounting, travel, eCommerce, and business platforms. I work with React, Next.js, JavaScript, and TypeScript, and enjoy collaborating with cross-functional teams to turn product requirements into responsive, maintainable interfaces.",
  email: "aimanaly48@gmail.com",
  linkedin: "https://www.linkedin.com/in/aiman-ali-75a875165/",
  github: "https://github.com/Aimanali48",
  resume: "/resume.pdf",
};

const experience = [
  {
    role: "Software Developer",
    company: "BerTech LLC (USA)",
    date: "Sep 2024 — Present",
    details:
      "Developing accounting applications with Next.js, React, and TypeScript. Building responsive interfaces with Tailwind CSS, integrating APIs, and collaborating on feature delivery, performance, and data management.",
  },
  {
    role: "Lead Frontend Developer",
    company: "Royal Cyber Inc.",
    date: "May 2022 — Aug 2024",
    details:
      "Led frontend development across products and projects, focusing on user-friendly interfaces, code quality, feature launches, urgent fixes, Bootstrap-based UI, and REST API integrations.",
  },
  {
    role: "Software Engineer",
    company: "Sastaticket.pk",
    date: "Aug 2019 — Apr 2022",
    details:
      "Contributed to frontend architecture and product development using React, Redux, and TypeScript. Built interfaces with Ant Design, Bootstrap, and Sass, integrated REST APIs, and worked in a Scrum team.",
  },
];

const projects = [
  {
    number: "01",
    name: "KeyView.ai",
    type: "AI-powered property operations",
    icon: MapPinHouse,
    description:
      "An AI platform for property operations, bringing together live camera feeds, property insights, automated reporting, and alerts for events such as traffic, maintenance, and safety incidents.",
    tags: ["AI", "Property technology", "Dashboards"],
    link: "https://keyview.ai/",
  },
  {
    number: "02",
    name: "BuoyHub",
    type: "Business operations platform",
    icon: Workflow,
    description:
      "A unified platform connecting business services including payroll, HR, benefits, managed IT, and CRM through one account and coordinated workflows.",
    tags: ["HR & payroll", "CRM", "Business platform"],
    link: "https://www.buoyhub.com/",
  },
  {
    number: "03",
    name: "Anchor Accounting Services",
    type: "Accounting platform",
    icon: HandCoins,
    description:
      "A platform helping businesses recover payroll tax credits and refunds, including FICA and WOTC, with a focus on compliance and audit-ready processes.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://www.anchoraccounting.net/",
  },
  {
    number: "04",
    name: "Sastaticket",
    type: "Travel platform",
    icon: PlaneTakeoff,
    description:
      "A travel booking platform offering Pakistani travelers a range of travel products and booking options.",
    tags: ["React", "Redux", "TypeScript"],
    link: "https://www.sastaticket.pk/",
  },
  {
    number: "05",
    name: "Autovizerz",
    type: "Automotive eCommerce",
    icon: CarFront,
    description:
      "A US-based automotive management and eCommerce application built for the automotive sector.",
    tags: ["React", "Automotive"],
    link: "https://autovizerz.app/",
  },
  {
    number: "06",
    name: "Charitag",
    type: "eCommerce & charitable giving",
    icon: HeartHandshake,
    description:
      "A Canadian based eCommerce platform connecting customers with merchants and enabling support for charitable initiatives.",
    tags: ["React", "Next.js", "TypeScript"],
    link: "https://www.charitag.com/merchants",
  },

  {
    number: "07",
    name: "Secura API",
    type: "API security tool",
    icon: ShieldCheck,
    description:
      "An API security tool designed to scan APIs for vulnerabilities and weaknesses.",
    tags: ["React", "API security"],
    link: "",
  },
  {
    number: "08",
    name: "Mule Migrator",
    type: "API migration solution",
    icon: TrendingUp,
    description:
      "A solution for migrating APIs from one runtime environment to another using the MuleSoft ecosystem.",
    tags: ["React", "MuleSoft"],
    link: "",
  },
  {
    number: "09",
    name: "DevConnector",
    type: "Developer community app",
    icon: Users,
    description:
      "A MERN-stack application where developers can create profiles, share posts, and connect with other developers.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://github.com/Aimanali48/DevConnector",
  },
];

const skills = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "HTML / CSS",
      "Sass",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    group: "State & backend",
    items: ["Redux", "Node.js", "REST APIs"],
  },
  {
    group: "Tools & practices",
    items: ["Git", "Unit Testing", "Scrum", "Jira", "Storybook"],
  },
];

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Home">
          {profile.initials}
          <span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {[
            ["About", "#about"],
            ["Experience", "#experience"],
            ["Work", "#work"],
            ["Skills", "#skills"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a
            style={{ color: "black" }}
            className="button button-primary"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            Resume <Download size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" /> SOFTWARE DEVELOPER · PAKISTAN
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              {profile.name}
              <span className="accent">.</span>
            </h1>

            <h2>{profile.role}</h2>

            <p className="hero-intro">{profile.intro}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="#contact">
                Let's talk <ArrowDown size={15} />
              </a>
            </div>

            <div className="hero-meta">
              <span>{profile.location}</span>
              <span className="meta-dot">✳</span>
              <span>Scroll to explore</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative abstract graphic">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="orbit-core">
              <span>{profile.initials}</span>
            </div>

            <div className="art-label label-top">
              SOFTWARE
              <br />
              DEVELOPMENT
            </div>

            <div className="art-label label-bottom">
              DESIGN · BUILD · DELIVER
            </div>

            <div className="art-cross">✳</div>
          </div>

          <div className="hero-bottom">
            <span>01 / 05</span>
            <span className="hero-line"></span>
            <span>PORTFOLIO — 2026</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-wrap section-block" id="about">
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title={
              <>
                Building for the web, with <em>purpose.</em>
              </>
            }
          />

          <div className="about-grid">
            <div className="about-mark">
              <span>“</span>
              <small>
                CURIOUS BY
                <br />
                DEFAULT
              </small>
            </div>

            <div className="about-content">
              <p className="large-copy">{profile.about}</p>

              <div className="strengths">
                <div>
                  <Code2 />
                  <h3>Develop</h3>
                  <p>
                    Modern, responsive interfaces and reusable frontend
                    components.
                  </p>
                </div>

                <div>
                  <Layers3 />
                  <h3>Integrate</h3>
                  <p>
                    API-connected applications and thoughtful product workflows.
                  </p>
                </div>

                <div>
                  <Sparkles />
                  <h3>Deliver</h3>
                  <p>
                    Maintainable code, collaboration, and continuous
                    improvement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section-wrap section-block" id="experience">
          <SectionHeading
            eyebrow="THE JOURNEY"
            title={
              <>
                Experience & <em>growth.</em>
              </>
            }
            copy="My professional experience building web products and delivering frontend solutions with cross-functional teams."
          />

          <div className="timeline">
            {experience.map((item, i) => (
              <article className="timeline-item" key={item.company}>
                <span className="timeline-index">0{i + 1}</span>

                <div className="timeline-main">
                  <div className="timeline-title">
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.company}</p>
                    </div>

                    <span style={{ fontSize: "14px" }}>{item.date}</span>
                  </div>

                  <p className="muted">{item.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section-wrap section-block" id="work">
          <SectionHeading
            eyebrow="SELECTED PROJECTS"
            title={
              <>
                Products I've helped <em>bring to life.</em>
              </>
            }
            copy="A selection of platforms and products from my professional experience. Visit the live websites to explore each product."
          />

          <div className="projects">
            {projects.map((project) => {
              const ProjectIcon = project.icon;

              const content = (
                <>
                  <div className="project-top">
                    <span>{project.number}</span>
                    <ArrowUpRight />
                  </div>

                  <div className="project-visual">
                    <ProjectIcon size={48} strokeWidth={1.4} />
                    <span>{project.type}</span>
                  </div>

                  <div className="project-info">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                    </div>

                    <ArrowUpRight className="project-arrow" />
                  </div>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </>
              );

              return project.link ? (
                <a
                  className={`project-card ${
                    project.featured ? "featured-project" : ""
                  }`}
                  href={project.link}
                  key={project.number}
                  target="_blank"
                  rel="noreferrer"
                >
                  {content}
                </a>
              ) : (
                <article className="project-card" key={project.number}>
                  {content}
                </article>
              );
            })}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section-wrap section-block" id="skills">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title={
              <>
                Tools of the <em>trade.</em>
              </>
            }
            copy="Technologies and practices I use to build, integrate, and maintain web applications."
          />

          <div className="skills-grid">
            {skills.map((skill, i) => (
              <div className="skill-group" key={skill.group}>
                <span className="skill-num">0{i + 1}</span>
                <h3>{skill.group}</h3>

                <div className="skill-list">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">WHAT'S NEXT?</span>

            <h2>
              Have something
              <br />
              good in <em>mind?</em>
            </h2>

            <p>
              I'm always happy to connect, exchange ideas, and explore
              meaningful opportunities.
            </p>

            <a
              className="button button-primary contact-button"
              href={`mailto:${profile.email}`}
            >
              Get in touch <ArrowUpRight size={18} />
            </a>

            <div className="contact-details">
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} />
                {profile.email}
              </a>

              <div>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} />
                  LinkedIn
                </a>

                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          {profile.initials}
          <span>.</span>
        </a>

        <span>Designed & built with care.</span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
