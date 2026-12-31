import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, AnimatePresence } from 'motion/react'
import {
  ArrowRight, Baby, BadgeCheck, BookOpen, CalendarCheck, ChevronDown, Clock,
  GraduationCap, HeartHandshake, MapPin, Menu, MessageCircle,
  Navigation, Phone, ShieldCheck, Sparkles, Stethoscope, X, ZoomIn,
} from 'lucide-react'
import data from './data/data.json'
import hero from './assets/hero.webp'
import heroBanner from './assets/hero-banner.webp'
import doctorImg from './assets/doctor.webp'
import heroRight from './assets/hero-right.webp'
import heroRoom from './assets/hero-room.webp'
import reception from './assets/reception.webp'
import receptionLeft from './assets/reception-left.webp'
import treatment from './assets/treatment.webp'
import treatmentRight from './assets/treatment-right.webp'
import detail from './assets/detail.webp'
import detailLeft from './assets/detail-left.webp'
import detailRight from './assets/detail-right.webp'

const images = { hero, heroBanner, doctorImg, heroRoom, heroRight, reception, receptionLeft, treatment, treatmentRight, detail, detailLeft, detailRight }
const { clinic, doctor } = data
const wa = (text) => `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(text)}`
const waGeneral = wa(`Assalamu alaikum, ${clinic.name}. I would like to book a dental appointment. Please share the available chamber time.`)

function Molar({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d="M32 7c-4.2-3.2-10.5-4.4-15.6-1.2C9.6 10.1 8.2 19.4 11.4 28.6c1.9 5.5 2.9 11.8 4 18.2.8 4.9 6.8 5.1 8 .2 1.1-5.6 2.2-11.6 8.6-11.6s7.5 6 8.6 11.6c1.2 4.9 7.2 4.7 8-.2 1.1-6.4 2.1-12.7 4-18.2 3.2-9.2 1.8-18.5-5-22.8C42.5 2.6 36.2 3.8 32 7Z" />
    </svg>
  )
}

function FacebookIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
    </svg>
  )
}

function WhatsAppLogo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ y: 18 }} whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '80px 0px -20px 0px' }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

function ClinicImg({ src, alt, className = '', imgClassName = '', eager = false }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'}
        className={`h-full w-full object-cover ${imgClassName}`} />
    </div>
  )
}

function SectionHead({ eyebrow, title, text, dark = false }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className={`text-xs font-bold uppercase tracking-[0.22em] ${dark ? 'text-amber-300' : 'text-royal-700'}`}>{eyebrow}</p>
      <h2 className={`mt-2 font-display text-4xl font-semibold leading-tight sm:text-5xl ${dark ? 'text-white' : 'text-navy-900'}`}>{title}</h2>
      {text && <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-skysoft-200' : 'text-navy-900/70'}`}>{text}</p>}
    </Reveal>
  )
}

const btnPrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-royal-700 px-6 py-3 text-[15px] font-bold text-white shadow-lg shadow-royal-700/25 transition hover:bg-navy-800 active:scale-[0.98]'
const btnWa = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#128c4b] px-6 py-3 text-[15px] font-bold text-white shadow-lg shadow-green-700/25 transition hover:bg-[#0e703c] active:scale-[0.98]'
const btnGhost = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy-900/20 bg-white/70 px-6 py-3 text-[15px] font-bold text-navy-900 transition hover:border-royal-700 hover:text-royal-700 active:scale-[0.98]'

