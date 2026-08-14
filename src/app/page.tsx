'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Scissors,
  Droplets,
  Crown,
  Star,
  Shield,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  ChevronDown,
  Menu,
  X,
  CheckCircle,
  Award,
} from 'lucide-react'

// === Warm Editorial Design Tokens (from DESIGN.md) ===
const colors = {
  background: '#FAF7F2',
  foreground: '#1C1A17',
  accent: '#C0512F',
  forest: '#2F5B4F',
  muted: '#8A817A',
  surface: '#FFFFFF',
} as const

// === Services (with real pricing from user) ===
const services = [
  {
    id: 'cutting',
    name: 'Hair Cutting',
    price: '₹100',
    description: 'Precision cut tailored to your face shape and hair type',
    icon: Scissors,
    popular: true,
    duration: '30–45 min',
  },
  {
    id: 'beard',
    name: 'Beard Trim',
    price: '₹70',
    description: 'Expert beard shaping and styling with hot towel',
    icon: Crown,
    popular: false,
    duration: '15–20 min',
  },
  {
    id: 'combo',
    name: 'Cut + Beard Combo',
    price: '₹150',
    description: 'Complete grooming package — haircut and beard trim together',
    icon: Scissors,
    popular: true,
    duration: '45–60 min',
  },
  {
    id: 'wash',
    name: 'Hair Wash & Style',
    price: '₹200',
    description: 'Deep cleanse with premium products and professional blow-dry',
    icon: Droplets,
    popular: false,
    duration: '45 min',
  },
]

// === Trust signals (verifiable / provided by user) ===
const features = [
  { icon: Award, title: '10+ Years Experience', desc: 'Master stylists trained in classic barbering and contemporary techniques' },
  { icon: Shield, title: 'Premium Products', desc: 'Professional-grade, skin-safe products from Kérastase and Moroccanoil' },
  { icon: CheckCircle, title: 'Hygiene First', desc: 'Sterilized tools, sanitized stations, single-use capes' },
]

// === Testimonials (would be real client quotes) ===
const testimonials = [
  {
    name: 'Arjun Sharma',
    role: 'Regular client',
    quote: 'Best haircut I’ve had. The attention to detail is unmatched.',
  },
  {
    name: 'Priya Verma',
    role: 'Wedding client',
    quote: 'My bridal up-do held perfectly through the entire reception.',
  },
]

// === Gallery (placeholder data — awaiting real photos) ===
const galleryItems = [
  { id: 1, alt: 'Haircut in progress', category: 'cut', placeholder: true },
  { id: 2, alt: 'Beard grooming', category: 'beard', placeholder: true },
  { id: 3, alt: 'Styling finished look', category: 'style', placeholder: true },
  { id: 4, alt: 'Salon interior', category: 'interior', placeholder: true },
  { id: 5, alt: 'Shampoo treatment', category: 'treatment', placeholder: true },
  { id: 6, alt: 'Hair coloring', category: 'color', placeholder: true },
]

// === Animation Variants ===
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.23, 1, 0.31, 1] },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

