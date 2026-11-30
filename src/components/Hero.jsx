import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, Plane } from 'lucide-react'
import { profile } from '../data/portfolio'

// Three.js stays out of the initial bundle, keeping the first contentful paint fast.
const Scene = lazy(() => import('./Scene'))

export default function Hero() { return <section id="home" className="hero"><Suspense fallback={null}><Scene/></Suspense><div className="orb one"/><div className="orb two"/>
  <motion.div className="flight-path" aria-hidden="true" animate={{ x: ['-18vw', '44vw'], y: [0, -18, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}><Plane/></motion.div>
  <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
    <p className="eyebrow">Backend systems · clean architecture</p><h1>Building dependable<br/><span>digital foundations.</span></h1>
    <p className="intro">I’m {profile.name}, a {profile.role} focused on practical, secure services that help products move.</p>
    <div className="hero-actions"><a className="button primary" href={profile.resumeUrl} download><Download size={18}/> Download resume</a><a className="button secondary" href="#contact"><Mail size={18}/> Get in touch</a></div>
    <div className="hero-signal" aria-label="Backend development focus"><span>REST API</span><b></b><span>Service layer</span><b></b><span>Data store</span></div>
  </motion.div>
  <div className="floating-code" aria-hidden="true"><i>Node.js</i><i>API</i><i>SQL</i><i>JWT</i><i>Redis</i></div>
</section> }
