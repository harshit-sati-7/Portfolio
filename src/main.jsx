import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Cpu, Layers3, Workflow, ExternalLink, Sparkles
} from "lucide-react";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    type: "PYTHON · NLP",
    title: "Byte-Level BPE Tokenizer",
    description: "A from-scratch byte-pair encoding tokenizer with regex pre-tokenization, vocabulary and merge persistence, plus multilingual encode/decode support.",
    tags: ["Python", "Tokenization", "Streamlit"],
    status: "Live demo",
    link: "https://bpetokenizer-65scgvhcxtc8fo4fbxcyqw.streamlit.app/"
  },
  {
    number: "02",
    type: "WEB · DATA VISUALIZATION",
    title: "India Crime Data Explorer",
    description: "An interactive India-focused data explorer using an SVG map, state-level interactions and NCRB 2023 data.",
    tags: ["JavaScript", "HTML", "Tailwind CSS", "SVG"],
    status: "Live demo",
    link: "https://indiacrimedata.netlify.app/"
  },
  {
    number: "03",
    type: "AI ASSISTANT · WEB PROTOTYPE",
    title: "JARVIS AI Assistant",
    description: "A JARVIS-style assistant prototype exploring voice and chat interaction with search API integration.",
    tags: ["AI Assistant", "JavaScript", "API Integration"],
    status: "Live prototype",
    link: "https://j-a-r-v-livid.vercel.app/"
  },
  {
    number: "04",
    type: "PYTHON · OOP",
    title: "Student Management System",
    description: "A Python project built around reusable classes and JSON-based record persistence.",
    tags: ["Python", "OOP", "JSON"],
    status: "Built",
    link: "https://github.com/harshit-sati-7"
  },
  {
    number: "05",
    type: "AUTOMATION · AI",
    title: "AI Lead & Follow-up Agent",
    description: "A local n8n workflow for lead intake, scoring, Google Sheets tracking and approval-based follow-up drafting.",
    tags: ["n8n", "JavaScript", "Gemini", "Google Sheets"],
    status: "In progress",
    link: "https://github.com/harshit-sati-7"
  }
];

const skills = [
  { title: "Languages", items: ["Python", "C", "C++", "JavaScript", "TypeScript basics"] },
  { title: "Frontend", items: ["HTML", "CSS", "Tailwind CSS", "React"] },
  { title: "Backend & data", items: ["Node.js", "Express fundamentals", "MySQL", "JSON"] },
  { title: "Tools & interests", items: ["Git", "n8n", "GSAP basics", "AI workflows"] }
];

function Orb() {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 5.3;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.35, 18);
    const material = new THREE.MeshStandardMaterial({
      color: 0x9b8cff, metalness: 0.72, roughness: 0.24,
      wireframe: false
    });
    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.39, 3),
      new THREE.MeshBasicMaterial({ color: 0xb9adff, wireframe: true, transparent: true, opacity: 0.22 })
    );
    scene.add(wire);
    scene.add(new THREE.PointLight(0x8d79ff, 18, 10));
    const light = new THREE.PointLight(0x5de1c2, 12, 10);
    light.position.set(-3, 2, 3);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 1.15));

    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      orb.rotation.y += 0.0028;
      orb.rotation.x += 0.0014;
      wire.rotation.y -= 0.0015;
      wire.rotation.x += 0.001;
      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      geometry.dispose(); material.dispose(); renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);
  return <div className="orb-wrap"><div ref={mountRef} className="orb-canvas" /><div className="orb-label">INTERACTIVE / 3D OBJECT</div></div>;
}

