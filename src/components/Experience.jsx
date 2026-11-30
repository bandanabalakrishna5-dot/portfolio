import { BriefcaseBusiness } from 'lucide-react'
import Section from './Section'
import { profile } from '../data/portfolio'
export default function Experience() { return <Section id="experience" eyebrow="Career path" title="Professional experience"><div className="timeline"><div className="timeline-dot"><BriefcaseBusiness size={18}/></div><article><p className="role">Node.js Backend Developer</p><h3>{profile.company}</h3><p>1.1 years of experience contributing to backend development work, with an emphasis on reliable APIs, authentication and data-driven application flows.</p></article></div></Section> }
