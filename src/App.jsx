import { useEffect, useState } from 'react'
import { Database, ExternalLink, GraduationCap, Layers3 } from 'lucide-react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Section from './components/Section'
import Experience from './components/Experience'
import Contact from './components/Contact'
import { profile, projects, skills } from './data/portfolio'

export default function App() {
  const [light, setLight] = useState(false)
  useEffect(() => { document.documentElement.classList.toggle('light', light) }, [light])
  return <><Navigation light={light} setLight={setLight}/><main><Hero/>
    <Section id="about" eyebrow="A little context" title="A backend developer with a product mindset."><div className="about-grid"><p className="lead">I’m a Node.js Backend Developer at {profile.company}, with {profile.experience} of hands-on professional experience. I’m also expanding my frontend perspective by learning React.js.</p><div className="fact"><Database/><span>Focused on services, data and integrations.</span></div></div></Section>
    <Section id="skills" eyebrow="Technical toolkit" title="Technologies I work with."><div className="skill-grid">{skills.map((skill, index) => <div className="skill" key={skill}><span>0{index + 1}</span>{skill}</div>)}</div></Section>
    <Experience/>
    <Section id="projects" eyebrow="Selected work" title="Projects with real-world purpose."><div className="projects">{projects.map((project, i) => <article className="project" key={project.name}><span>0{i + 1}</span><Layers3 size={22}/><h3>{project.name}</h3><p>{project.description}</p>{project.url && <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit website <ExternalLink size={15}/></a>}</article>)}</div></Section>
    <Section id="education" eyebrow="Foundation" title="Education."><div className="education"><GraduationCap/><div><h3>Master of Computer Applications (MCA)</h3><p>2023–2025 · 80%</p></div></div></Section>
    <Contact/>
  </main><footer>© {new Date().getFullYear()} {profile.name}. Built with React and care.</footer></>
}
