import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import { projectPayloads } from './data/projects.js';
import * as THREE from 'three';

const RoleTag = ({ label }) => <span className="tag">{label}</span>;

// Animated 3D Hero Scene
const AnimatedSphere = () => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });

  return (
    <mesh ref={meshRef}>
      <Sphere args={[1.5, 100, 100]}>
        <MeshDistortMaterial
          color="#ff7a59"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </mesh>
  );
};

const HeroScene = () => (
  <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[3, 4, 2]} intensity={1.5} />
    <pointLight position={[-3, -2, 2]} intensity={0.5} color="#ff7a59" />
    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.1}>
      <AnimatedSphere />
    </Float>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
  </Canvas>
);

// Floating Particles for Skills Section
const SkillParticles = () => {
  const count = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  const pointsRef = useRef();

  useFrame((state) => {
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ff7a59" sizeAttenuation transparent opacity={0.6} />
    </points>
  );
};

const SkillScene = () => (
  <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
    <ambientLight intensity={0.5} />
    <SkillParticles />
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
  </Canvas>
);

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Elliott A. Aiken</p>
          <h1>
            Software Engineer specializing in AI, conversational design, and cloud-based solutions
          </h1>
          <p className="subhead">
            Driven and innovative engineer leveraging technical skills and analytical experience
            to build impactful conversational AI systems and scalable cloud applications.
          </p>
          <div className="cta-row">
            <a className="btn primary" href="#contact">
              Get In Touch
            </a>
            <a className="btn ghost" href="#projects">
              View Projects
            </a>
          </div>
          <div className="tag-row">
            <RoleTag label="Conversational AI" />
            <RoleTag label="Google Cloud" />
            <RoleTag label="React.js" />
            <RoleTag label="Python" />
          </div>
        </div>
        <div className="hero-visual">
          <HeroScene />
        </div>
      </header>

      <section className="section about" id="about">
        <div className="section-title">
          <h2>About</h2>
          <p>
            Software engineer with hands-on experience building AI assistants,
            optimizing chat and voice experiences, and integrating cloud services.
            I focus on clear user journeys, measurable outcomes, and human-centered
            automation.
          </p>
        </div>
        <div className="stats">
          <div>
            <p className="stat">2+</p>
            <span>AI deployments supported</span>
          </div>
          <div>
            <p className="stat">50K+</p>
            <span>Customer interactions analyzed</span>
          </div>
          <div>
            <p className="stat">24/7</p>
            <span>Virtual assistant availability</span>
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-title">
          <h2>Project Payloads</h2>
          <p>
            Early concepts to showcase the type of AI products I build. We will
            replace these with your real projects.
          </p>
        </div>
        <div className="project-grid">
          {projectPayloads.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-meta">
                <span className="pill">{project.category}</span>
                <span className="status">{project.status}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-problem">{project.problem}</p>
              <p className="project-approach">{project.approach}</p>
              <div className="stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <p className="impact">{project.impact}</p>
              <div className="card-actions">
                <button className="btn ghost" disabled>
                  Demo (soon)
                </button>
                <button className="btn ghost" disabled>
                  Case study (soon)
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-title">
          <h2>Skills</h2>
          <p>
            Conversational AI, cloud-native tooling, and front-end engineering for
            data-driven experiences.
          </p>
        </div>
        <div className="skill-grid">
          <div>
            <h4>AI + Conversational</h4>
            <p>Dialogflow CX, intent design, slot filling, QA analytics</p>
          </div>
          <div>
            <h4>Cloud + Data</h4>
            <p>Google Cloud, Firebase, SQL, analytics pipelines</p>
          </div>
          <div>
            <h4>Front-End</h4>
            <p>React, React Native, HTML, CSS, Sass, Angular</p>
          </div>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-title">
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          <div>
            <h4>Software Engineer — Revature</h4>
            <p>Contracted to Brightspeed (Mar 2024–Present)</p>
            <ul>
              <li>Built and tuned Dialogflow CX workflows for customer support.</li>
              <li>Analyzed chat + voice data to surface friction and optimize flows.</li>
              <li>Documented insights for product and ops teams.</li>
            </ul>
          </div>
          <div>
            <h4>Front-End Developer — Generation 28 LLC</h4>
            <p>Aug 2020–Present</p>
            <ul>
              <li>Designed responsive web experiences and reusable UI systems.</li>
              <li>Optimized performance and maintained brand consistency.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section resume" id="resume">
        <div className="section-title">
          <h2>Resume</h2>
          <p>Download the latest resume for detailed experience and skills.</p>
        </div>
        <a
          className="btn primary"
          href="/Elliott A Resume.docx"
          download="Elliott_Aiken_Resume.docx"
        >
          Download Resume
        </a>
      </section>

      <section className="section contact" id="contact">
        <div className="section-title">
          <h2>Contact</h2>
          <p>Let’s build something useful together. I respond within 24 hours.</p>
        </div>
        <form className="contact-form">
          <label>
            Name
            <input type="text" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" placeholder="you@email.com" />
          </label>
          <label>
            Message
            <textarea rows="4" placeholder="Tell me about your project" />
          </label>
          <button className="btn primary" type="submit" disabled>
            Send Message (connect form)
          </button>
        </form>
      </section>
    </div>
  );
}
