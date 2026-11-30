import { Github, Linkedin, Mail, Send } from 'lucide-react'
import Section from './Section'
import { profile } from '../data/portfolio'
export default function Contact() { return <Section id="contact" eyebrow="Start a conversation" title="Let’s build something useful."><div className="contact-card"><p>Open to professional conversations and backend development opportunities.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail/> {profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div><a className="button primary" href={`mailto:${profile.email}`}><Send size={18}/> Send an email</a></div></Section> }
