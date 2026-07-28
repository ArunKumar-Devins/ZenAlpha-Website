import { useState, useEffect, useRef, useCallback } from 'react'
import logoImg from '@/imports/freepik__adjust__71860.png'
import {
  Menu,
  X,
  ArrowRight,
  ArrowUp,
  Phone,
  Mail,
  MapPin,
  Globe,
  ChevronDown,
  Wifi,
  Server,
  Brain,
  Users,
  Package,
  Shield,
  Zap,
  Clock,
  Star,
  CheckCircle,
  ExternalLink,
  Share2,
  AtSign,
  Rss,
  Video,
  Send,
  ChevronRight,
  Layers,
  Target,
  Eye,
  Heart,
} from 'lucide-react'

// ── Helpers ──────────────────────────────────────────────────────────────────

function useIntersection(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        obs.disconnect()
      }
    }, { threshold: 0.15, ...options })
    obs.observe(el)
    return () => obs.disconnect()
  }, [options])

  return { ref, visible }
}

function useCounter(target: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!trigger) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, trigger])
  return count
}

// ── Logo Image ────────────────────────────────────────────────────────────────
// CSS filter breakdown:
//   invert(1)           → white bg → near-black; black ZA mark → white
//   sepia(1)            → push to warm brown tones
//   saturate(4)         → intensify the color
//   hue-rotate(10deg)   → nudge hue toward gold (#C9A02A)
//   brightness(1.1)     → slightly lift to match gold luminance
// The formerly-white background becomes a very dark sepia that's nearly
// invisible against the site's navy, so the logo reads as gold-on-transparent.

const LOGO_FILTER =
  'invert(1) sepia(1) saturate(4) hue-rotate(10deg) brightness(1.1)'

function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <img
      src={logoImg}
      alt="ZenAlpha Technologies logo"
      width={size}
      height={size}
      style={{ filter: LOGO_FILTER, objectFit: 'contain', display: 'block' }}
    />
  )
}

