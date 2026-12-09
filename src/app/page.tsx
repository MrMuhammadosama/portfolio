import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Plus,
  Target,
} from "lucide-react";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import Portrait from "@/components/Portrait";
import { Reveal } from "@/components/Reveal";
import {
  certifications,
  ecommerceHighlights,
  education,
  experience,
  navigation,
  otherProjects,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";

const technologies = [
  { name: "Laravel", logo: "laravel" },
  { name: "PHP", logo: "php" },
  { name: "Next.js", logo: "nextdotjs" },
  { name: "React", logo: "react" },
  { name: "WordPress", logo: "wordpress" },
  { name: "Python", logo: "python" },
  { name: "JavaScript", logo: "javascript" },
  { name: "MySQL", logo: "mysql" },
  { name: "More", icon: Plus },
];

function SectionLabel({ children }: { children: string }) {
  return <span className="section-label">{children}</span>;
}

function SectionTitle({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return (
    <div className="section-title">
      <SectionLabel>{label}</SectionLabel>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function LinkedInMark({ size = 16 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.6 9h3.2v11H3.6V9Zm5.3 0H12v1.5h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.2V20h-3.2v-5.4c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V20H8.9V9Z" /></svg>;
}

function GithubMark({ size = 16 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 2.3 3.4 1.7.1-.8.5-1.4.8-1.7-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2.1V22c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  const links = [
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedInMark },
    { label: "GitHub", href: profile.github, icon: GithubMark },
    { label: "Email", href: profile.emailHref, icon: Mail },
    { label: "Phone", href: `tel:${profile.phoneHref}`, icon: Phone },
  ];

  return (
    <div className={`social-links${compact ? " social-links-compact" : ""}`}>
      {links.map(({ label, href, icon: Icon }) =>
        href ? (
          <a
            key={label}
            href={href}
            target={label === "LinkedIn" ? "_blank" : undefined}
            rel={label === "LinkedIn" ? "noreferrer" : undefined}
            aria-label={label}
            title={label}
          >
            <Icon size={compact ? 17 : 16} />
          </a>
        ) : (
          <span key={label} className="social-missing" title={`${label} is not configured`}>
            <Icon size={compact ? 17 : 16} />
          </span>
        ),
      )}
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <SiteNav />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <Reveal>
              <span className="hero-badge"><span />Full Stack Developer</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h1>Hi, I&apos;m<br /><span>Osama Khan</span></h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="hero-subtitle">Software Engineer <i /> E-commerce Expert</p>
              <p className="hero-description">
                I build modern web applications, grow e-commerce businesses and love turning ideas into reality.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Contact Me <ArrowUpRight size={16} /></a>
                <a className="button button-outline" href="#projects">Explore My Work <ArrowRight size={16} /></a>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <SocialLinks />
            </Reveal>
          </div>
          <Reveal className="hero-visual" delay={0.1}>
            <div className="hero-glow" />
            <div className="hero-shape hero-shape-one" />
            <div className="hero-shape hero-shape-two" />
            <div className="hero-portrait"><Portrait /></div>
          </Reveal>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="about-section section-wrap" id="about">
          <Reveal>
            <div className="about-intro">
              <SectionLabel>About Me</SectionLabel>
              <h2>Turning Ideas<br />Into <span>Impact</span></h2>
              <p>I&apos;m Osama, a developer and e-commerce professional focused on useful digital products, thoughtful engineering, and real-world results.</p>
              <a className="button button-outline" href="#experience">Learn More <ArrowRight size={15} /></a>
            </div>
          </Reveal>
          <div className="about-facts">
            <Reveal delay={0.05}>
              <div className="about-fact"><span className="about-fact-icon"><GraduationCap size={19} /></span><div><small>Education</small><strong>MS Software Engineering</strong><span>Hamdard University</span></div></div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="about-fact"><span className="about-fact-icon"><BriefcaseBusiness size={18} /></span><div><small>Experience</small><strong>4+ Years in Development</strong></div></div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="about-fact"><span className="about-fact-icon"><MapPin size={18} /></span><div><small>Location</small><strong>Karachi, Pakistan</strong></div></div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="about-fact"><span className="about-fact-icon"><Target size={18} /></span><div><small>My Goal</small><strong>To become a leading educator & build innovative solutions</strong></div></div>
            </Reveal>
          </div>
          <Reveal className="signature-wrap" delay={0.12}>
            <div className="signature-card">
              <div className="signature-card-top"><Code2 size={21} /><span>LET&apos;S CREATE</span></div>
              <div className="signature-name">Osama Khan</div>
              <div className="signature-underline" />
              <span className="signature-bracket">&lt;/&gt;</span>
            </div>
          </Reveal>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <Reveal><SectionTitle label="My Skills" title="Technologies I Work With." /></Reveal>
          <div className="technology-pills">
            {technologies.map(({ name, logo, icon: Icon }, index) => (
              <Reveal key={name} delay={index * 0.035}>
                <div className="technology-pill"><span>{logo ? <Image src={`/images/technologies/${logo}.png`} alt="" width={20} height={20} /> : Icon && <Icon size={18} strokeWidth={1.8} />}</span>{name}</div>
              </Reveal>
            ))}
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}><span>{group.title}</span><p>{group.skills.join(" · ")}</p></div>
            ))}
          </div>
        </section>

        <section className="work-section section-wrap" id="projects">
          <Reveal><SectionTitle label="Selected Work" title="Projects built to make a difference." copy="A selection of products and platforms I’ve contributed to. Team contributions vary by project." /></Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal key={project.name} className={`project-reveal ${index === 0 ? "project-reveal-featured" : index < 3 ? "project-reveal-medium" : "project-reveal-small"}`} delay={(index % 3) * 0.06}>
                <article className={`project-card ${index === 0 ? "project-card-featured" : index < 3 ? "project-card-medium" : "project-card-small"}`}>
                  <div className={`project-art project-art-${project.tone}`}>
                    <div className="project-motion-scene" aria-hidden="true"><span className="motion-halo" /><span className="motion-ring motion-ring-one" /><span className="motion-ring motion-ring-two" /><span className="motion-spark motion-spark-one" /><span className="motion-spark motion-spark-two" /></div>
                    <span className="project-art-index">0{index + 1} / 0{projects.length}</span>
                    {project.logo ? <Image className="project-logo" src={project.logo} alt={`${project.name} logo`} width={400} height={110} unoptimized /> : <div className="project-art-mark">{project.mark}<span>.</span></div>}
                    <span className="project-art-label">{project.category}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-title-line"><h3>{project.name}</h3>{project.url && <a href={project.url} target="_blank" rel="noreferrer" className="project-external" aria-label={`Visit ${project.name}`}><ExternalLink size={15} /></a>}</div>
                    <p>{project.description}</p>
                    <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    {project.url ? <a className="text-link project-link" href={project.url} target="_blank" rel="noreferrer">View project <ArrowUpRight size={14} /></a> : <span className="project-link-muted">Private project</span>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="other-projects"><span className="other-projects-label">ALSO IN MY PROJECT HISTORY</span><div>{otherProjects.map((project) => <span key={project}>{project}</span>)}</div></div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <Reveal><SectionTitle label="Career Path" title="Professional Experience." copy="Development and e-commerce work across teams, platforms, and business operations." /></Reveal>
          <div className="experience-list">
            {experience.map((job, index) => (
              <Reveal key={`${job.company}-${index}`} delay={(index % 2) * 0.05}>
                <article className="experience-row"><span className="experience-count">0{index + 1}</span><div className="experience-title"><h3>{job.title}</h3><span>{job.company}</span></div><div className="experience-details"><span>{job.dates}</span><ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="education-section section-wrap" id="education">
          <Reveal><SectionTitle label="Education" title="Learning for what’s next." /></Reveal>
          <div className="education-grid">
            {education.map((item) => <article className="education-card" key={`${item.institution}-${item.degree}`}><GraduationCap size={19} /><span>{item.dates}</span><h3>{item.degree}</h3><p>{item.focus} · {item.institution}</p></article>)}
          </div>
          <div className="certifications"><span className="other-projects-label">CERTIFICATIONS & RECOGNITION</span><div className="certification-list">{certifications.map((certification) => <span key={certification}>{certification}</span>)}</div></div>
        </section>

        <section className="ecommerce-section" id="ecommerce">
          <div className="section-wrap ecommerce-inner"><Reveal><SectionLabel>Beyond Development</SectionLabel><h2>Building with a business<br /><span>perspective.</span></h2><p>Hands-on e-commerce experience that connects product, storefront operations, and customer growth.</p></Reveal><div className="ecommerce-points">{ecommerceHighlights.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}</div></div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal><SectionLabel>Let’s Connect</SectionLabel><h2>Have an idea?<br /><span>Let’s make it real.</span></h2><p>Have a project, opportunity, or collaboration in mind? I’d love to hear from you.</p><div className="contact-links"><a className="button button-primary" href={profile.emailHref}>Contact Me <Mail size={15} /></a><a href={`tel:${profile.phoneHref}`}><Phone size={15} />{profile.phone}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInMark size={15} />LinkedIn</a></div></Reveal>
          <Reveal className="contact-card" delay={0.08}><span>CONTACT FORM</span><h3>Send a message</h3><p>This is a visual preview. A message submission service is not connected yet.</p><label>Your name<input type="text" placeholder="Jane Smith" disabled /></label><label>Email address<input type="email" placeholder="jane@example.com" disabled /></label><label>Your message<textarea rows={3} placeholder="Tell me about your project…" disabled /></label><button className="button button-disabled" disabled>Form not connected <ArrowRight size={15} /></button></Reveal>
        </section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-main"><div><a className="brand" href="#home"><span className="brand-mark">OK</span><span className="brand-name">Osama Khan<span className="brand-dot">.</span></span></a><p>Software Engineer · E-commerce Expert</p></div><div className="footer-navigation"><span>EXPLORE</span>{navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><div className="footer-social"><span>CONNECT</span><SocialLinks /></div><a className="back-top" href="#home" aria-label="Back to top"><ArrowDown size={16} /></a></div><div className="section-wrap footer-bottom"><span>© {year} Osama Khan. All rights reserved.</span><span>Designed with intention</span></div></footer>
    </>
  );
}