function Header() {
  const [open, setOpen] = React.useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Work", "#work"], ["Contact", "#contact"]];
  return <header className="header">
    <a className="brand" href="#top"><span className="brand-mark">H.</span><span>HARSHiT<span className="brand-dot">/</span></span></a>
    <nav className={open ? "nav nav-open" : "nav"}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
    <button className="menu-btn" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title, .hero-copy, .hero-actions", {
        y: 28, opacity: 0, duration: 0.85, stagger: 0.13, ease: "power3.out"
      });
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return <>
    <div className="grain" />
    <Header />
    <main id="top">
      <section className="hero section-shell">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-kicker"><span className="status-dot"/> AVAILABLE FOR LEARNING & COLLABORATION <span className="kicker-line"/></div>
            <h1 className="hero-title">Building things<br/>for the <span className="gradient-text">next</span> <span className="outline-text">internet.</span></h1>
            <p className="hero-copy">I'm <strong>Harshit Chandra Sati</strong> — a first-year B.Tech student exploring software development, AI-powered automation and interactive web experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#about">More about me <ArrowDown size={15}/></a>
            </div>
            <div className="hero-meta"><span>BASED IN INDIA</span><span className="meta-divider"/> <span>LEARNING BY BUILDING</span></div>
          </div>
          <div className="hero-visual"><div className="visual-ring ring-one"/><div className="visual-ring ring-two"/><Orb/><div className="floating-chip chip-top"><Code2 size={14}/> CODE / CREATE</div><div className="floating-chip chip-bottom"><Sparkles size={14}/> ALWAYS EXPLORING</div></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/></div>
      </section>

      <section id="about" className="section section-shell">
        <div className="section-heading reveal"><span className="eyebrow">01 / ABOUT</span><h2>Curious mind.<br/><span className="muted">Builder mindset.</span></h2></div>
        <div className="about-grid">
          <div className="about-main reveal"><p className="large-copy">I enjoy turning ideas into working projects — from understanding how tokenizers work under the hood to building interactive web interfaces and automating repetitive workflows.</p><p className="body-copy">I'm currently pursuing B.Tech in Computer Science & Engineering (AI/ML) at Graphic Era Hill University, Bhimtal. I'm early in my journey, so I focus on learning fundamentals, shipping projects and improving through practical work.</p><a className="inline-link" href="https://github.com/harshit-sati-7" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15}/></a></div>
          <div className="about-facts reveal"><div className="fact"><span className="fact-label">CURRENTLY</span><strong>B.Tech CSE (AI/ML)</strong><span>Graphic Era Hill University</span></div><div className="fact"><span className="fact-label">LOCATION</span><strong>Uttarakhand, India</strong><span>Open to remote collaboration</span></div><div className="fact"><span className="fact-label">FOCUS</span><strong>Development + AI</strong><span>Building, experimenting, learning</span></div></div>
        </div>
      </section>

      <section id="skills" className="section section-shell">
        <div className="section-heading reveal"><span className="eyebrow">02 / TOOLKIT</span><h2>Tools I use.<br/><span className="muted">Skills I’m growing.</span></h2></div>
        <div className="skills-grid">
          {skills.map((group, i) => <div className="skill-card reveal" key={group.title}><div className="skill-icon">{[<Code2/>,<Layers3/>,<Cpu/>,<Workflow/>][i]}</div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div>)}
        </div>
        <p className="skills-note"><span className="note-dot"/> Skill levels are evolving — this list reflects tools I've worked with, not expert-level claims.</p>
      </section>

      <section id="work" className="section section-shell">
        <div className="section-heading work-heading reveal"><div><span className="eyebrow">03 / SELECTED WORK</span><h2>Projects in<br/><span className="muted">the making.</span></h2></div><p className="body-copy">A selection of things I've built or am actively developing. Each project is part of the learning process.</p></div>
        <div className="project-list">
          {projects.map(p => <article className="project-row reveal" key={p.number}><div className="project-number">{p.number}</div><div className="project-info"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tag-list">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div></div><div className="project-side"><span className="project-status">{p.status}</span><a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} project`} className="project-link"><ArrowUpRight/></a></div></article>)}
        </div>
        <a className="all-work" href="https://github.com/harshit-sati-7" target="_blank" rel="noreferrer">More on GitHub <ExternalLink size={15}/></a>
      </section>

      <section className="section section-shell education-section">
        <div className="section-heading reveal"><span className="eyebrow">04 / EDUCATION</span><h2>Learning is<br/><span className="muted">the foundation.</span></h2></div>
        <div className="education-card reveal"><div className="edu-year">2026 — 2030</div><div><div className="project-type">UNDERGRADUATE</div><h3>Graphic Era Hill University</h3><p>B.Tech — Computer Science & Engineering (AI/ML)</p><span className="edu-location">Bhimtal, Uttarakhand, India</span></div><div className="edu-mark">GEHU<span> / 01</span></div></div>
      </section>

      <section id="contact" className="contact-section section-shell">
        <div className="contact-orbit"><div/><div/><div/></div>
        <div className="contact-content reveal"><span className="eyebrow">05 / CONTACT</span><h2>Have an idea?<br/><span className="gradient-text">Let's build it.</span></h2><p>I'm interested in learning, building useful products and connecting with people who enjoy making things.</p><a className="button button-primary" href="https://www.linkedin.com/in/harshit-sati-7147763b4/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={17}/></a></div>
      </section>
    </main>
    <footer className="footer section-shell"><a className="brand" href="#top"><span className="brand-mark">H.</span><span>HARSHiT<span className="brand-dot">/</span></span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><div className="socials"><a href="https://github.com/harshit-sati-7" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/harshit-sati-7147763b4/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a></div><span className="copyright">© {new Date().getFullYear()} HARSHIT CHANDRA SATI</span></footer>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
