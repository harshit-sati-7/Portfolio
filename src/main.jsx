import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X,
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
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 5.6);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 1.8));
    renderer.setSize(Math.max(mount.clientWidth, 1), Math.max(mount.clientHeight, 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    mount.appendChild(renderer.domElement);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // A lightweight procedural environment gives the polished surface something to reflect.
    const environmentCanvas = document.createElement("canvas");
    environmentCanvas.width = 1024;
    environmentCanvas.height = 512;
    const environmentContext = environmentCanvas.getContext("2d");
    const environmentGradient = environmentContext.createLinearGradient(0, 0, 1024, 512);
    environmentGradient.addColorStop(0, "#100c22");
    environmentGradient.addColorStop(0.28, "#55468e");
    environmentGradient.addColorStop(0.52, "#17152d");
    environmentGradient.addColorStop(0.76, "#275f65");
    environmentGradient.addColorStop(1, "#100d20");
    environmentContext.fillStyle = environmentGradient;
    environmentContext.fillRect(0, 0, 1024, 512);
    [130, 315, 710, 875].forEach((x, index) => {
      const streak = environmentContext.createLinearGradient(x - 32, 0, x + 32, 0);
      streak.addColorStop(0, "rgba(255,255,255,0)");
      streak.addColorStop(0.5, index % 2 ? "rgba(114,229,197,0.62)" : "rgba(199,185,255,0.72)");
      streak.addColorStop(1, "rgba(255,255,255,0)");
      environmentContext.fillStyle = streak;
      environmentContext.fillRect(x - 32, 0, 64, 512);
    });
    const environmentTexture = new THREE.CanvasTexture(environmentCanvas);
    environmentTexture.mapping = THREE.EquirectangularReflectionMapping;
    environmentTexture.colorSpace = THREE.SRGBColorSpace;
    scene.environment = environmentTexture;

    // A smooth, reflective core gives the object a glassy metallic finish.
    const coreGeometry = new THREE.SphereGeometry(1.22, 96, 96);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x7763d9,
      metalness: 0.52,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
      emissive: 0x24104b,
      emissiveIntensity: 0.42
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    orbGroup.add(core);

    // Fine triangular lines add a technical, orbital texture without hiding the core.
    const wireGeometry = new THREE.IcosahedronGeometry(1.235, 3);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0xc8bdff,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
      depthWrite: false
    });
    const wire = new THREE.Mesh(wireGeometry, wireMaterial);
    orbGroup.add(wire);

    // Soft radial glow behind the sphere.
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const glowContext = glowCanvas.getContext("2d");
    const glowGradient = glowContext.createRadialGradient(128, 128, 8, 128, 128, 126);
    glowGradient.addColorStop(0, "rgba(160, 137, 255, 0.38)");
    glowGradient.addColorStop(0.38, "rgba(111, 90, 220, 0.17)");
    glowGradient.addColorStop(1, "rgba(80, 60, 160, 0)");
    glowContext.fillStyle = glowGradient;
    glowContext.fillRect(0, 0, 256, 256);
    const glowTexture = new THREE.CanvasTexture(glowCanvas);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9
    }));
    glow.scale.set(4.1, 4.1, 1);
    glow.position.z = -0.7;
    scene.add(glow);

    // Two tilted orbit paths and a small moving satellite make the sphere feel alive.
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);
    const orbitMaterial = new THREE.MeshBasicMaterial({
      color: 0xb7aaff,
      transparent: true,
      opacity: 0.3
    });
    const mintOrbitMaterial = new THREE.MeshBasicMaterial({
      color: 0x72e5c5,
      transparent: true,
      opacity: 0.22
    });
    const orbitOne = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.006, 8, 180), orbitMaterial);
    orbitOne.rotation.set(0.95, 0.18, 0.3);
    orbitGroup.add(orbitOne);
    const orbitTwo = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.004, 8, 180), mintOrbitMaterial);
    orbitTwo.rotation.set(1.2, -0.75, -0.55);
    orbitGroup.add(orbitTwo);

    const satellite = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0x9bf5dc })
    );
    satellite.position.set(1.72, 0, 0);
    const satelliteGlow = new THREE.PointLight(0x72e5c5, 2.4, 1.4);
    satellite.add(satelliteGlow);
    const satellitePivot = new THREE.Group();
    satellitePivot.rotation.set(0.95, 0.18, 0.3);
    satellitePivot.add(satellite);
    orbitGroup.add(satellitePivot);

    // Sparse dust points create depth while keeping the scene lightweight.
    const dustPositions = new Float32Array(210 * 3);
    for (let i = 0; i < 210; i += 1) {
      const radius = 1.65 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      dustPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0xcac1ff,
      size: 0.018,
      transparent: true,
      opacity: 0.62,
      sizeAttenuation: true,
      depthWrite: false
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    scene.add(new THREE.AmbientLight(0xaaa1dc, 0.7));
    const keyLight = new THREE.PointLight(0xc8baff, 42, 9);
    keyLight.position.set(3.2, 2.3, 3.8);
    scene.add(keyLight);
    const mintLight = new THREE.PointLight(0x5de1c2, 30, 8);
    mintLight.position.set(-3.2, -1.2, 2.4);
    scene.add(mintLight);
    const rimLight = new THREE.PointLight(0x6552d0, 24, 8);
    rimLight.position.set(0, 3.5, -2.5);
    scene.add(rimLight);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const clock = new THREE.Clock();
    let animationFrame = 0;
    let isInView = true;
    let isPageVisible = !document.hidden;

    const render = () => renderer.render(scene, camera);
    const animate = () => {
      if (reducedMotion.matches || !isInView || !isPageVisible) return;
      animationFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;

      orbGroup.rotation.y = elapsed * 0.16 + pointer.x * 0.2;
      orbGroup.rotation.x = Math.sin(elapsed * 0.24) * 0.08 + pointer.y * 0.14;
      const breathe = 1 + Math.sin(elapsed * 1.15) * 0.012;
      orbGroup.scale.setScalar(breathe);
      wire.rotation.y = -elapsed * 0.055;
      wire.rotation.x = elapsed * 0.035;
      orbitGroup.rotation.y = elapsed * 0.12;
      orbitGroup.rotation.z = Math.sin(elapsed * 0.22) * 0.06;
      satellitePivot.rotation.z = elapsed * 0.48 + 0.3;
      dust.rotation.y = -elapsed * 0.025;
      glow.material.opacity = 0.78 + Math.sin(elapsed * 0.9) * 0.08;
      keyLight.position.x = 3.2 + Math.sin(elapsed * 0.35) * 0.45;
      mintLight.position.y = -1.2 + Math.cos(elapsed * 0.3) * 0.35;
      render();
    };

    const startAnimation = () => {
      if (reducedMotion.matches || !isInView || !isPageVisible || animationFrame) return;
      clock.start();
      animationFrame = requestAnimationFrame(animate);
    };
    const stopAnimation = () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      render();
    };
    const updateMotion = () => {
      if (reducedMotion.matches) stopAnimation();
      else startAnimation();
    };
    const handlePointerMove = (event) => {
      const bounds = mount.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const resetPointer = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      updateMotion();
    };
    const observer = new ResizeObserver(() => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      render();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      updateMotion();
    }, { threshold: 0.05 });

    observer.observe(mount);
    visibilityObserver.observe(mount);
    mount.addEventListener("pointermove", handlePointerMove, { passive: true });
    mount.addEventListener("pointerleave", resetPointer);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener?.("change", updateMotion);

    render();
    startAnimation();

    return () => {
      stopAnimation();
      observer.disconnect();
      visibilityObserver.disconnect();
      mount.removeEventListener("pointermove", handlePointerMove);
      mount.removeEventListener("pointerleave", resetPointer);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener?.("change", updateMotion);
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if (material.map) material.map.dispose();
            material.dispose();
          });
        }
      });
      environmentTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="orb-wrap" aria-label="Animated interactive 3D sphere">
      <div ref={mountRef} className="orb-canvas" />
      <div className="orb-label">INTERACTIVE / 3D OBJECT</div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = React.useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Work", "#work"], ["Contact", "#contact"]];
  return <header className="header">
    <a className="brand" href="#top"><span className="brand-mark">H.</span><span>HARSHiT<span className="brand-dot">/</span></span></a>
    <nav id="site-navigation" className={open ? "nav nav-open" : "nav"}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
    <button className="menu-btn" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function App() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return undefined;

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTimeline.from(".hero-kicker", { y: 18, opacity: 0, duration: 0.55 });
      heroTimeline.from(".hero-title", { y: 30, opacity: 0, duration: 0.78 }, "-=0.28");
      heroTimeline.from(".hero-copy, .hero-actions, .hero-meta", {
        y: 18, opacity: 0, duration: 0.62, stagger: 0.1
      }, "-=0.32");

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 26, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: element, start: "top 90%", once: true }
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