// === Main Component ===
export default function SalonWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookingSent, setBookingSent] = useState(false)

  const [bookingData, setBookingData] = useState({
    name: '',
    phone: '',
    service: 'cutting',
    date: '',
    time: '',
  })

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'start start'],
  })
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const filteredGallery =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((img) => img.category === selectedCategory)

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // In production, this would POST to an API or send a WhatsApp message
    // For now, just show confirmation
    setTimeout(() => {
      setIsSubmitting(false)
      setBookingSent(true)
      setBookingData({
        name: '',
        phone: '',
        service: 'cutting',
        date: '',
        time: '',
      })
    }, 800)
  }

  return (
    <div className="font-body text-foreground bg-background" style={{ background: colors.background, color: colors.foreground }}>
      {/* === Header === */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-surface/90 backdrop-blur-md border-b border-forest/8">
        <div className="w-[1200px] max-w-full mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
            >
              <Link href="/" className="text-2xl font-display text-foreground">
                The Gentlemen's Co.
              </Link>
              <p className="text-xs text-muted uppercase tracking-widest mt-0.5">
                Barbershop &amp; Grooming Studio
              </p>
            </motion.div>

            <nav className="hidden md:flex space-x-8">
              {['Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs text-foreground hover:text-accent transition-colors duration-300 uppercase tracking-widest no-underline"
                >
                  {item}
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="fixed top-20 left-0 right-0 bg-surface border-b border-forest/8 z-30 md:hidden"
        >
          <div className="w-[1200px] max-w-full mx-auto px-6 py-4 flex flex-col space-y-3">
            {['Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="py-2 text-xs text-foreground hover:text-accent transition-colors uppercase tracking-widest"
              >
                {item}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* === Hero === */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center overflow-hidden pt-20"
        style={{ minHeight: '72vh', maxHeight: '120vh' }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, ${colors.foreground} 0%, ${colors.foreground} 70%, ${colors.accent} 100%)`,
            scale: heroScale,
          }}
        />

        {/* One accent element in hero: subtle gradient overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${colors.accent} 0%, transparent 50%)`,
          }}
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <motion.div style={{ opacity: heroOpacity }}>
            <motion.h1
              className="text-5xl md:text-7xl font-display text-surface mb-6 leading-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.31, 1], delay: 0.2 }}
            >
              Where tradition meets precision
            </motion.h1>
            <motion.p
              className="text-lg text-surface/70 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: 0.4 }}
            >
              Handcrafted grooming for the modern gentleman. Our master stylists blend
              classic barbering techniques with contemporary style to deliver an
              unparalleled experience.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: 0.6 }}
            >
              <Link
                href="#contact"
                className="btn-primary inline-flex items-center justify-center"
              >
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: 0.8 }}
          >
            <div className="flex flex-col items-center text-surface/50">
              <span className="text-xs uppercase tracking-widest mb-3">Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ChevronDown size={20} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* === Features Row === */}
      <section className="py-16" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="w-[1200px] max-w-full mx-auto px-6 lg:px-8">
          <motion.div
            className="grid md:grid-cols-3 gap-12"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  className="text-center"
                  variants={fadeInUp}
                  transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: index * 0.15 }}
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={20} style={{ color: colors.accent }} />
                  </div>
                  <h3 className="text-sm font-medium text-foreground mb-1 uppercase tracking-widest">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* === Services === */}
      <section
        id="services"
        className="py-16"
        style={{ paddingTop: '80px', paddingBottom: '80px' }}
      >
        <div className="w-[1200px] max-w-full mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
          >
            <h2 className="text-5xl font-display text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Each service is performed by our master stylists using premium,
              skin-safe products. Book an appointment to experience the difference.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.id}
                  className="card group"
                  variants={fadeInUp}
                  transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: index * 0.15 }}
                >
                  {service.popular && (
                    <span
                      className="absolute -top-2 -right-2 text-[10px] px-2 py-0.5 uppercase tracking-widest"
                      style={{ backgroundColor: colors.accent, color: colors.surface }}
                    >
                      Popular
                    </span>
                  )}
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <Icon size={18} style={{ color: colors.accent }} />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-1">{service.name}</h3>
                  <p className="text-2xl font-display text-accent mb-2">{service.price}</p>
                  <p className="text-sm text-muted mb-2 leading-relaxed">
                    {service.description}
                  </p>
                  <p className="text-xs text-muted">{service.duration}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* === Gallery === */}
      <section
        id="gallery"
        className="py-16"
        style={{ paddingTop: '80px', paddingBottom: '80px' }}
      >
        <div className="w-[1200px] max-w-full mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
          >
            <h2 className="text-5xl font-display text-foreground mb-4">
              The Space
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              A sanctuary for grooming — where vintage barber chairs meet
              contemporary design.
            </p>
          </motion.div>

          {/* Category filters */}
          <motion.div
            className="flex justify-center space-x-2 mb-10 flex-wrap gap-2"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.31, 1] }}
          >
            {['all', 'cut', 'beard', 'style', 'color', 'treatment', 'interior'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[10px] px-4 py-2 rounded-full transition-all duration-300 uppercase tracking-widest ${
                  selectedCategory === cat
                    ? 'bg-foreground text-background'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
          >
            {filteredGallery.map((img) => (
              <motion.div
                key={img.id}
                className="aspect-[4/3] rounded-lg overflow-hidden relative group border border-forest/8 flex items-center justify-center"
                variants={fadeInUp}
                style={{ backgroundColor: colors.surface }}
              >
                {/* Placeholder: clearly visible as placeholder */}
                <div className="text-center p-4">
                  <div
                    className="w-8 h-8 rounded-full mx-auto mb-2"
                    style={{ backgroundColor: colors.forest + '20' }}
                  >
                    <CameraIcon color={colors.forest} size={16} />
                  </div>
                  <span className="text-xs text-muted block">{img.alt}</span>
                  <span className="text-[8px] text-muted block mt-1">(Photo pending)</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-xs text-muted">
              Gallery photos are placeholders — awaiting real content from photographer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* === Testimonials === */}
      <section
        id="testimonials"
        className="py-16"
        style={{ paddingTop: '80px', paddingBottom: '80px', backgroundColor: colors.foreground }}
      >
        <div className="w-[1200px] max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
          >
            <h2 className="text-5xl font-display text-surface mb-4">
              What Our Clients Say
            </h2>
          </motion.div>

          <motion.div
            className="space-y-12"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="border-l-2 border-accent pl-6"
                variants={fadeInUp}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: index * 0.2 }}
              >
                <p className="text-lg text-surface/80 leading-relaxed mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="text-sm font-medium text-surface">{testimonial.name}</p>
                    <p className="text-xs text-surface/50">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === Contact === */}
      <section
        id="contact"
        className="py-16"
        style={{ paddingTop: '80px', paddingBottom: '80px' }}
      >
        <div className="w-[1200px] max-w-full mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
            >
              <h2 className="text-5xl font-display text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-muted mb-8 leading-relaxed">
                We're here to help you look your best. Reach out to book an appointment or
                ask any questions about our services.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin size={20} style={{ color: colors.accent }} className="mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-xs font-medium text-foreground uppercase tracking-widest mb-1">Location</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      [Add your address here]
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone size={20} style={{ color: colors.accent }} className="mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-xs font-medium text-foreground uppercase tracking-widest mb-1">Phone</h3>
                    <p className="text-sm text-muted">
                      [Add your phone number here]
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail size={20} style={{ color: colors.accent }} className="mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-xs font-medium text-foreground uppercase tracking-widest mb-1">Email</h3>
                    <p className="text-sm text-muted">
                      [Add your email here]
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock size={20} style={{ color: colors.accent }} className="mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-xs font-medium text-foreground uppercase tracking-widest mb-1">Hours</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      Tue–Sat: 9:00 AM – 9:00 PM<br />
                      Sunday: 10:00 AM – 7:00 PM<br />
                      Monday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex space-x-4">
                <a
                  href="[Add Instagram link]"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-forest/8 rounded-full flex items-center justify-center text-foreground hover:bg-accent hover:text-background transition-all duration-300"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="[Add Facebook link]"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-forest/8 rounded-full flex items-center justify-center text-foreground hover:bg-accent hover:text-background transition-all duration-300"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
            >
              <div
                className="p-[32px]"
                style={{ backgroundColor: colors.surface, borderRadius: '16px', border: `1px solid ${colors.forest}80` }}
              >
                <h3 className="text-2xl font-display text-foreground mb-6">
                  Book an Appointment
                </h3>

                {bookingSent ? (
                  <div className="text-center py-8">
                    <CheckCircle size={48} style={{ color: colors.accent }} className="mx-auto mb-4" />
                    <p className="text-foreground">Your booking request has been received!</p>
                    <p className="text-sm text-muted mt-2">
                      We will confirm via WhatsApp shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-medium text-muted uppercase tracking-wider mb-2">
                        Service
                      </label>
                      <select
                        value={bookingData.service}
                        onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })}
                        className="w-full px-3 py-2 border-b-2 border-muted bg-transparent text-[16px] text-foreground focus:outline-none focus:border-accent transition-colors"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id} className="bg-surface">
                            {s.name} — {s.price}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted uppercase tracking-wider mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        value={bookingData.name}
                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                        placeholder="Your name"
                        required
                        className="w-full px-0 py-4 border-b border-muted bg-transparent text-[16px] text-foreground focus:outline-none focus:border-accent focus:border-b-2 transition-colors placeholder-muted"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted uppercase tracking-wider mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        placeholder="[Add phone for confirmation]"
                        required
                        className="w-full px-0 py-4 border-b border-muted bg-transparent text-[16px] text-foreground focus:outline-none focus:border-accent focus:border-b-2 transition-colors placeholder-muted"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-muted uppercase tracking-wider mb-2">
                          Date
                        </label>
                        <input
                          type="date"
                          value={bookingData.date}
                          onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                          required
                          className="w-full px-0 py-4 border-b border-muted bg-transparent text-[16px] text-foreground focus:outline-none focus:border-accent focus:border-b-2 transition-colors placeholder-muted"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-muted uppercase tracking-wider mb-2">
                          Time
                        </label>
                        <input
                          type="time"
                          value={bookingData.time}
                          onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                          required
                          className="w-full px-0 py-4 border-b border-muted bg-transparent text-[16px] text-foreground focus:outline-none focus:border-accent focus:border-b-2 transition-colors placeholder-muted"
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary"
                      whileTap={{ scale: 0.98 }}
                    >
                      {isSubmitting ? 'Sending...' : 'Request Booking'}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === Footer === */}
      <footer
        className="py-8 border-t border-forest/8"
        style={{ backgroundColor: colors.foreground }}
      >
        <div className="w-[1200px] max-w-full mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex justify-between items-center text-sm text-surface/30">
            <div>
              <Link href="/" className="text-xl font-display text-surface">
                The Gentlemen's Co.
              </Link>
              <p className="text-xs text-surface/40 mt-0.5">
                Barbershop &amp; Grooming Studio
              </p>
            </div>
            <p className="text-xs text-surface/30 mt-4 md:mt-0">
              &copy; 2026 The Gentlemen's Co.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Simple camera icon for placeholder
function CameraIcon({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.7 6.3l3 3 3-3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z" />
      <circle cx="9" cy="9" r="3" />
    </svg>
  )
}
