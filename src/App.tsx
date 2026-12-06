import { useEffect, useState } from "react";
import HrmsCaseStudy from "./HrmsCaseStudy";

const BASE_URL = import.meta.env.BASE_URL;
const BASE_PATH = BASE_URL === "/" ? "" : BASE_URL.replace(/\/$/, "");
const A = `${BASE_URL}assets`;

type Page = "work" | "about" | "hrms" | "bash";
type TransitionKind = "page" | "project";

declare global {
  interface Document {
    startViewTransition?: (
      update: () => void | Promise<void>,
    ) => { finished: Promise<void> };
  }
}

const workItems = [
  {
    image: "75a32.png",
    title: "Refactoring an Existing HRMS System for Scalability",
    type: "Design System",
    year: "2026",
    page: "hrms" as Page,
  },
  {
    image: "f2c7e.png",
    title: "Hardscapes",
    type: "Website Design",
    year: "2025",
  },
  {
    image: "6610c.png",
    title: "Project Management System",
    type: "Website Design",
    year: "2025",
    page: "bash" as Page,
  },
  {
    image: "4b40e.png",
    title: "Project Management System",
    type: "Mobile App",
    year: "2023",
  },
];

function navigate(page: Page, transitionKind: TransitionKind = "page") {
  const path = `${BASE_PATH}${page === "work" ? "/" : `/${page}`}`;
  const updatePage = () => {
    history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!document.startViewTransition || reduceMotion) {
    updatePage();
    return;
  }

  document.documentElement.dataset.transition = transitionKind;
  const transition = document.startViewTransition(async () => {
    updatePage();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  });

  transition.finished.finally(() => {
    delete document.documentElement.dataset.transition;
  });
}

function Logo() {
  return (
    <button className="logo" aria-label="Go to work" onClick={() => navigate("work")}>
      <img src={`${A}/d93e0.svg`} alt="" />
    </button>
  );
}

function Header({ current }: { current: "work" | "about" }) {
  return (
    <header className="site-header">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-pair">
          <button className={current === "work" ? "active" : ""} onClick={() => navigate("work")}>
            Work
          </button>
          <button className={current === "about" ? "active" : ""} onClick={() => navigate("about")}>
            About
          </button>
        </div>
        <a className="resume-link" href="#resume">
          Resume
        </a>
      </nav>
      <a className="mobile-resume" href="#resume">
        Resume
      </a>
    </header>
  );
}

function BottomNav({ current }: { current: "work" | "about" }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <button className={current === "work" ? "active" : ""} onClick={() => navigate("work")}>
        <img src={`${A}/14861.svg`} alt="" />
        <span>Work</span>
      </button>
      <button className={current === "about" ? "active" : ""} onClick={() => navigate("about")}>
        <img src={`${A}/116e6.svg`} alt="" />
        <span>About</span>
      </button>
    </nav>
  );
}

function Intro() {
  return (
    <section className="intro">
      <div className="portrait">
        <img className="portrait-base" src={`${A}/26cc8.png`} alt="" />
        <img className="portrait-person" src={`${A}/b2f8e.png`} alt="Edmund Loke" />
      </div>
      <div>
        <h1>
          <span>Hey there!</span> Edmund here.
        </h1>
        <p>A UI/UX designer with over 2 years experience, I focus on crafting intuitive user interfaces and enhancing user experiences.</p>
      </div>
    </section>
  );
}

function Footer() {
  return <footer>2026 edmund loke. All rights reserved.</footer>;
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "socials compact" : "socials"}>
      <a href="https://www.linkedin.com" aria-label="LinkedIn">
        <img src={`${A}/293bc.svg`} alt="" />
      </a>
      <a href="mailto:hello@example.com" aria-label="Email">
        <img src={`${A}/8bec8.svg`} alt="" />
      </a>
    </div>
  );
}

function WorkPage() {
  return (
    <div className="page">
      <main className="main-shell">
        <Header current="work" />
        <Intro />
        <section className="work-grid" aria-label="Selected work">
          {workItems.map((item, index) => (
            <button
              className={`project-card card-${index + 1}`}
              key={`${item.title}-${item.year}`}
              onClick={() => item.page && navigate(item.page, "project")}
            >
              <div className="project-image">
                <img src={`${A}/${item.image}`} alt="" />
              </div>
              <div className="project-info">
                <strong>{item.title}</strong>
                <div>
                  <span>{item.type}</span>
                  <em>{item.year}</em>
                </div>
              </div>
            </button>
          ))}
        </section>
        <section className="connect">
          <h2>
            <span>That’s it.</span> Let’s Connect!
          </h2>
          <SocialLinks />
        </section>
        <Footer />
      </main>
      <BottomNav current="work" />
    </div>
  );
}