function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#/, '') || '/')
  useEffect(() => {
    const on = () => { setHash(window.location.hash.replace(/^#/, '') || '/'); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}
const go = (path) => { window.location.hash = path }
function goAnchor(id) {
  const scroll = (tries = 0) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else if (tries < 12) setTimeout(() => scroll(tries + 1), 60)
  }
  if ((window.location.hash.replace(/^#/, '') || '/') !== '/') {
    window.location.hash = '/'
    setTimeout(scroll, 60)
  } else scroll()
}

function Navbar({ route, onBook }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const isActive = (label) => route === `/${label.toLowerCase()}` || (label === 'Services' && route.startsWith('/service/')) || (label === 'Blog' && route.startsWith('/blog/'))
  const links = [
    { label: 'Home', act: () => go('/') },
    { label: 'About', act: () => goAnchor('about') },
    { label: 'Services', act: () => go('/services') },
    { label: 'Doctors', act: () => go('/doctors') },
    { label: 'Gallery', act: () => go('/gallery') },
    { label: 'Blog', act: () => go('/blog') },
    { label: 'FAQ', act: () => goAnchor('faq') },
    { label: 'Contact', act: () => go('/contact') },
  ]
  return (
    <>
      <div className="bg-navy-900 text-skysoft-100">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-6 gap-y-0.5 py-1.5 text-center text-[11px] font-medium leading-snug sm:justify-between sm:py-2 sm:text-left sm:text-xs">
          <span className="inline-flex max-w-full items-start justify-center gap-1.5 leading-snug sm:items-center"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300 sm:mt-0" /><span>{clinic.address}</span></span>
          <span className="hidden items-center gap-1.5 md:inline-flex"><Clock className="h-3.5 w-3.5 text-amber-300" />{clinic.days} · Morning & Evening</span>
          <a href={clinic.phoneHref} className="inline-flex min-h-9 items-center gap-1.5 py-1 font-bold text-white hover:text-amber-300"><Phone className="h-3.5 w-3.5" />{clinic.phoneDisplay}</a>
        </div>
      </div>
    <header className="sticky top-0 z-40 border-b border-skysoft-200 bg-mist-50/92 backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-3 py-3">
        <button onClick={() => go('/')} className="flex min-h-11 min-w-0 items-center gap-2.5 text-left sm:gap-3" aria-label={`${clinic.name} home`}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-royal-700 text-white shadow-md shadow-royal-700/30"><Molar className="h-6 w-6" /></span>
          <span className="leading-tight">
            <span className="block font-display text-[17px] font-bold leading-tight text-navy-900 min-[400px]:text-lg sm:text-[22px]">{clinic.shortName}</span>
            <span className="block text-[9px] font-bold uppercase leading-tight tracking-[0.14em] text-royal-700 min-[400px]:text-[10px] sm:text-[11px] sm:tracking-[0.18em]">{clinic.area}</span>
          </span>
        </button>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {links.map((l) => (
            <button key={l.label} onClick={l.act}
              className={`min-h-11 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition hover:bg-skysoft-100 hover:text-royal-700 ${isActive(l.label) ? 'bg-skysoft-100 text-royal-700' : 'text-navy-900/80'}`}>
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onBook} className={`${btnPrimary} !px-5 max-sm:!hidden`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-navy-900/15 bg-white text-navy-900 xl:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }}
            id="mobile-menu" className="overflow-hidden border-t border-skysoft-200 bg-mist-50 xl:hidden" aria-label="Mobile">
            <div className="wrap grid gap-1 py-3 sm:grid-cols-2">
              {links.map((l) => (
                <button key={l.label} onClick={() => { setOpen(false); l.act() }}
                  className="min-h-11 rounded-xl px-4 text-left text-[15px] font-semibold text-navy-900 hover:bg-skysoft-100">{l.label}</button>
              ))}
              <button onClick={() => { setOpen(false); onBook() }} className={`${btnPrimary} mt-2 sm:col-span-2`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    </>
  )
}

function Hero({ onBook }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbff_0%,#eef5fd_58%,#f4f9fe_100%)]">
      <div className="wrap relative grid items-center gap-8 pb-14 pt-5 sm:pt-8 lg:grid-cols-[47%_53%] lg:gap-10 lg:py-12">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
          className="relative order-1 mx-auto w-full max-w-[500px] sm:max-w-[540px] lg:order-2 lg:ml-auto lg:mr-0 lg:max-w-[560px]">
          <div className="relative aspect-[44/53] w-full overflow-hidden rounded-b-[1.6rem] rounded-t-[999px] bg-[radial-gradient(85%_60%_at_50%_22%,#e8f2fd_0%,rgba(232,242,253,0)_65%),linear-gradient(180deg,#dcecfb_0%,#d3e6fa_55%,#c9def8_100%)] shadow-xl shadow-royal-700/15 ring-1 ring-skysoft-200">
            <span aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/55" />
            <span aria-hidden="true" className="absolute -left-28 top-[46%] h-64 w-64 rounded-full border-[26px] border-white/45" />
            <span aria-hidden="true" className="absolute right-[3%] top-[13%] h-16 w-16 rounded-full bg-amber-300/35 sm:h-20 sm:w-20" />
            <img src={images.heroBanner} alt="Smiling dentist holding a dental mirror, coat marked Afsan Dental Care / Skyline Dental Care"
              loading="eager" fetchPriority="high"
              className="absolute inset-0 h-full w-full bg-transparent object-contain object-center p-3 sm:p-4" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="order-2 flex flex-col justify-center lg:order-1">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-royal-700 shadow-sm ring-1 ring-skysoft-200">
            <HeartHandshake className="h-4 w-4" /> Two Chambers · Pallabi &amp; Mirpur-1
          </p>
          <h1 className="mt-5 font-display text-[42px] font-semibold leading-[1.05] text-navy-900 min-[400px]:text-5xl sm:text-6xl xl:text-7xl">
            Two chambers. <span className="italic text-royal-700">One trusted smile</span> for Mirpur.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-900/70">
            {clinic.name} provides general dental treatment, advanced endodontics, scaling, polishing, whitening, pediatric dental care and facial aesthetics — at Pallabi and Zoo Road, Mirpur-1.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={onBook} className={`${btnPrimary} w-full min-[480px]:w-auto`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            <a href={waGeneral} target="_blank" rel="noreferrer" className={`${btnWa} w-full min-[480px]:w-auto`}><MessageCircle className="h-4 w-4" />WhatsApp Booking</a>
            <a href={clinic.phoneHref} className={`${btnGhost} w-full min-[480px]:w-auto`}><Phone className="h-4 w-4" />{clinic.phoneDisplay}</a>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-1 items-stretch gap-3 sm:grid-cols-3">
            {[
              { icon: Clock, t: 'Open Every Day', s: 'Including Friday · confirm time' },
              { icon: GraduationCap, t: 'Dr. Afsana Jui', s: 'BDS (DU) · PGT Oral & Maxillofacial Surgery' },
              { icon: MapPin, t: 'Pallabi & Mirpur-1', s: 'Two chambers, one booking number' },
            ].map((c) => (
              <div key={c.t} className="h-full rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-skysoft-200">
                <c.icon className="h-5 w-5 text-royal-700" />
                <p className="mt-2 text-[15px] font-bold text-navy-900">{c.t}</p>
                <p className="text-[13px] leading-relaxed text-navy-900/70">{c.s}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-royal-700">About the Clinic</p>
          <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">Complete dental care at two Mirpur chambers</h2>
          <p className="mt-4 leading-relaxed text-navy-900/75">
            Afsan Dental Care is at House 11, Road NS1, Block K, Eastern Housing Pallabi, opposite Grameen Mosque. Skyline Dental Care is at House 12-13, Road 21, New C Block, Rainkhola Bazar, Zoo Road, Mirpur-1. Both chambers share one booking number, so you can choose the location closer to you.
          </p>
          <p className="mt-3 leading-relaxed text-navy-900/75">
            Appointments are arranged directly on WhatsApp at {clinic.phoneDisplay}. {clinic.days}. {clinic.hoursNote}
          </p>
          <ul className="mt-6 space-y-3">
            {clinic.focus.map((f) => (
              <li key={f} className="flex items-center gap-3 font-semibold text-navy-900">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-skysoft-100 text-royal-700"><BadgeCheck className="h-4 w-4" /></span>{f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => go('/services')} className={btnPrimary}>Explore Services<ArrowRight className="h-4 w-4" /></button>
            <a href={clinic.facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Facebook</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ClinicImg src={images.reception} alt="Dental clinic reception concept"
            className="h-80 w-full rounded-[2rem] shadow-xl shadow-navy-900/15 sm:h-[480px] lg:rounded-[2.5rem]" />
        </Reveal>
      </div>
    </section>
  )
}

const serviceIcons = { 'general-dental-treatment': Stethoscope, 'advanced-endodontics': ShieldCheck, 'scaling-polishing': Sparkles, 'teeth-whitening': Sparkles, 'pediatric-dental-care': Baby, 'facial-aesthetics': HeartHandshake }

function ServiceCards({ onBook }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.services.map((s, i) => {
        const Icon = serviceIcons[s.id] || Sparkles
        return (
          <Reveal key={s.id} delay={(i % 3) * 0.08} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-md shadow-navy-900/8 ring-1 ring-skysoft-200 transition hover:-translate-y-1 hover:shadow-xl">
              <ClinicImg src={images[s.image]} alt={`Illustration for ${s.title}`} className="h-48 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-skysoft-100 text-royal-700"><Icon className="h-5 w-5" /></span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${s.status === 'Clinic service' ? 'bg-royal-700/10 text-royal-700' : 'bg-amber-500/15 text-[#8a6d1f]'}`}>{s.status}</span>
                </div>
                <h3 className="mt-4 font-display text-[26px] font-semibold leading-snug text-navy-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy-900/75">{s.short}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={() => go(`/service/${s.id}`)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-navy-900/15 px-4 text-sm font-bold text-navy-900 transition hover:border-royal-700 hover:text-royal-700">Learn More<ArrowRight className="h-4 w-4" /></button>
                  <button onClick={() => onBook(s.title)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-royal-700 px-4 text-sm font-bold text-white transition hover:bg-navy-800"><CalendarCheck className="h-4 w-4" />Book</button>
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

function DoctorCard({ onBook, detailed = false }) {
  return (
    <Reveal>
      <article className="mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-navy-900/10 ring-1 ring-skysoft-200 md:grid-cols-[42%_58%]">
        <div className="relative">
          <ClinicImg src={images.doctorImg} alt="Dentist in navy hijab and mask working in a clinic, coat marked Afsan Dental Care / Skyline Dental Care; not a verified photo of Dr. Afsana Jui" imgClassName="object-[62%_18%]" className="h-[420px] w-full min-[480px]:h-[480px] md:h-full md:min-h-[520px]" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/45 to-transparent p-5 pt-12 text-white sm:p-6">
            <p className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{doctor.label}</p>
            <p className="mt-1 text-sm text-skysoft-200">{doctor.nameNote}.</p>
          </div>
        </div>
        <div className="p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-700">Credentials</p>
          <ul className="mt-4 space-y-3">
            {doctor.credentials.map((c) => (
              <li key={c} className="flex gap-3 font-semibold text-navy-900">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />{c}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-royal-700">Focus areas</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {doctor.focusAreas.map((f) => (
              <span key={f} className="rounded-full bg-skysoft-100 px-3.5 py-1.5 text-[13px] font-semibold text-navy-900">{f}</span>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-navy-900/70">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
            Chamber days: {clinic.days}. {clinic.hoursNote}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => onBook()} className={`${btnPrimary} w-full min-[480px]:w-auto`}><CalendarCheck className="h-4 w-4" />Book with Doctor</button>
            <a href={waGeneral} target="_blank" rel="noreferrer" className={`${btnWa} w-full min-[480px]:w-auto`}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            {!detailed && <button onClick={() => go('/doctors')} className={`${btnGhost} w-full min-[480px]:w-auto`}>Doctor Details</button>}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function BookingForm({ preselect }) {
  const today = useMemo(() => new Date().toLocaleDateString('en-CA'), [])
  const [form, setForm] = useState({ name: '', phone: '', service: '', doctor: doctor.bookingOption, chamber: clinic.chambers[0].name, date: '', time: '', message: '' })
  const [errors, setErrors] = useState({})
  const [preview, setPreview] = useState(false)
  const previewHead = useRef(null)
  useEffect(() => { if (preview) previewHead.current?.focus() }, [preview])
  useEffect(() => { if (preselect) setForm((f) => ({ ...f, service: preselect })) }, [preselect])
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: '' })); setPreview(false) }
  const validate = () => {
    const e = {}
    if (form.name.trim().length < 3) e.name = 'Please enter the patient name.'
    const digits = form.phone.replace(/[\s-]/g, '')
    if (!/^(\+880|880|0)1[3-9]\d{8}$/.test(digits)) e.phone = 'Enter a valid Bangladesh mobile number, e.g. 01XXXXXXXXX.'
    if (!form.service) e.service = 'Please choose a service.'
    if (!form.date) e.date = 'Please choose a preferred date.'
    else if (form.date < today) e.date = 'Please choose today or a future date.'
    
    if (!form.time) e.time = 'Please choose a preferred time.'
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const messageText = [
    `Assalamu alaikum, ${clinic.name}. I would like to book an appointment.`,
    '',
    `Patient Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Service: ${form.service}`,
    `Preferred Doctor: ${form.doctor}`,
    `Preferred Chamber: ${form.chamber}`,
    `Preferred Date: ${form.date}`,
    `Preferred Time: ${form.time} (please confirm exact chamber time)`,
    form.message ? `Message: ${form.message}` : null,
  ].filter(Boolean).join('\n')
  const inputCls = 'min-h-12 w-full min-w-0 max-w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-base text-navy-900 outline-none transition focus:border-royal-700 focus:ring-4 focus:ring-royal-700/15'
  const Field = ({ label, error, children }) => (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-bold text-navy-900">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm font-medium text-red-700">{error}</span>}
    </label>
  )
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-navy-900/10 ring-1 ring-skysoft-200 sm:p-8">
      {!preview ? (
        <form noValidate onSubmit={(ev) => { ev.preventDefault(); if (validate()) setPreview(true) }} className="grid min-w-0 gap-5 sm:grid-cols-2 [&>*]:min-w-0">
          <Field label="Patient Name *" error={errors.name}>
            <input name="name" aria-invalid={!!errors.name} className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Fatema Rahman" autoComplete="name" />
          </Field>
          <Field label="Phone (WhatsApp) *" error={errors.phone}>
            <input name="phone" type="tel" aria-invalid={!!errors.phone} className={inputCls} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" />
          </Field>
          <Field label="Service *" error={errors.service}>
            <select name="service" aria-invalid={!!errors.service} className={inputCls} value={form.service} onChange={(e) => set('service', e.target.value)}>
              <option value="">Choose a service</option>
              {data.services.map((s) => <option key={s.id} value={s.title}>{s.title}{s.status !== 'Clinic service' ? ' (demo — to confirm)' : ''}</option>)}
              <option value="General dental consultation">General dental consultation</option>
            </select>
          </Field>
          <Field label="Preferred Doctor">
            <select className={inputCls} value={form.doctor} onChange={(e) => set('doctor', e.target.value)}>
              <option value={doctor.bookingOption}>{doctor.bookingOption}</option>
              <option value="No preference">No preference</option>
            </select>
          </Field>
          <Field label="Preferred Chamber">
            <select className={inputCls} value={form.chamber} onChange={(e) => set('chamber', e.target.value)}>
              {clinic.chambers.map((ch) => <option key={ch.name} value={ch.name}>{ch.name}</option>)}
            </select>
          </Field>
          <Field label="Preferred Date *" error={errors.date}>
            <input type="date" name="date" aria-invalid={!!errors.date} min={today} className={inputCls} value={form.date} onChange={(e) => set('date', e.target.value)} />
          </Field>
          <Field label="Preferred Time *" error={errors.time}>
            <select name="time" aria-invalid={!!errors.time} className={inputCls} value={form.time} onChange={(e) => set('time', e.target.value)}>
              <option value="">Choose a time</option>
              <option>Morning (10 AM–1 PM)</option><option>Evening (5–9 PM)</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Message">
              <textarea rows={3} className={inputCls} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Describe your dental concern, pain, or any question…" />
            </Field>
          </div>
          <p className="text-sm text-navy-900/65 sm:col-span-2">
            Chamber days: {clinic.days}. {clinic.hoursNote} Your details open in WhatsApp — nothing is sent until you press send there.
          </p>
          <button type="submit" className={`${btnPrimary} sm:col-span-2`}><CalendarCheck className="h-4 w-4" />Preview Appointment Request</button>
        </form>
      ) : (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <h3 ref={previewHead} tabIndex={-1} className="font-display text-3xl font-semibold text-navy-900 outline-none">Check your appointment request</h3>
          <dl className="mt-5 space-y-3 rounded-2xl bg-skysoft-100/70 p-5 text-[15px]">
            {[['Patient Name', form.name], ['Phone', form.phone], ['Service', form.service], ['Preferred Doctor', form.doctor], ['Preferred Chamber', form.chamber], ['Preferred Date', form.date], ['Preferred Time', `${form.time} (exact chamber time to confirm)`], ['Message', form.message || '—']].map(([k, v]) => (
              <div key={k} className="grid gap-0.5 sm:grid-cols-[180px_1fr]"><dt className="font-bold text-navy-900">{k}</dt><dd className="text-navy-900/80">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={wa(messageText)} target="_blank" rel="noreferrer" className={`${btnWa} w-full min-[480px]:w-auto`}><MessageCircle className="h-4 w-4" />Send on WhatsApp</a>
            <button onClick={() => setPreview(false)} className={`${btnGhost} w-full min-[480px]:w-auto`}>Edit Details</button>
          </div>
          <p className="mt-4 text-sm text-navy-900/65">This opens WhatsApp to {clinic.phoneDisplay} with the message ready. Please press send in WhatsApp to complete your request.</p>
        </motion.div>
      )}
    </div>
  )
}

function MapBlock() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {clinic.chambers.map((ch) => (
        <div key={ch.name} className="flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-navy-900/10 ring-1 ring-skysoft-200">
          <iframe title={`Map — ${ch.name}, ${ch.address}`} src={ch.mapEmbed} loading="lazy"
            className="h-72 w-full border-0 sm:h-80" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <div className="flex flex-1 flex-col gap-4 p-5">
            <div>
              <h3 className="font-display text-2xl font-semibold leading-snug text-navy-900">{ch.name}</h3>
              <p className="mt-1 flex items-start gap-2 text-[15px] font-medium leading-relaxed text-navy-900/75"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />{ch.address}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-2">
              <a href={ch.mapOpen} target="_blank" rel="noreferrer" className={`${btnGhost} w-full min-[480px]:w-auto`}><MapPin className="h-4 w-4" />Open in Google Maps</a>
              <a href={ch.mapDirections} target="_blank" rel="noreferrer" className={`${btnPrimary} w-full min-[480px]:w-auto`}><Navigation className="h-4 w-4" />Get Directions</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ContactCards() {
  const cards = [
    ...clinic.chambers.map((ch) => ({ icon: MapPin, t: ch.name, s: ch.address, href: ch.mapDirections, cta: 'Get Directions' })),
    { icon: Phone, t: 'Call the Clinic', s: clinic.phoneDisplay, href: clinic.phoneHref, cta: 'Call Now' },
    { icon: MessageCircle, t: 'WhatsApp Booking', s: `${clinic.phoneDisplay} — one number for both chambers`, href: waGeneral, cta: 'Message on WhatsApp' },
    { icon: Clock, t: 'Chamber Days & Hours', s: `${clinic.days}. ${clinic.hoursNote}`, href: waGeneral, cta: 'Confirm Time' },
    { icon: FacebookIcon, t: 'Facebook', s: 'Afsan Dental Care / Skyline Dental Care public post with both chamber addresses', href: clinic.facebook, cta: 'Open Facebook Post' },
  ]
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <Reveal key={c.t} className="h-full">
          <div className="flex h-full flex-col rounded-[1.6rem] bg-white p-6 shadow-md shadow-navy-900/8 ring-1 ring-skysoft-200">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-skysoft-100 text-royal-700"><c.icon className="h-5 w-5" /></span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">{c.t}</h3>
            <p className="mt-1 flex-1 text-[15px] leading-relaxed text-navy-900/75">{c.s}</p>
            <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-royal-700 hover:text-navy-800">{c.cta}<ArrowRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {data.faqs.map((f, i) => (
        <Reveal key={f.q}>
          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-skysoft-200">
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
              className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy-900">
              {f.q}
              <ChevronDown className={`h-5 w-5 shrink-0 text-royal-700 transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="overflow-hidden">
                  <p className="px-5 pb-5 leading-relaxed text-navy-900/75">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function GalleryGrid({ limit, onOpen }) {
  const items = limit ? data.gallery.slice(0, limit) : data.gallery
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map((g, i) => (
        <Reveal key={g.caption} delay={(i % 4) * 0.06} className="h-full">
          <button onClick={() => onOpen(i)} className="group relative block h-full w-full overflow-hidden rounded-[1.4rem] text-left shadow-md shadow-navy-900/10" aria-label={`Open gallery image: ${g.caption}`}>
            <img src={images[g.image]} alt={g.caption} loading="lazy" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-56" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-3 pt-8 text-xs font-semibold text-white sm:text-sm">{g.caption}</span>
            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-navy-900 opacity-90 transition group-hover:opacity-100"><ZoomIn className="h-4 w-4" /></span>
          </button>
        </Reveal>
      ))}
    </div>
  )
}

function BlogCards({ limit }) {
  const items = limit ? data.blog.slice(0, limit) : data.blog
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((b, i) => (
        <Reveal key={b.id} delay={i * 0.08} className="h-full">
          <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-md shadow-navy-900/8 ring-1 ring-skysoft-200 transition hover:-translate-y-1 hover:shadow-xl">
            <ClinicImg src={images[b.image]} alt={`Illustration for article: ${b.title}`} className="h-48 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
            <div className="flex flex-1 flex-col p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-royal-700"><BookOpen className="h-4 w-4" />{b.category} · Demo article</p>
              <h3 className="mt-3 font-display text-[26px] font-semibold leading-snug text-navy-900">{b.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy-900/75">{b.excerpt}</p>
              <button onClick={() => go(`/blog/${b.id}`)} className="mt-5 inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-royal-700 hover:text-navy-800">Read Article<ArrowRight className="h-4 w-4" /></button>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

function HomePage({ onBook, preselect, openLightbox }) {
  return (
    <>
      <Hero onBook={() => onBook()} />
      <About />
      <section id="services" className="scroll-mt-24 bg-gradient-to-b from-skysoft-100/70 to-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="Dental Services" title="Complete care for the whole family"
            text="Services below are from the clinic's public listing. Please confirm your specific treatment on WhatsApp when booking." />
          <ServiceCards onBook={onBook} />
        </div>
      </section>
      <section id="doctors" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="Meet Our Doctors" title="Meet Dr. Afsana Jui"
            text="BDS (DU), PGT in Oral & Maxillofacial Surgery. Real doctor photo will be added once provided by the clinic — the image shown is illustrative." />
          <DoctorCard onBook={onBook} />
        </div>
      </section>
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead dark eyebrow="Why Choose Us" title="Why patients choose Afsan / Skyline Dental Care" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.whyChoose.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07} className="h-full">
                <div className="h-full rounded-[1.6rem] bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/12">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-500/25 text-amber-300">
                    {[HeartHandshake, GraduationCap, MessageCircle, MapPin][i] && (() => { const I = [HeartHandshake, GraduationCap, MessageCircle, MapPin][i]; return <I className="h-5 w-5" /> })()}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">{w.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-skysoft-200">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist-50 py-16 sm:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <ClinicImg src={images.treatment} alt="Modern dental treatment room concept" className="h-80 w-full rounded-[2rem] shadow-xl shadow-navy-900/15 sm:h-[460px]" />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-royal-700">Dental Technology</p>
              <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">Modern care, explained honestly</h2>
              <p className="mt-3 leading-relaxed text-navy-900/70">Equipment and process details will be published here once confirmed by the clinic. The cards below are demo content for this website concept.</p>
            </Reveal>
            <div className="mt-6 space-y-4">
              {data.technology.map((t) => (
                <Reveal key={t.title}>
                  <div className="rounded-2xl bg-white p-5 ring-1 ring-skysoft-200">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-navy-900">{t.title}</h3>
                      <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-bold text-[#8a6d1f]">{t.status}</span>
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-navy-900/75">{t.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-b from-skysoft-100/80 to-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="Patient Experience" title="Find us, follow us, share your experience"
            text="Real patient words belong to patients, so this demo does not display invented reviews. Visit the clinic Facebook page, find the location on Google Maps, and share your own experience after your visit." />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: FacebookIcon, t: 'See Our Facebook Post', s: 'See the public clinic post with both chamber addresses.', href: clinic.facebook, cta: 'Open Facebook Post' },
              { icon: MapPin, t: 'Find Us on Google Maps', s: clinic.address, href: clinic.mapOpen, cta: 'Open in Google Maps' },
              { icon: MessageCircle, t: 'Share Your Experience', s: 'After your visit, tell the clinic how your care felt on WhatsApp.', href: wa(`Assalamu alaikum, ${clinic.name}. I would like to share my experience after my visit.`), cta: 'Message on WhatsApp' },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-[1.6rem] bg-white p-6 shadow-md shadow-navy-900/8 ring-1 ring-skysoft-200">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-skysoft-100 text-royal-700"><c.icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">{c.t}</h3>
                  <p className="mt-1 flex-1 text-[15px] leading-relaxed text-navy-900/75">{c.s}</p>
                  <a href={c.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-royal-700 hover:text-navy-800">{c.cta}<ArrowRight className="h-4 w-4" /></a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="appointment" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[38%_62%]">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-royal-700">Appointment Booking</p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">Book your visit on WhatsApp in one minute</h2>
            <p className="mt-4 leading-relaxed text-navy-900/75">Fill in the form, check the preview, and send it through WhatsApp to {clinic.phoneDisplay}. The clinic can then confirm your exact chamber time.</p>
            <div className="mt-6 space-y-3 text-[15px] font-semibold text-navy-900">
              <p className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-royal-700" />{clinic.days} · {clinic.hoursNote}</p>
              <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-royal-700" />{clinic.address}</p>
              <p className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-royal-700" />{clinic.phoneDisplay}</p>
            </div>
            <ClinicImg src={images.detail} alt="Dental model and instruments concept" className="mt-7 hidden h-56 w-full rounded-[1.6rem] shadow-lg lg:block" />
          </Reveal>
          <Reveal delay={0.1}><BookingForm preselect={preselect} /></Reveal>
        </div>
      </section>
      <section className="bg-gradient-to-b from-skysoft-100/70 to-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="Gallery" title="Inside the clinic — concept gallery" text="Concept images showing the intended look and feel. Real clinic photos will replace these once provided by the clinic." />
          <GalleryGrid limit={4} onOpen={openLightbox} />
          <div className="mt-8 text-center"><button onClick={() => go('/gallery')} className={btnPrimary}>View Full Gallery<ArrowRight className="h-4 w-4" /></button></div>
        </div>
      </section>
      <section id="faq" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="FAQ" title="Questions patients often ask" />
          <Faq />
        </div>
      </section>
      <section className="bg-gradient-to-b from-skysoft-100/70 to-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="Blog" title="Dental care guidance for you and your family" text="Demo articles for this website concept — general information only, not a substitute for personal dental advice." />
          <BlogCards />
        </div>
      </section>
      <section id="contact" className="scroll-mt-24 bg-mist-50 py-16 sm:py-20">
        <div className="wrap">
          <SectionHead eyebrow="Contact" title="Visit us in Pallabi or Mirpur-1" text={`${clinic.days}. ${clinic.hoursNote}`} />
          <ContactCards />
          <div className="mt-8"><Reveal><MapBlock /></Reveal></div>
        </div>
      </section>
    </>
  )
}

function PageShell({ eyebrow, title, text, children }) {
  return (
    <section className="overflow-hidden bg-[radial-gradient(46rem_24rem_at_92%_-12%,rgba(245,200,119,0.26),transparent_62%),linear-gradient(180deg,#eaf2fb_0%,#f2f7fd_52%,#f7fbff_100%)] py-16 sm:py-20">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />
        {children}
      </div>
    </section>
  )
}

function Footer({ onBook }) {
  return (
    <footer className="bg-navy-950 pb-[calc(5.25rem_+_max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))] text-skysoft-200">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-royal-700 text-white"><Molar className="h-6 w-6" /></span>
            <div className="leading-tight">
              <p className="font-display text-[22px] font-bold text-white">{clinic.shortName}</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">{clinic.area}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{clinic.tagline}. General treatment, advanced endodontics, scaling, whitening, pediatric care and facial aesthetics.</p>
          <span className="mt-4 inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/20">Demo Concept Website</span>
        </div>
        <nav aria-label="Footer">
          <h3 className="font-display text-2xl font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-1 text-sm font-medium">
            {[['Home', () => go('/')], ['About', () => goAnchor('about')], ['Services', () => go('/services')], ['Doctors', () => go('/doctors')], ['Gallery', () => go('/gallery')], ['Blog', () => go('/blog')], ['FAQ', () => goAnchor('faq')], ['Contact', () => go('/contact')]].map(([label, act]) => (
              <li key={label}><button onClick={act} className="inline-flex min-h-11 items-center py-1 hover:text-white">{label}</button></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-1 text-sm font-medium">
            {data.services.map((s) => (
              <li key={s.id}><button onClick={() => go(`/service/${s.id}`)} className="inline-flex min-h-11 items-center py-1 text-left hover:text-white">{s.title}{s.status !== 'Clinic service' ? ' (demo — to confirm)' : ''}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            {clinic.chambers.map((ch) => <li key={ch.name} className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /><span><strong className="text-white">{ch.name}:</strong> {ch.address}</span></li>)}
            <li><a href={clinic.phoneHref} className="flex min-h-11 items-center gap-2.5 py-1 font-bold text-white hover:text-amber-300"><Phone className="h-4 w-4 text-amber-300" />{clinic.phoneDisplay}</a></li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" /><span>{clinic.days}. {clinic.hoursNote}</span></li>
            <li><a href={clinic.facebook} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2.5 py-1 font-bold text-white hover:text-amber-300"><FacebookIcon className="h-4 w-4 text-amber-300" />Facebook</a></li>
          </ul>
          <button onClick={() => onBook()} className={`${btnWa} mt-5`}><MessageCircle className="h-4 w-4" />Book on WhatsApp</button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-5 text-xs">
          <p>© {new Date().getFullYear()} {clinic.name}, {clinic.area}. Demo Concept — details to be confirmed by the clinic.</p>
          <p>Pallabi &amp; Mirpur-1 · Open every day · WhatsApp booking</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const route = useRoute()
  const [preselect, setPreselect] = useState('')
  const [lightbox, setLightbox] = useState(-1)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    if (lightbox < 0) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(-1)
      else if (e.key === 'ArrowRight') setLightbox((v) => (v + 1) % data.gallery.length)
      else if (e.key === 'ArrowLeft') setLightbox((v) => (v + data.gallery.length - 1) % data.gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener('keydown', onKey) }
  }, [lightbox])
  const onBook = (service = '') => {
    if (service) setPreselect(service)
    if (route === '/') document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })
    else go('/appointment')
  }
  useEffect(() => {
    const titles = { '/': `${clinic.name} — Pallabi & Mirpur-1, Dhaka`, '/services': `Services — ${clinic.name}`, '/doctors': `Doctors — ${clinic.name}`, '/gallery': `Gallery — ${clinic.name}`, '/blog': `Blog — ${clinic.name}`, '/contact': `Contact — ${clinic.name}`, '/appointment': `Book Appointment — ${clinic.name}` }
    const svc = route.startsWith('/service/') ? data.services.find((x) => x.id === route.split('/')[2]) : null
    const post = route.startsWith('/blog/') ? data.blog.find((x) => x.id === route.split('/')[2]) : null
    document.title = titles[route] || (svc ? `${svc.title} — ${clinic.name}` : post ? `${post.title} — ${clinic.name}` : `${clinic.name} — Pallabi & Mirpur-1, Dhaka`)
  }, [route])

  let page
  if (route === '/services') {
    page = <PageShell eyebrow="Dental Services" title="Our dental services" text="Services are from the clinic's public listing. Please confirm your specific treatment on WhatsApp when booking."><ServiceCards onBook={onBook} /></PageShell>
  } else if (route.startsWith('/service/')) {
    const s = data.services.find((x) => x.id === route.split('/')[2]) || data.services[0]
    page = (
      <PageShell eyebrow={s.status} title={s.title} text={s.short}>
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">
          <Reveal><ClinicImg src={images[s.image]} alt={`Illustration for ${s.title}`} className="h-80 w-full rounded-[2rem] shadow-xl sm:h-[440px]" /></Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[2rem] bg-white p-7 shadow-lg ring-1 ring-skysoft-200 sm:p-8">
              <p className="leading-relaxed text-navy-900/80">{s.detail}</p>
              <ul className="mt-5 space-y-3">
                {s.points.map((p) => <li key={p} className="flex gap-3 font-semibold text-navy-900"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal-700" />{p}</li>)}
              </ul>
              <p className="mt-5 flex gap-2 text-sm text-navy-900/70"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />{clinic.days}. {clinic.hoursNote}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => onBook(s.title)} className={`${btnPrimary} w-full min-[480px]:w-auto`}><CalendarCheck className="h-4 w-4" />Book This Service</button>
                <a href={wa(`Assalamu alaikum, ${clinic.name}. I would like to know more about ${s.title}.`)} target="_blank" rel="noreferrer" className={`${btnWa} w-full min-[480px]:w-auto`}><MessageCircle className="h-4 w-4" />Ask on WhatsApp</a>
                <button onClick={() => go('/services')} className={`${btnGhost} w-full min-[480px]:w-auto`}>All Services</button>
              </div>
            </div>
          </Reveal>
        </div>
      </PageShell>
    )
  } else if (route === '/doctors') {
    page = (
      <PageShell eyebrow="Meet Our Doctors" title="Doctor at Afsan / Skyline Dental Care" text="Real doctor photo will be added once provided by the clinic. The image shown is illustrative and is not presented as the real Dr. Afsana Jui.">
        <DoctorCard onBook={onBook} detailed />
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-3">
          {doctor.credentials.map((c) => (
            <Reveal key={c} className="h-full"><div className="h-full rounded-[1.6rem] bg-white p-6 text-center shadow-md ring-1 ring-skysoft-200">
              <GraduationCap className="mx-auto h-8 w-8 text-royal-700" /><p className="mt-3 font-bold text-navy-900">{c}</p>
            </div></Reveal>
          ))}
        </div>
      </PageShell>
    )
  } else if (route === '/gallery') {
    page = <PageShell eyebrow="Gallery" title="Clinic concept gallery" text="Concept images showing the intended look and feel. Real clinic photos will replace these once provided by the clinic. Tap any image to view it larger."><GalleryGrid onOpen={setLightbox} /></PageShell>
  } else if (route === '/blog') {
    page = <PageShell eyebrow="Blog" title="Dental care guidance" text="Demo articles for this website concept — general information only."><BlogCards /></PageShell>
  } else if (route.startsWith('/blog/')) {
    const b = data.blog.find((x) => x.id === route.split('/')[2]) || data.blog[0]
    page = (
      <PageShell eyebrow={`${b.category} · Demo article`} title={b.title} text={b.excerpt}>
        <div className="mx-auto max-w-3xl">
          <Reveal><ClinicImg src={images[b.image]} alt={`Illustration for article: ${b.title}`} className="h-72 w-full rounded-[2rem] shadow-xl sm:h-96" /></Reveal>
          <Reveal delay={0.08}>
            <article className="mt-8 rounded-[2rem] bg-white p-7 shadow-lg ring-1 ring-skysoft-200 sm:p-9">
              {b.body.map((p) => <p key={p.slice(0, 24)} className="mb-4 leading-[1.85] text-navy-900/85 last:mb-0">{p}</p>)}
              <div className="mt-7 flex flex-wrap gap-3 border-t border-skysoft-200 pt-6">
                <button onClick={() => onBook()} className={`${btnPrimary} w-full min-[480px]:w-auto`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
                <button onClick={() => go('/blog')} className={`${btnGhost} w-full min-[480px]:w-auto`}>All Articles</button>
              </div>
            </article>
          </Reveal>
        </div>
      </PageShell>
    )
  } else if (route === '/contact') {
    page = (
      <PageShell eyebrow="Contact" title="Contact Afsan / Skyline Dental Care" text={`${clinic.days}. ${clinic.hoursNote}`}>
        <ContactCards />
        <div className="mt-8"><Reveal><MapBlock /></Reveal></div>
      </PageShell>
    )
  } else if (route === '/appointment') {
    page = (
      <PageShell eyebrow="Appointment Booking" title="Book your appointment" text={`Fill in the form, check the preview, and send it through WhatsApp to ${clinic.phoneDisplay}.`}>
        <div className="mx-auto max-w-3xl"><Reveal><BookingForm preselect={preselect} /></Reveal></div>
      </PageShell>
    )
  } else {
    page = <HomePage onBook={onBook} preselect={preselect} openLightbox={setLightbox} />
  }

  return (
    <div className="min-h-screen overflow-x-clip">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-amber-500 via-royal-700 to-navy-900" />
      <Navbar route={route} onBook={() => onBook()} />
      <main>{page}</main>
      <Footer onBook={onBook} />
      <a href={waGeneral} target="_blank" rel="noreferrer" aria-label="WhatsApp Booking" title="WhatsApp Booking"
        className="fixed bottom-[calc(1rem+max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))] right-[max(1rem,calc((100vw-var(--page-max))/2+1.5rem))] z-40 grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full bg-[#1da851] text-white shadow-2xl shadow-green-700/40 ring-1 ring-white/40 transition duration-200 hover:scale-105 hover:bg-[#178a43] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:scale-95 sm:h-[58px] sm:w-[58px]">
        <WhatsAppLogo className="h-8 w-8" />
      </a>
      <AnimatePresence>
        {lightbox >= 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/92 p-4" onClick={() => setLightbox(-1)} role="dialog" aria-modal="true" aria-label="Gallery image viewer">
            <motion.figure initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <img src={images[data.gallery[lightbox].image]} alt={data.gallery[lightbox].caption} className="max-h-[78vh] w-full rounded-[1.6rem] object-contain bg-navy-900" />
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-white">
                <span className="font-semibold">{data.gallery[lightbox].caption}</span>
                <span className="flex gap-2">
                  <button aria-label="Previous image" onClick={() => setLightbox((lightbox + data.gallery.length - 1) % data.gallery.length)} className="min-h-11 rounded-full bg-white/15 px-4 font-bold hover:bg-white/25">Prev</button>
                  <button aria-label="Next image" onClick={() => setLightbox((lightbox + 1) % data.gallery.length)} className="min-h-11 rounded-full bg-white/15 px-4 font-bold hover:bg-white/25">Next</button>
                  <button aria-label="Close viewer" onClick={() => setLightbox(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy-900"><X className="h-5 w-5" /></button>
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