// ── Navigation ────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ scrollY }: { scrollY: number }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = scrollY > 60

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <LogoMark size={36} />
            <div>
              <div className="text-white font-bold text-lg leading-tight tracking-tight">
                ZenAlpha
              </div>
              <div className="text-xs font-mono text-gold-500 tracking-widest leading-none" style={{ color: '#c9a02a' }}>
                TECHNOLOGIES
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="nav-link text-sm text-navy-200 hover:text-white transition-colors duration-200"
                style={{ color: 'rgba(197,217,238,0.8)' }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="btn-gold px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'rgba(5,13,26,0.85)', backdropFilter: 'blur(8px)' }}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`mobile-menu fixed top-0 right-0 h-full w-72 z-50 lg:hidden flex flex-col ${menuOpen ? 'open' : ''}`}
        style={{ background: '#0a1628', borderLeft: '1px solid rgba(201,160,42,0.2)' }}
      >
        <div className="flex justify-between items-center p-6 border-b" style={{ borderColor: 'rgba(201,160,42,0.15)' }}>
          <span className="font-bold text-white">Menu</span>
          <button onClick={() => setMenuOpen(false)} className="text-white p-1">
            <X size={22} />
          </button>
        </div>
        <div className="flex flex-col p-6 gap-5 flex-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-navy-100 hover:text-white text-base font-medium transition-colors flex items-center gap-2 group"
              style={{ color: 'rgba(197,217,238,0.9)' }}
            >
              <ChevronRight size={14} style={{ color: '#c9a02a' }} />
              {l.label}
            </a>
          ))}
        </div>
        <div className="p-6">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-gold block text-center px-5 py-3 rounded-lg text-sm font-semibold"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient mesh-grid"
    >
      {/* Ambient orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,160,42,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(30,64,112,0.18) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div
              className={`transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="section-label mb-5 flex items-center gap-2">
                <div className="w-8 h-px" style={{ background: '#c9a02a' }} />
                Zen Thinking · Alpha Action
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.04] tracking-tight mb-6 text-white">
                Powering the{' '}
                <span className="gold-text">Future</span>{' '}
                of Enterprise
              </h1>
              <p
                className="text-lg leading-relaxed mb-10 max-w-lg"
                style={{ color: 'rgba(197,217,238,0.7)' }}
              >
                ZenAlpha Technologies is a multi-service solutions provider delivering cutting-edge Telecom, IT, AI, Manpower, and Asset Rental services — blending deep expertise with relentless innovation to drive measurable business success.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#services" className="btn-gold px-7 py-3.5 rounded-xl text-base font-semibold flex items-center gap-2">
                  Explore Services
                  <ArrowRight size={16} />
                </a>
                <a href="#contact" className="btn-outline px-7 py-3.5 rounded-xl text-base font-semibold">
                  Book a Consultation
                </a>
              </div>

              {/* Pill tags */}
              <div className="flex flex-wrap gap-2 mt-10">
                {['Telecom', 'IT Solutions', 'AI', 'Manpower', 'Asset Rentals'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-mono font-medium"
                    style={{
                      background: 'rgba(201,160,42,0.1)',
                      border: '1px solid rgba(201,160,42,0.25)',
                      color: '#e0c060',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right – logo mark hero */}
          <div
            className={`flex justify-center transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          >
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full animate-spin-slow pointer-events-none"
                style={{
                  background: 'conic-gradient(from 0deg, rgba(201,160,42,0.2), transparent, rgba(201,160,42,0.2), transparent)',
                  margin: '-48px',
                  borderRadius: '50%',
                }}
              />
              <div
                className="relative animate-float glass rounded-3xl p-12 flex items-center justify-center"
                style={{
                  boxShadow: '0 0 80px rgba(201,160,42,0.12), inset 0 1px 0 rgba(255,255,255,0.06)',
                }}
              >
                <LogoMark size={160} />
              </div>
              {/* Floating chips */}
              <div
                className="absolute -top-4 -left-4 glass-light rounded-xl px-3 py-2 text-xs font-mono animate-float"
                style={{ animationDelay: '1s', color: '#c9a02a' }}
              >
                Telecom
              </div>  
              <div
                className="absolute -top-4 -right-4 glass-light rounded-xl px-3 py-2 text-xs font-mono animate-float"
                style={{ animationDelay: '1s', color: '#c9a02a' }}
              >
                IT Services
              </div>
              <div
                className="absolute -bottom-4 -right-4 glass-light rounded-xl px-3 py-2 text-xs font-mono animate-float"
                style={{ animationDelay: '2s', color: '#c9a02a' }}
              >
                Artificial Intelligence
              </div>
              <div
                className="absolute -bottom-4 -left-4 glass-light rounded-xl px-3 py-2 text-xs font-mono animate-float"
                style={{ animationDelay: '2s', color: '#c9a02a' }}
              >
                Manpower Solution
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center mt-20">
          <a href="#about" className="flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
            <span className="text-xs font-mono tracking-widest" style={{ color: '#c9a02a' }}>SCROLL</span>
            <ChevronDown size={18} style={{ color: '#c9a02a' }} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Stats ─────────────────────────────────────────────────────────────────────

function StatItem({ value, suffix, label, trigger }: {
  value: number; suffix: string; label: string; trigger: boolean
}) {
  const count = useCounter(value, 1800, trigger)
  return (
    <div className="text-center">
      <div className="text-4xl font-bold mb-1 stat-number gold-text">
        {count}{suffix}
      </div>
      <div className="text-sm" style={{ color: 'rgba(197,217,238,0.55)' }}>{label}</div>
    </div>
  )
}

function Stats() {
  const { ref, visible } = useIntersection()
  return (
    <section ref={ref} className="py-16 relative">
      <div className="gold-divider mb-0" />
      <div
        className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-10"
      >
        <StatItem value={5} suffix="+" label="Service Domains" trigger={visible} />
        <StatItem value={6} suffix="+" label="Industry Verticals" trigger={visible} />
        <StatItem value={24} suffix="/7" label="Client Support" trigger={visible} />
        <StatItem value={100} suffix="%" label="Delivery Commitment" trigger={visible} />
      </div>
      <div className="gold-divider" />
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────────────────

function About() {
  const { ref, visible } = useIntersection()

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className={`reveal-left ${visible ? 'visible' : ''}`}>
            <div className="section-label mb-4">The ZenAlpha Identity</div>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6 text-white">
              A Multi-Service Partner Built for the Modern Enterprise
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'rgba(197,217,238,0.65)' }}>
              ZenAlpha Technologies is a multi-service solutions provider dedicated to delivering cutting-edge solutions that drive business success. We blend deep industry expertise, continuous innovation, and unwavering reliability to help businesses work smarter, operate more efficiently, and grow faster in today's dynamic market.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(197,217,238,0.65)' }}>
              Operating across Telecom, IT, Artificial Intelligence, Manpower Solutions, and Asset Rentals — we are the single partner organizations trust for end-to-end digital transformation.
            </p>
            <div className="flex flex-col gap-3">
              {[
                'End-to-end digital transformation partner',
                'Proven expertise across five service domains',
                'Client-first approach with 24/7 support',
                'Headquartered in Lucknow, serving nationally',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#c9a02a' }} />
                  <span className="text-sm" style={{ color: 'rgba(197,217,238,0.75)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`reveal-right ${visible ? 'visible' : ''} grid grid-cols-1 gap-5`}>
            {/* Mission */}
            <div className="glass rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(201,160,42,0.12)' }}>
                  <Target size={18} style={{ color: '#c9a02a' }} />
                </div>
                <div>
                  <div className="font-mono text-xs tracking-widest mb-0.5" style={{ color: '#c9a02a' }}>MISSION</div>
                  <div className="font-semibold text-white text-sm">Our Purpose</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.65)' }}>
                To simplify complex technology challenges and deliver measurable, impactful results that empower our clients to achieve their strategic goals.
              </p>
            </div>

            {/* Vision */}
            <div className="glass rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(201,160,42,0.12)' }}>
                  <Eye size={18} style={{ color: '#c9a02a' }} />
                </div>
                <div>
                  <div className="font-mono text-xs tracking-widest mb-0.5" style={{ color: '#c9a02a' }}>VISION</div>
                  <div className="font-semibold text-white text-sm">Where We're Going</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.65)' }}>
                To be the most trusted and sought-after partner in digital transformation, recognized for our commitment to excellence and client success.
              </p>
            </div>

            {/* Values */}
            <div className="glass rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(201,160,42,0.12)' }}>
                  <Heart size={18} style={{ color: '#c9a02a' }} />
                </div>
                <div>
                  <div className="font-mono text-xs tracking-widest mb-0.5" style={{ color: '#c9a02a' }}>CORE VALUES</div>
                  <div className="font-semibold text-white text-sm">What Drives Us</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Innovation', 'Integrity', 'Excellence', 'Customer Focus', 'Collaboration'].map((v) => (
                  <span
                    key={v}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ background: 'rgba(201,160,42,0.1)', border: '1px solid rgba(201,160,42,0.2)', color: '#e0c060' }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Services ──────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: Wifi,
    title: 'Telecom Services',
    subtitle: 'Infrastructure & Networks',
    color: '#3a6aaa',
    items: [
      'All surveys & audits (RF, LOS, MW, EMF, broadband, site, compliance)',
      'End-to-end infrastructure deployment & maintenance',
      'Network optimization & upgrades',
      'Expert project management',
    ],
  },
  {
    icon: Server,
    title: 'IT Solutions',
    subtitle: 'Cloud & Architecture',
    color: '#2a5490',
    items: [
      'DevOps & Cloud services',
      'Website & App development',
      'IT infrastructure consulting',
      'Network architecture & optimization',
    ],
  },
  {
    icon: Brain,
    title: 'Artificial Intelligence',
    subtitle: 'Next-Gen Automation',
    color: '#c9a02a',
    items: [
      'AI-powered chatbots & virtual assistants',
      'Workflow automation with advanced AI Agents',
      'Deep AI analytics solutions',
    ],
  },
  {
    icon: Users,
    title: 'Manpower Solutions',
    subtitle: 'Strategic Staffing',
    color: '#163058',
    items: [
      'Skilled, semi-skilled & unskilled staffing',
      'Flexible deployments for project-based or long-term needs',
      'Industry-specific recruitment',
    ],
  },
  {
    icon: Package,
    title: 'Asset Rental Services',
    subtitle: 'Hardware & Software Provisioning',
    color: '#1e4070',
    items: [
      'Hardware: Laptops, servers, and telecom toolkits',
      'Software: Licensed software rentals',
      'Short & long-term B2B rental plans',
    ],
  },
]

function Services() {
  const { ref, visible } = useIntersection()

  return (
    <section id="services" className="py-28 relative" ref={ref}>
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(30,64,112,0.1) 0%, transparent 70%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4 justify-center flex">A Holistic Solutions Ecosystem</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Five Pillars of Enterprise Capability
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'rgba(197,217,238,0.6)' }}>
            A comprehensive suite of services designed to meet diverse business needs and drive end-to-end digital transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div
                key={svc.title}
                className={`service-card glass rounded-2xl p-7 reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${svc.color}22`, border: `1px solid ${svc.color}44` }}
                >
                  <Icon size={22} style={{ color: '#c9a02a' }} />
                </div>
                <div className="font-mono text-xs tracking-widest mb-1" style={{ color: '#c9a02a' }}>
                  {svc.subtitle.toUpperCase()}
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{svc.title}</h3>
                <ul className="space-y-2">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'rgba(197,217,238,0.6)' }}>
                      <div className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#c9a02a' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}

          {/* CTA card */}
          <div
            className={`service-card rounded-2xl p-7 flex flex-col justify-between reveal ${visible ? 'visible' : ''}`}
            style={{
              background: 'linear-gradient(135deg, rgba(201,160,42,0.12) 0%, rgba(22,48,88,0.4) 100%)',
              border: '1px solid rgba(201,160,42,0.25)',
              transitionDelay: '500ms',
            }}
          >
            <div>
              <Layers size={28} style={{ color: '#c9a02a' }} className="mb-5" />
              <h3 className="text-lg font-bold text-white mb-3">The ZenAlpha Engine</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.6)' }}>
                All five service pillars work in concert — giving you a unified partner for every stage of your digital transformation journey.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-6 btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 w-fit"
            >
              Start a Project <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Industries ────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  {
    icon: Wifi,
    title: 'Telecom Operators & Vendors',
    desc: 'Enabling robust network infrastructure and services.',
  },
  {
    icon: Server,
    title: 'IT & Software Companies',
    desc: 'Supporting development, infrastructure, and digital solutions.',
  },
  {
    icon: Layers,
    title: 'Manufacturing Units',
    desc: 'Optimizing operations through technology and manpower.',
  },
  {
    icon: Globe,
    title: 'E-commerce & Startups',
    desc: 'Fueling growth with scalable IT and AI solutions.',
  },
  {
    icon: Shield,
    title: 'Government & Enterprises',
    desc: 'Delivering secure and efficient solutions for large-scale needs.',
  },
]

function Industries() {
  const { ref, visible } = useIntersection()

  return (
    <section id="industries" className="py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`mb-16 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4">Ecosystem Impact</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Industries We Empower
          </h2>
          <p className="text-base max-w-xl" style={{ color: 'rgba(197,217,238,0.6)' }}>
            From telecom operators to government institutions — ZenAlpha delivers tailored solutions across the industries that power the modern economy.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon
            return (
              <div
                key={ind.title}
                className={`group glass-light rounded-2xl p-6 hover:border-gold-600 transition-all duration-300 cursor-default reveal ${visible ? 'visible' : ''}`}
                style={{
                  transitionDelay: `${i * 80}ms`,
                  borderColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'rgba(201,160,42,0.1)' }}
                >
                  <Icon size={18} style={{ color: '#c9a02a' }} />
                </div>
                <h3 className="font-semibold text-white mb-2 text-base">{ind.title}</h3>
                <p className="text-sm" style={{ color: 'rgba(197,217,238,0.55)' }}>{ind.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Why Us ────────────────────────────────────────────────────────────────────

const ADVANTAGES = [
  {
    icon: Star,
    title: 'Experienced Team',
    desc: 'Seasoned professionals with a proven track record across diverse projects and industries.',
  },
  {
    icon: ArrowRight,
    title: 'End-to-End Service',
    desc: 'Seamless execution from initial consultation to final delivery, with no gaps.',
  },
  {
    icon: Zap,
    title: 'Cutting-Edge Technology',
    desc: 'Leveraging the latest tools for efficient, scalable, and future-proof solutions.',
  },
  {
    icon: Clock,
    title: '24/7 Client Support',
    desc: 'Dedicated around-the-clock teams ensuring smooth operations and rapid issue resolution.',
  },
  {
    icon: CheckCircle,
    title: 'Fast & Reliable Execution',
    desc: 'Rapid deployment committed to consistently meeting deadlines and exceeding expectations.',
  },
  {
    icon: Shield,
    title: 'Trusted & Transparent',
    desc: 'Integrity-first operations with transparent communication at every project milestone.',
  },
]

function WhyUs() {
  const { ref, visible } = useIntersection()

  return (
    <section id="why-us" className="py-28 relative" ref={ref}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,160,42,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4 justify-center flex">The ZenAlpha Advantage</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Why Leading Businesses Choose Us
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'rgba(197,217,238,0.6)' }}>
            We don't just deliver services — we deliver outcomes. Here's what sets ZenAlpha apart from the rest.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((adv, i) => {
            const Icon = adv.icon
            return (
              <div
                key={adv.title}
                className={`glass rounded-2xl p-7 group hover:border-gold-700 transition-all duration-300 reveal ${visible ? 'visible' : ''}`}
                style={{
                  transitionDelay: `${i * 90}ms`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'rgba(201,160,42,0.1)', border: '1px solid rgba(201,160,42,0.2)' }}
                >
                  <Icon size={18} style={{ color: '#c9a02a' }} />
                </div>
                <h3 className="font-bold text-white mb-3 text-base">{adv.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.58)' }}>
                  {adv.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Process ───────────────────────────────────────────────────────────────────

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Consultation',
    desc: 'We begin with a thorough understanding of your business objectives, challenges, and technical landscape.',
  },
  {
    num: '02',
    title: 'Strategy & Planning',
    desc: 'Our experts design a tailored roadmap — selecting the right technologies, resources, and timelines for your needs.',
  },
  {
    num: '03',
    title: 'Execution & Deployment',
    desc: 'Rapid, precise deployment of solutions with full transparency, milestone tracking, and zero-compromise quality.',
  },
  {
    num: '04',
    title: 'Optimization & Support',
    desc: 'Post-deployment monitoring, continuous optimization, and 24/7 support ensure lasting performance and ROI.',
  },
]

function Process() {
  const { ref, visible } = useIntersection()

  return (
    <section id="process" className="py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4 justify-center flex">How We Work</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Our Delivery Process
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'rgba(197,217,238,0.6)' }}>
            A structured, transparent, and agile methodology — from first conversation to full deployment.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div
            className="absolute top-7 left-0 right-0 h-px hidden lg:block"
            style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(201,160,42,0.25) 20%, rgba(201,160,42,0.25) 80%, transparent 95%)' }}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.num}
                className={`relative reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative z-10"
                  style={{
                    background: 'linear-gradient(135deg, rgba(201,160,42,0.2) 0%, rgba(22,48,88,0.6) 100%)',
                    border: '1px solid rgba(201,160,42,0.35)',
                  }}
                >
                  <span className="font-mono text-base font-bold" style={{ color: '#c9a02a' }}>
                    {step.num}
                  </span>
                </div>
                <h3 className="font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.58)' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Technologies ──────────────────────────────────────────────────────────────

const TECH_STACKS = [
  { label: 'AWS', category: 'Cloud' },
  { label: 'Azure', category: 'Cloud' },
  { label: 'Google Cloud', category: 'Cloud' },
  { label: 'React', category: 'Frontend' },
  { label: 'Node.js', category: 'Backend' },
  { label: 'Python', category: 'AI/ML' },
  { label: 'TensorFlow', category: 'AI/ML' },
  { label: 'Docker', category: 'DevOps' },
  { label: 'Kubernetes', category: 'DevOps' },
  { label: 'Cisco', category: 'Telecom' },
  { label: 'Nokia', category: 'Telecom' },
  { label: 'Ericsson', category: 'Telecom' },
  { label: 'Ceragon IP20C', category: 'Telecom' },
  { label: '4G & 5G', category: 'Telecom' },
  { label: 'Terraform', category: 'DevOps' },
  { label: 'Staffing', category: 'Manpower' },
  { label: 'Recruitment', category: 'Manpower' },
  { label: 'Engineers', category: 'Manpower' },
  { label: 'Workforce', category: 'Manpower' },
  { label: 'Laptops', category: 'Rental' },
  { label: 'Servers', category: 'Rental' },
  { label: 'IT Assets', category: 'Rental' },
  { label: 'Telecom Tools', category: 'Rental' },
  
]
function Technologies() {
  const { ref, visible } = useIntersection()
  const [active, setActive] = useState<string | null>(null)
  const categories = [...new Set(TECH_STACKS.map((t) => t.category))]

  const filtered = active ? TECH_STACKS.filter((t) => t.category === active) : TECH_STACKS

  return (
    <section id="technologies" className="py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-12 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4 justify-center flex">Technology Stack</div>
          <h2 className="text-4xl font-bold text-white mb-5">
            Tools That Power Our Solutions
          </h2>
        </div>

        {/* Category filter */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 reveal ${visible ? 'visible' : ''}`}>
          <button
            onClick={() => setActive(null)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 ${
              active === null
                ? 'text-navy-900'
                : 'text-navy-200 hover:text-white'
            }`}
            style={
              active === null
                ? { background: '#c9a02a', color: '#050d1a' }
                : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(197,217,238,0.7)' }
            }
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat === active ? null : cat)}
              className="px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200"
              style={
                active === cat
                  ? { background: '#c9a02a', color: '#050d1a' }
                  : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(197,217,238,0.7)' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {filtered.map((tech, i) => (
            <div
              key={tech.label}
              className={`reveal ${visible ? 'visible' : ''} group px-5 py-3 rounded-xl glass-light cursor-default transition-all duration-300 hover:border-gold-600`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="text-sm font-medium text-white group-hover:text-yellow-300 transition-colors">
                {tech.label}
              </span>
              <span className="ml-2 text-xs font-mono" style={{ color: 'rgba(201,160,42,0.6)' }}>
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── FAQ ───────────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: 'What industries does ZenAlpha Technologies serve?',
    a: "We serve Telecom Operators & Vendors, IT & Software Companies, Manufacturing Units, E-commerce & Startups, and Government & Enterprise clients — providing tailored solutions across all these verticals.",
  },
  {
    q: 'Does ZenAlpha offer end-to-end project management?',
    a: "Yes. From initial consultation and strategy design through to deployment, optimization, and 24/7 ongoing support — we manage the entire lifecycle so you can focus on your core business.",
  },
  {
    q: 'What types of AI solutions do you provide?',
    a: "We build AI-powered chatbots and virtual assistants, automate workflows using advanced AI Agents, and deliver deep analytics solutions that surface actionable business intelligence.",
  },
  {
    q: "Can we rent hardware and software through ZenAlpha?",
    a: "Absolutely. Our Asset Rental Services include laptops, servers, telecom toolkits, and licensed software — available on both short-term and long-term B2B rental plans.",
  },
  {
    q: 'How do I get started with ZenAlpha?',
    a: "Simply reach out via our contact form, email us at zenalphatech@gmail.com, or call +91 7447011767. Our executive team will schedule a discovery consultation within 24 hours.",
  },
  {
    q: 'Do you provide staffing for specialized technical roles?',
    a: "Yes. Our Manpower Solutions cover skilled, semi-skilled, and unskilled staffing with flexible deployments for project-based or long-term engagements, including industry-specific recruitment.",
  },
]

function FAQ() {
  const { ref, visible } = useIntersection()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28" ref={ref}>
      <div className="max-w-3xl mx-auto px-6">
        <div className={`text-center mb-14 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4 justify-center flex">FAQ</div>
          <h2 className="text-4xl font-bold text-white mb-5">Frequently Asked Questions</h2>
          <p className="text-base" style={{ color: 'rgba(197,217,238,0.6)' }}>
            Everything you need to know before partnering with ZenAlpha.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`glass rounded-2xl overflow-hidden reveal ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-white text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  style={{ color: '#c9a02a', flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}
                />
              </button>
              <div className={`faq-content ${open === i ? 'open' : ''}`}>
                <p className="px-6 pb-6 text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.6)' }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact ───────────────────────────────────────────────────────────────────

function Contact() {
  const { ref, visible } = useIntersection()
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <div className="section-label mb-4 justify-center flex">Initiate Your Transformation</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5">
            Let's Build Something Remarkable
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'rgba(197,217,238,0.6)' }}>
            Reach out through any channel — our executive team is ready to navigate your technological journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className={`lg:col-span-2 space-y-5 reveal-left ${visible ? 'visible' : ''}`}>
            {[
              {
                icon: MapPin,
                title: 'Our Office',
                lines: ['3B/23-408 BSR-2, Near Medanta Hospital', 'Lucknow – 226029, India'],
              },
              {
                icon: Mail,
                title: 'Direct Access',
                lines: ['zenalphatech@gmail.com', 'info@zenalpha.in'],
              },
              {
                icon: Phone,
                title: 'Call Us',
                lines: ['+91 7447011767'],
              },
              {
                icon: Globe,
                title: 'Website',
                lines: ['www.zenalpha.in'],
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="glass rounded-2xl p-5 flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(201,160,42,0.12)' }}
                  >
                    <Icon size={16} style={{ color: '#c9a02a' }} />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
                    {item.lines.map((l) => (
                      <div key={l} className="text-xs" style={{ color: 'rgba(197,217,238,0.6)' }}>{l}</div>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* Map placeholder */}
            <div
              className="glass rounded-2xl overflow-hidden"
              style={{ height: '160px', position: 'relative' }}
            >
              <div className="absolute inset-0 mesh-grid opacity-40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <MapPin size={24} style={{ color: '#c9a02a' }} />
                <span className="text-xs font-mono mt-2" style={{ color: 'rgba(197,217,238,0.5)' }}>
                  Lucknow, Uttar Pradesh, India
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`lg:col-span-3 reveal-right ${visible ? 'visible' : ''}`}>
            {sent ? (
              <div className="glass rounded-2xl p-12 flex flex-col items-center justify-center text-center h-full min-h-96">
                <CheckCircle size={48} style={{ color: '#c9a02a' }} className="mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-sm" style={{ color: 'rgba(197,217,238,0.6)' }}>
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono mb-1.5" style={{ color: 'rgba(197,217,238,0.5)' }}>FULL NAME *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="input-field w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono mb-1.5" style={{ color: 'rgba(197,217,238,0.5)' }}>EMAIL *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="input-field w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono mb-1.5" style={{ color: 'rgba(197,217,238,0.5)' }}>PHONE</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="input-field w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono mb-1.5" style={{ color: 'rgba(197,217,238,0.5)' }}>SERVICE OF INTEREST</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="input-field w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="">Select a service</option>
                      <option value="telecom">Telecom Services</option>
                      <option value="it">IT Solutions</option>
                      <option value="ai">Artificial Intelligence</option>
                      <option value="manpower">Manpower Solutions</option>
                      <option value="assets">Asset Rentals</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono mb-1.5" style={{ color: 'rgba(197,217,238,0.5)' }}>MESSAGE *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project and requirements..."
                    rows={5}
                    className="input-field w-full rounded-xl px-4 py-3 text-sm resize-none"
                  />
                </div>
                <button type="submit" className="btn-gold w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2">
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Careers ───────────────────────────────────────────────────────────────────

function Careers() {
  const { ref, visible } = useIntersection()
  return (
    <section id="careers" className="py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`glass rounded-3xl p-12 flex flex-col lg:flex-row items-center justify-between gap-8 reveal ${visible ? 'visible' : ''}`}
          style={{ background: 'linear-gradient(135deg, rgba(22,48,88,0.6) 0%, rgba(201,160,42,0.08) 100%)' }}
        >
          <div>
            <div className="section-label mb-3">Careers</div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Join the ZenAlpha Team
            </h2>
            <p className="text-sm max-w-md" style={{ color: 'rgba(197,217,238,0.6)' }}>
              We're always looking for talented engineers, strategists, and business developers who thrive on solving complex challenges and driving real-world impact.
            </p>
          </div>
          <a
            href="mailto:zenalphatech@gmail.com?subject=Career Enquiry"
            className="btn-gold px-8 py-3.5 rounded-xl font-semibold whitespace-nowrap flex items-center gap-2"
          >
            View Open Roles <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  return (
    <>
      <footer className="pt-20 pb-8" style={{ borderTop: '1px solid rgba(201,160,42,0.15)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <LogoMark size={32} />
                <div>
                  <div className="font-bold text-white">ZenAlpha</div>
                  <div className="text-xs font-mono" style={{ color: '#c9a02a' }}>TECHNOLOGIES</div>
                </div>
              </div>
              <p className="text-xs leading-relaxed mb-5" style={{ color: 'rgba(197,217,238,0.5)' }}>
                Zen Thinking, Alpha Action. A multi-service solutions provider delivering cutting-edge technology, telecom, AI, manpower, and asset solutions.
              </p>
              <div className="flex gap-3">
                {[Share2, AtSign, Rss, Video].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{ background: 'rgba(201,160,42,0.1)', border: '1px solid rgba(201,160,42,0.2)' }}
                  >
                    <Icon size={14} style={{ color: '#c9a02a' }} />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <div className="font-mono text-xs tracking-widest mb-5" style={{ color: '#c9a02a' }}>SERVICES</div>
              <ul className="space-y-3">
                {['Telecom Services', 'IT Solutions', 'Artificial Intelligence', 'Manpower Solutions', 'Asset Rentals'].map((s) => (
                  <li key={s}>
                    <a href="#services" className="text-xs hover:text-white transition-colors" style={{ color: 'rgba(197,217,238,0.5)' }}>
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <div className="font-mono text-xs tracking-widest mb-5" style={{ color: '#c9a02a' }}>COMPANY</div>
              <ul className="space-y-3">
                {[
                  { label: 'About Us', href: '#about' },
                  { label: 'Industries', href: '#industries' },
                  { label: 'Why ZenAlpha', href: '#why-us' },
                  { label: 'Process', href: '#process' },
                  { label: 'Careers', href: '#careers' },
                  { label: 'FAQ', href: '#faq' },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-xs hover:text-white transition-colors" style={{ color: 'rgba(197,217,238,0.5)' }}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div className="font-mono text-xs tracking-widest mb-5" style={{ color: '#c9a02a' }}>CONTACT</div>
              <ul className="space-y-4">
                <li className="flex items-start gap-2.5">
                  <MapPin size={12} className="mt-0.5 flex-shrink-0" style={{ color: '#c9a02a' }} />
                  <span className="text-xs" style={{ color: 'rgba(197,217,238,0.5)' }}>
                    3B/23-408 BSR-2, Near Medanta Hospital, Lucknow – 226029
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={12} style={{ color: '#c9a02a' }} />
                  <a href="mailto:zenalphatech@gmail.com" className="text-xs hover:text-white transition-colors" style={{ color: 'rgba(197,217,238,0.5)' }}>
                    zenalphatech@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone size={12} style={{ color: '#c9a02a' }} />
                  <a href="tel:+917447011767" className="text-xs hover:text-white transition-colors" style={{ color: 'rgba(197,217,238,0.5)' }}>
                    +91 7447011767
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe size={12} style={{ color: '#c9a02a' }} />
                  <a href="https://www.zenalpha.in" target="_blank" rel="noopener noreferrer" className="text-xs hover:text-white transition-colors" style={{ color: 'rgba(197,217,238,0.5)' }}>
                    www.zenalpha.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="gold-divider mb-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: 'rgba(197,217,238,0.35)' }}>
              © {new Date().getFullYear()} ZenAlpha Technologies. All rights reserved.
            </p>
            <div className="flex gap-5">
              <button
                onClick={() => setShowPrivacy(true)}
                className="text-xs hover:text-white transition-colors"
                style={{ color: 'rgba(197,217,238,0.35)' }}
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setShowTerms(true)}
                className="text-xs hover:text-white transition-colors"
                style={{ color: 'rgba(197,217,238,0.35)' }}
              >
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Modal */}
      {showPrivacy && (
        <Modal title="Privacy Policy" onClose={() => setShowPrivacy(false)}>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.7)' }}>
            <strong className="text-white">Effective Date:</strong> January 1, 2025
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.65)' }}>
            ZenAlpha Technologies ("we", "us", or "our") is committed to protecting your personal information. This policy describes how we collect, use, and safeguard data when you interact with our services or website.
          </p>
          <h4 className="font-semibold text-white mb-2 text-sm">Information We Collect</h4>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.65)' }}>
            We may collect personal information including name, email address, phone number, company details, and inquiry data when you contact us or use our services. We also collect non-personal usage data through standard web analytics.
          </p>
          <h4 className="font-semibold text-white mb-2 text-sm">How We Use Your Data</h4>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.65)' }}>
            Your data is used solely to respond to your inquiries, provide services, improve our offerings, and communicate relevant updates. We do not sell or share your personal information with third parties without your consent, except as required by law.
          </p>
          <h4 className="font-semibold text-white mb-2 text-sm">Data Security</h4>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.65)' }}>
            We implement industry-standard security measures to protect your data. For questions, contact us at zenalphatech@gmail.com.
          </p>
        </Modal>
      )}

      {/* Terms Modal */}
      {showTerms && (
        <Modal title="Terms & Conditions" onClose={() => setShowTerms(false)}>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.7)' }}>
            <strong className="text-white">Effective Date:</strong> January 1, 2025
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.65)' }}>
            By accessing or using ZenAlpha Technologies' website or services, you agree to be bound by these Terms and Conditions.
          </p>
          <h4 className="font-semibold text-white mb-2 text-sm">Services</h4>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.65)' }}>
            ZenAlpha Technologies provides telecom, IT, AI, manpower, and asset rental solutions. All service engagements are governed by separate service agreements entered into between ZenAlpha and the client.
          </p>
          <h4 className="font-semibold text-white mb-2 text-sm">Intellectual Property</h4>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(197,217,238,0.65)' }}>
            All content, logos, and materials on this website are the property of ZenAlpha Technologies and may not be reproduced without prior written consent.
          </p>
          <h4 className="font-semibold text-white mb-2 text-sm">Limitation of Liability</h4>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(197,217,238,0.65)' }}>
            ZenAlpha Technologies shall not be liable for indirect or consequential damages arising from the use of our services beyond what is specified in the applicable service agreement. Contact us at zenalphatech@gmail.com for any queries.
          </p>
        </Modal>
      )}
    </>
  )
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(5,13,26,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="glass rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <button onClick={onClose} className="p-1 text-white hover:text-gold-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ── Back to top + Scroll progress ─────────────────────────────────────────────

function ScrollProgress({ scrollY, maxScroll }: { scrollY: number; maxScroll: number }) {
  const pct = maxScroll > 0 ? Math.min((scrollY / maxScroll) * 100, 100) : 0
  return (
    <div
      id="scroll-progress"
      style={{ width: `${pct}%` }}
    />
  )
}

function BackToTop({ scrollY }: { scrollY: number }) {
  if (scrollY < 400) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-40 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
      style={{
        background: 'linear-gradient(135deg, #c9a02a, #e0c060)',
        boxShadow: '0 4px 20px rgba(201,160,42,0.35)',
      }}
      aria-label="Back to top"
    >
      <ArrowUp size={18} color="#050d1a" />
    </button>
  )
}

// ── Loading Screen ────────────────────────────────────────────────────────────

function Loading() {
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: '#050d1a' }}
    >
      <LogoMark size={72} />
      <div className="mt-6 text-white font-bold text-lg tracking-tight">ZenAlpha</div>
      <div className="mt-1 text-xs font-mono tracking-widest" style={{ color: '#c9a02a' }}>TECHNOLOGIES</div>
      <div className="mt-8 w-32 h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
        <div
          className="h-full rounded-full"
          style={{
            width: '60%',
            background: 'linear-gradient(90deg, #c9a02a, #e0c060)',
            animation: 'shimmer 1.2s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  )
}

// ── App Root ──────────────────────────────────────────────────────────────────

export default function App() {
  const [loading, setLoading] = useState(true)
  const [scrollY, setScrollY] = useState(0)
  const [maxScroll, setMaxScroll] = useState(1)

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY)
    setMaxScroll(document.documentElement.scrollHeight - window.innerHeight)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Intersection observer for all .reveal elements
  useEffect(() => {
    if (loading) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [loading])

  if (loading) return <Loading />

  return (
    <>
      <ScrollProgress scrollY={scrollY} maxScroll={maxScroll} />
      <Navbar scrollY={scrollY} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Industries />
        <WhyUs />
        <Process />
        <Technologies />
        <FAQ />
        <Contact />
        <Careers />
      </main>
      <Footer />
      <BackToTop scrollY={scrollY} />
    </>
  )
}