const aboutCopy = (
  <>
    <p>
      With over two years of dedicated experience as a UI/UX designer, I have honed my skills in crafting intuitive user interfaces that not only captivate users but also enhance their overall experience. My passion lies in understanding user needs and behaviors, allowing me to create designs that are both functional and aesthetically pleasing. I thrive on the challenge of improving user interactions and ensuring that every touchpoint is seamless and engaging.
    </p>
    <p>
      In addition to my design expertise, I actively seek feedback from users and stakeholders to refine my work. This collaborative approach not only enriches my designs but also fosters a sense of community among users. I believe that great design is a result of listening and adapting, and I am committed to creating solutions that resonate with users and meet their evolving needs.
    </p>
    <p>
      In addition to my design expertise, I actively seek feedback from users and stakeholders to refine my work. This collaborative approach not only enriches my designs but also fosters a sense of community among users. I believe that great design is a result of listening and adapting, and I am committed to creating solutions that resonate with users and meet their evolving needs.
    </p>
  </>
);

function AboutPage() {
  const [vinylPlaying, setVinylPlaying] = useState(true);

  return (
    <div className="page">
      <main className="main-shell">
        <Header current="about" />
        <section className="about-stack">
          <article className="about-card">
            <div className="about-hero">
              <img className="about-bg" src={`${A}/b2f8e.png`} alt="" />
              <div className="portrait about-portrait">
                <img className="portrait-base" src={`${A}/26cc8.png`} alt="" />
                <img className="portrait-person" src={`${A}/b2f8e.png`} alt="Edmund Loke" />
              </div>
            </div>
            <div className="about-copy">
              <h1>
                <span>Hey there!</span> Edmund here.
              </h1>
              {aboutCopy}
            </div>
          </article>
          <section className="music-card">
            <button
              type="button"
              className="record"
              aria-label={vinylPlaying ? "Pause vinyl" : "Play vinyl"}
              aria-pressed={vinylPlaying}
              onClick={() => setVinylPlaying((playing) => !playing)}
            >
              <span className={`record-disc ${vinylPlaying ? "is-spinning" : ""}`}>
                <img src={`${A}/55311.svg`} alt="" />
              </span>
            </button>
            <div className="playlist">
              <iframe
                title="启示录 on Apple Music"
                allow="autoplay *; encrypted-media *;"
                frameBorder="0"
                height="450"
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                src="https://embed.music.apple.com/my/album/%E5%90%AF%E7%A4%BA%E5%BD%95/1641502284"
              />
            </div>
          </section>
          <section className="about-panels">
            <article className="philosophy">
              <img src={`${A}/c29ae.svg`} alt="" />
              <h2>
                The horizon isn’t the end. It’s where the <strong>next idea</strong> begins.
              </h2>
              <p>- my philosophy</p>
            </article>
            <article className="say-hi">
              <h2>
                Made it this far?
                <br />
                <strong>Might as well say hi.</strong>
              </h2>
              <SocialLinks compact />
            </article>
          </section>
        </section>
        <Footer />
      </main>
      <BottomNav current="about" />
    </div>
  );
}

type CaseData = {
  kind: "hrms" | "bash";
  cover: string;
  year: string;
  title: string;
  tags: string[];
  intro: string;
  images: string[];
};

const cases: Record<"hrms" | "bash", CaseData> = {
  hrms: {
    kind: "hrms",
    cover: "75a32.png",
    year: "2026",
    title: "Refactoring an Existing HRMS System for Scalability",
    tags: ["Design System", "HRMS", "Ongoing"],
    intro:
      "I was tasked with redesigning an existing HRMS platform to improve usability, consistency, and scalability. The work grew into a reusable design system that could support future product development.",
    images: ["263c3.png", "5ef81.png", "dee39.png", "bda1f.png", "1e16e.png", "dd631.png", "40820.png", "0fa3c.png", "7ca5a.png", "9fe8c.png", "90d1e.png", "93f02.png"],
  },
  bash: {
    kind: "bash",
    cover: "d30f0.png",
    year: "2024",
    title: "Bash - Networking Site",
    tags: ["Website Design", "Completed"],
    intro:
      "This project involves designing and developing a networking website using Wix Studio (no-code tool), enabling members to register for events through the contact form and explore the organization’s past and current events.",
    images: ["0b0e1.png", "55f7e.png", "b4e9e.png", "73fd3.png", "98a91.png", "3a707.png", "3ad89.png", "4c074.png", "146f7.png", "d54ef.png"],
  },
};

