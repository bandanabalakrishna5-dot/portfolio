import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
const links = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact']

export default function Navigation({ light, setLight }) {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap"><nav className="nav" aria-label="Main navigation">
    <a href="#home" className="brand">BB<span>.</span></a>
    <div className={`nav-links ${open ? 'open' : ''}`}>{links.map(x => <a onClick={() => setOpen(false)} href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}</div>
    <div className="nav-actions"><ThemeToggle light={light} setLight={setLight}/><button className="icon-button menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
  </nav></header>
}
