import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ light, setLight }) {
  return <button className="icon-button" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
}