function DetailHeader() {
  return (
    <header className="detail-header">
      <button aria-label="Back to work" onClick={() => navigate("work")}>
        <img src={`${A}/8fab5.svg`} alt="" />
      </button>
      <a href="#case-study">Download PDF</a>
    </header>
  );
}

function CaseStudy({ type }: { type: "hrms" | "bash" }) {
  const data = cases[type];
  const hrms = type === "hrms";
  return (
    <div className="page case-page">
      <main className="case-shell">
        <DetailHeader />
          <article className={`case-card case-card-${type}`} id="case-study">
          <div className="case-cover">
            <img src={`${A}/${data.cover}`} alt="" />
          </div>
          <div className="case-content">
            <header className="case-title">
              <span>{data.year}</span>
              <h1>{data.title}</h1>
              <div className="tags">
                {data.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </header>
            {hrms && (
              <dl className="project-facts">
                <div>
                  <dt>Company</dt>
                  <dd>Confidential</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>HRMS team</dd>
                </div>
                <div>
                  <dt>My Role</dt>
                  <dd>UI/UX Designer</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>Figma</dd>
                </div>
              </dl>
            )}
            <section className="case-section">
              <h2>{hrms ? "About this project" : "Defining the Brand Identity"}</h2>
              <p>{data.intro}</p>
            </section>
            {!hrms && (
              <section className="identity-grid">
                {[
                  ["Colour palette", "A modern cyan-green palette creates a fresh, approachable visual identity."],
                  ["Typography", "Space Grotesk gives the experience a contemporary and highly readable voice."],
                  ["Components", "Reusable components keep layouts consistent across every page and breakpoint."],
                ].map(([title, text], index) => (
                  <article key={title}>
                    <img src={`${A}/${data.images[index]}`} alt="" />
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </section>
            )}
            <section className="case-section">
              <h2>{hrms ? "Challenge" : "Defining the Design"}</h2>
              <p>
                {hrms
                  ? "The existing product had grown without a shared visual language. Inconsistent patterns, fragmented components, and limited documentation made every new feature harder to design and maintain."
                  : "After establishing the style guide, the focus moved to building flexible page templates and a clear hierarchy that helps visitors discover events and connect with the community."}
              </p>
            </section>
            <section className="showcase">
              {data.images.slice(hrms ? 0 : 3).map((image, index) => (
                <figure key={image} className={index % 3 === 0 ? "wide" : ""}>
                  <img src={`${A}/${image}`} alt="" />
                  <figcaption>
                    {hrms
                      ? ["Audit and inventory", "Foundations", "Core components", "Calendar patterns", "Responsive states", "System documentation"][index] || "Design system exploration"
                      : ["Home page", "Event page", "Contact page", "Mobile experience", "Responsive components", "Final website"][index] || "Website exploration"}
                  </figcaption>
                </figure>
              ))}
            </section>
            <section className="case-section closing">
              <h2>{hrms ? "Outcomes" : "Going Forward"}</h2>
              <p>
                The final direction creates a coherent, scalable foundation that is easier for the team to use and simpler for people to understand. It gives future work a clear starting point rather than another one-off solution.
              </p>
              <button onClick={() => navigate("work")}>Back to work</button>
            </section>
          </div>
        </article>
        <Footer />
      </main>
    </div>
  );
}

function pathToPage(): Page {
  const relativePath =
    BASE_PATH && location.pathname.startsWith(BASE_PATH)
      ? location.pathname.slice(BASE_PATH.length)
      : location.pathname;
  const path = relativePath.replaceAll("/", "");
  return path === "about" || path === "hrms" || path === "bash" ? path : "work";
}

export default function App() {
  const [page, setPage] = useState<Page>(pathToPage);

  useEffect(() => {
    const update = () => setPage(pathToPage());
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);

  if (page === "about") return <AboutPage />;
  if (page === "hrms")
    return <HrmsCaseStudy onBack={() => navigate("work", "project")} />;
  if (page === "bash") return <CaseStudy type="bash" />;
  return <WorkPage />;
}
