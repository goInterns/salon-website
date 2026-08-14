'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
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
  Award,
  CheckCircle,
} from 'lucide-react'

// === Design Tokens (Warm Editorial) ===
const colors = {
  warmCharcoal: '#2F2C25',
  cream: '#F8F4EE',
  parchment: '#EFE9E1',
  terracotta: '#CC7357',
  sage: '#9CA986',
  gold: '#D4B483',
  darkGold: '#B89B5A',
} as const

// === Services Data ===
const services = [
  {
    id: 'cutting',
    name: 'Hair Cutting',
    price: '₹100',
    description: 'Precision cut tailored to your face shape and hair type',
    icon: Scissors,
    popular: true,
    duration: '30-45 min',
  },
  {
    id: 'beard',
    name: 'Beard Trim',
    price: '₹70',
    description: 'Expert beard shaping and styling with hot towel',
    icon: Crown,
    popular: false,
    duration: '15-20 min',
  },
  {
    id: 'combo',
    name: 'Cut + Beard Combo',
    price: '₹150',
    description: 'Complete grooming package — haircut and beard trim together',
    icon: Scissors,
    popular: true,
    duration: '45-60 min',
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
  {
    id: 'blowdry',
    name: 'Blow Dry',
    price: '₹150',
    description: 'Professional blowout for volume, shine, and long-lasting style',
    icon: Star,
    popular: false,
    duration: '30 min',
  },
  {
    id: 'color',
    name: 'Hair Color',
    price: '₹500',
    description: 'Full hair coloring with ammonia-free, long-lasting dyes',
    icon: Crown,
    popular: false,
    duration: '90 min',
  },
  {
    id: 'facial',
    name: 'Facial & Cleanup',
    price: '₹600',
    description: 'Deep cleansing facial with steam, extraction & mask',
    icon: Droplets,
    popular: false,
    duration: '60 min',
  },
  {
    id: 'manicure',
    name: 'Manicure',
    price: '₹400',
    description: 'Complete hand care — cuticle work, shaping & polish',
    icon: Star,
    popular: false,
    duration: '45 min',
  },
]

// === Features ===
const features = [
  { icon: Award, title: 'Master Stylists', desc: '10+ years experience, trained in latest techniques' },
  { icon: Shield, title: 'Premium Products', desc: 'Professional-grade, skin-safe products from Kérastase, Moroccanoil' },
  { icon: CheckCircle, title: 'Hygiene First', desc: 'Sterilized tools, sanitized stations, single-use capes' },
  { icon: Clock, title: 'On-Time Service', desc: 'Respect your time — no long waits, bookings honored to the minute' },
]

// === Testimonials ===
const testimonials = [
  {
    name: 'Arjun Sharma',
    role: 'Regular',
    quote: 'Best haircut I’ve had in Delhi. The attention to detail is unmatched. Will never go anywhere else.',
    rating: 5,
  },
  {
    name: 'Priya Verma',
    role: 'Wedding Client',
    quote: 'My bridal up-do held perfectly through the entire reception. The team is truly artists.',
    rating: 5,
  },
  {
    name: 'Rohan Mehta',
    role: 'Monthly Visit',
    quote: 'Finally found a place that gets my beard right. The hot towel shave is pure luxury.',
    rating: 5,
  },
]

// === Gallery Images ===
const galleryImages = [
  { id: 1, alt: 'Stylist cutting hair', category: 'cut' },
  { id: 2, alt: 'Beard grooming', category: 'beard' },
  { id: 3, alt: 'Styling finished look', category: 'style' },
  { id: 4, alt: 'Salon interior', category: 'interior' },
  { id: 5, alt: 'Luxury shampoo treatment', category: 'treatment' },
  { id: 6, alt: 'Coloring service', category: 'color' },
]

// === Animation Variants ===
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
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
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cut' | 'beard' | 'style' | 'color' | 'treatment' | 'interior'>('all')
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('')
  const [bookingName, setBookingName] = useState('')
  const [bookingPhone, setBookingPhone] = useState('')
  const [bookingService, setBookingService] = useState(services[0].id)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'start start'],
  })
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const filteredGallery =
    selectedCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory)

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setBookingDate('')
      setBookingTime('')
      setBookingName('')
      setBookingPhone('')
      setBookingService(services[0].id)
      alert('Booking received! We will confirm via WhatsApp shortly.')
    }, 1200)
  }

  return (
    <div className="font-sans text-warmCharcoal bg-cream">
      {/* === Progress Bar === */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-cream/30 z-50">
        <div
          className="h-full bg-terracotta transition-all duration-300"
          style={{ width: '0%' }}
        />
      </div>

      {/* === Header === */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-cream/80 backdrop-blur-md border-b border-parchment/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
            >
              <Link href="/" className="text-2xl font-playfair text-warmCharcoal">
                The Gentlemen's Co.
              </Link>
              <p className="text-xs text-sage uppercase tracking-widest mt-0.5">
                Barbershop & Grooming Studio
              </p>
            </motion.div>

            <nav className="hidden md:flex space-x-8">
              {['Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-warmCharcoal/70 hover:text-terracotta transition-colors duration-300 uppercase tracking-widest"
                >
                  {item}
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-warmCharcoal hover:text-terracotta transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 bg-cream border-b border-parchment/40 z-30 md:hidden"
          >
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col space-y-3">
              {['Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-2 text-sm text-warmCharcoal/80 hover:text-terracotta transition-colors uppercase tracking-widest"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Hero === */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden pt-16"
      >
        {/* Hero Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-warmCharcoal via-warmCharcoal/95 to-warmCharcoal/80"
          style={{ scale: heroScale }}
        />

        {/* Subtle texture overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212,180,131,0.3) 0%, transparent 50%)`,
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div
            className="mb-12"
            style={{ opacity: heroOpacity }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-playfair text-cream mb-6 leading-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.31, 1], delay: 0.2 }}
            >
              Where tradition meets precision
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-cream/70 max-w-2xl mx-auto mb-8 leading-relaxed"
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
                className="inline-block bg-terracotta hover:bg-terracotta/90 text-cream px-8 py-3 text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:translate-y-[-2px]"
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
            <div className="flex flex-col items-center text-cream/50">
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
      <section className="py-16 bg-parchment">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div key={feature.title} className="text-center" variants={fadeInUp}>
                  <div className="w-12 h-12 bg-terracotta/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon size={20} className="text-terracotta" />
                  </div>
                  <h3 className="text-sm font-medium text-warmCharcoal mb-1 uppercase tracking-widest">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-warmCharcoal/60 leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* === Services === */}
      <section id="services" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair text-warmCharcoal mb-4">
              Our Services
            </h2>
            <p className="text-warmCharcoal/60 max-w-2xl mx-auto">
              Each service is performed by our master stylists using premium,
              skin-safe products. Book an appointment to experience the difference.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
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
                  className={`group relative p-6 bg-parchment/50 border border-parchment rounded-lg transition-all duration-300 ${
                    service.popular ? 'border-terracotta/30' : ''
                  }`}
                  variants={fadeInUp}
                  transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: index * 0.1 }}
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(47,44,37,0.08)' }}
                >
                  {service.popular && (
                    <span className="absolute -top-2 -right-2 bg-terracotta text-cream text-xs px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                  <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-terracotta/20 transition-colors">
                    <Icon size={18} className="text-terracotta" />
                  </div>
                  <h3 className="text-lg font-medium text-warmCharcoal mb-1">{service.name}</h3>
                  <p className="text-2xl font-playfair text-terracotta mb-2">{service.price}</p>
                  <p className="text-sm text-warmCharcoal/60 leading-relaxed mb-2">
                    {service.description}
                  </p>
                  <p className="text-xs text-warmCharcoal/50">{service.duration}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* === Gallery === */}
      <section id="gallery" className="py-24 bg-parchment">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair text-warmCharcoal mb-4">
              The Space
            </h2>
            <p className="text-warmCharcoal/60 max-w-2xl mx-auto">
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
            {(['all', 'cut', 'beard', 'style', 'color', 'treatment', 'interior'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs px-4 py-2 rounded-full transition-all duration-300 ${
                    selectedCategory === cat
                      ? 'bg-terracotta text-cream'
                      : 'bg-parchment text-warmCharcoal/60 hover:text-warmCharcoal/80'
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              )
            )}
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
                className="aspect-[4/3] bg-warmCharcoal/5 rounded-lg overflow-hidden relative group"
                variants={fadeInUp}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-warmCharcoal/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-medium">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === Testimonials === */}
      <section id="testimonials" className="py-24 bg-warmCharcoal">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-playfair text-cream mb-4">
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
                className="bg-parchment/10 border border-parchment/10 rounded-lg p-8"
                variants={fadeInUp}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1], delay: index * 0.15 }}
              >
                <div className="flex text-gold mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-lg text-cream/80 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-terracotta/20 rounded-full flex items-center justify-center">
                    <span className="text-terracotta text-sm font-medium">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-cream">{testimonial.name}</p>
                    <p className="text-xs text-cream/50">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === Contact === */}
      <section id="contact" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.31, 1] }}
            >
              <h2 className="text-4xl md:text-5xl font-playfair text-warmCharcoal mb-6">
                Get in Touch
              </h2>
              <p className="text-warmCharcoal/60 mb-8 leading-relaxed">
                Visit us or book an appointment. We're located in the heart of
                the city and open Tuesday through Sunday.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin size={20} className="text-terracotta mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-warmCharcoal mb-1">Location</h3>
                    <p className="text-sm text-warmCharcoal/60 leading-relaxed">
                      Shop No. 12, Heritage Arcade<br />
                      MG Road, Near Central Station<br />
                      Mumbai 400001, Maharashtra
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone size={20} className="text-terracotta mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-warmCharcoal mb-1">Phone</h3>
                    <p className="text-sm text-warmCharcoal/60">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail size={20} className="text-terracotta mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-warmCharcoal mb-1">Email</h3>
                    <p className="text-sm text-warmCharcoal/60">hello@thegentlemensco.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock size={20} className="text-terracotta mr-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-warmCharcoal mb-1">Hours</h3>
                    <p className="text-sm text-warmCharcoal/60 leading-relaxed">
                      Tue–Sat: 9:00 AM – 9:00 PM<br />
                      Sunday: 10:00 AM – 7:00 PM<br />
                      Monday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-parchment border border-parchment rounded-full flex items-center justify-center text-warmCharcoal hover:bg-terracotta hover:text-cream transition-all duration-300"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-parchment border border-parchment rounded-full flex items-center justify-center text-warmCharcoal hover:bg-terracotta hover:text-cream transition-all duration-300"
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
              <div className="bg-parchment p-8 rounded-lg border border-parchment/50">
                <h3 className="text-xl font-playfair text-warmCharcoal mb-6">
                  Book an Appointment
                </h3>

                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-warmCharcoal/70 uppercase tracking-wider mb-2">
                      Service
                    </label>
                    <select
                      value={bookingService}
                      onChange={(e) => setBookingService(e.target.value)}
                      className="w-full px-3 py-2 bg-cream border border-parchment rounded text-sm text-warmCharcoal focus:outline-none focus:border-terracotta transition-colors"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — {s.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warmCharcoal/70 uppercase tracking-wider mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full px-3 py-2 bg-cream border border-parchment rounded text-sm text-warmCharcoal focus:outline-none focus:border-terracotta transition-colors placeholder-warmCharcoal/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warmCharcoal/70 uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="w-full px-3 py-2 bg-cream border border-parchment rounded text-sm text-warmCharcoal focus:outline-none focus:border-terracotta transition-colors placeholder-warmCharcoal/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warmCharcoal/70 uppercase tracking-wider mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-cream border border-parchment rounded text-sm text-warmCharcoal focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-warmCharcoal/70 uppercase tracking-wider mb-2">
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-cream border border-parchment rounded text-sm text-warmCharcoal focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-terracotta hover:bg-terracotta/90 text-cream py-3 text-sm font-medium tracking-widest uppercase transition-all duration-300 disabled:opacity-70"
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? 'Sending...' : 'Request Booking'}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === Footer === */}
      <footer className="bg-warmCharcoal text-cream py-8">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex justify-between items-center">
            <div>
              <Link href="/" className="text-xl font-playfair text-cream">
                The Gentlemen's Co.
              </Link>
              <p className="text-xs text-cream/40 mt-0.5">
                Barbershop & Grooming Studio
              </p>
            </div>
            <p className="text-xs text-cream/30 mt-4 md:mt-0">
              &copy; 2026 The Gentlemen's Co. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
