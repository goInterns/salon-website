'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Scissors,
  Sparkles,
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
  Twitter,
  ChevronDown,
  Menu,
  X,
  CheckCircle,
  Award
} from 'lucide-react'

const services = [
  { id: 'cutting', name: 'Hair Cutting', price: '₹100', icon: Scissors, description: 'Precision haircut tailored to your face shape and style preference', popular: true },
  { id: 'beard', name: 'Beard Trim', price: '₹70', icon: Crown, description: 'Expert beard shaping and styling with premium products', popular: false },
  { id: 'combo', name: 'Cut + Beard Combo', price: '₹150', icon: Sparkles, description: 'Complete grooming package - haircut and beard trim together', popular: true },
  { id: 'wash', name: 'Hair Wash & Style', price: '₹200', icon: Droplets, description: 'Deep cleanse with premium shampoo, conditioner & styling', popular: false },
  { id: 'blowdry', name: 'Blow Dry', price: '₹150', icon: Sparkles, description: 'Professional blowout for volume, shine, and long-lasting style', popular: false },
  { id: 'color', name: 'Hair Color', price: '₹500', icon: Star, description: 'Full hair coloring with ammonia-free, long-lasting dyes', popular: false },
  { id: 'highlights', name: 'Highlights', price: '₹800', icon: Crown, description: 'Partial or full highlights for dimension and depth', popular: false },
  { id: 'facial', name: 'Facial & Cleanup', price: '₹600', icon: Sparkles, description: 'Deep cleansing facial with steam, extraction & mask', popular: false },
  { id: 'manicure', name: 'Manicure', price: '₹400', icon: Star, description: 'Complete hand care - cuticle work, shaping & polish', popular: false },
  { id: 'pedicure', name: 'Pedicure', price: '₹450', icon: Shield, description: 'Relaxing foot soak, exfoliation & nail care', popular: false },
  { id: 'spa', name: 'Hair Spa', price: '₹700', icon: Droplets, description: 'Intensive hair treatment for repair, shine & scalp health', popular: false },
  { id: 'kids', name: 'Kids Cut (Under 12)', price: '₹60', icon: Crown, description: 'Gentle haircut for children with fun, safe environment', popular: false },
  { id: 'shave', name: 'Hot Towel Shave', price: '₹250', icon: Sparkles, description: 'Traditional hot towel straight-razor shave with luxury products', popular: false },
  { id: 'massage', name: 'Scalp Massage', price: '₹300', icon: Droplets, description: 'Rejuvenating scalp massage with essential oils', popular: false },
  { id: 'styling', name: 'Event Styling', price: '₹600', icon: Crown, description: 'Professional styling for weddings, interviews & special events', popular: false },
]

const features = [
  { icon: CheckCircle, title: 'Expert Stylists', desc: '10+ years experience with latest trends' },
  { icon: Shield, title: 'Premium Products', desc: 'Only professional-grade, skin-safe products' },
  { icon: Award, title: 'Hygiene First', desc: 'Sterilized tools & sanitized stations' },
  { icon: Clock, title: 'On-Time Service', desc: 'Respect your time, no long waits' },
]

const navLinks = ['Home', 'Services', 'About', 'Gallery', 'Contact']

export default function SalonWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = ['home', 'services', 'about', 'gallery', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-cream-50/95 backdrop-blur-md shadow-md border-b border-warm-200' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="#home" className="flex items-center gap-2" aria-label="StyleCut Salon Home">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg"
              >
                <Scissors className="w-6 h-6 text-white" aria-hidden="true" />
              </motion.div>
              <span className="font-display text-xl lg:text-2xl font-semibold text-warm-900">
                StyleCut
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.button
                  key={link}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollTo(link.toLowerCase())}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    activeSection === link.toLowerCase()
                      ? 'text-primary-600'
                      : 'text-warm-600 hover:text-primary-600'
                  }`}
                >
                  {link}
                  <AnimatePresence>
                    {activeSection === link.toLowerCase() && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        exit={{ width: 0 }}
                        className="absolute bottom-0 left-0 h-0.5 bg-primary-500 rounded-full"
                      />
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Book Now
              </motion.a>
            </div>

            <div className="lg:hidden flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-warm-600 hover:text-primary-600"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden py-4 border-t border-warm-200 bg-cream-50"
              >
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <motion.button
                      key={link}
                      whileHover={{ x: 8 }}
                      onClick={() => scrollTo(link.toLowerCase())}
                      className="text-left px-4 py-3 text-warm-600 hover:text-primary-600 font-medium"
                    >
                      {link}
                    </motion.button>
                  ))}
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="#contact"
                    className="mt-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-full text-center shadow-lg"
                  >
                    Book Now
                  </motion.a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-warm-50 to-cream-50" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-warm-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cream-200/50 rounded-full blur-3xl animate-pulse-soft" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-0">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
                  </span>
                  Now Open in Your Neighborhood
                </motion.span>

                <h1 className="font-display text-5xl lg:text-7xl font-semibold text-warm-900 leading-tight mb-6 text-balance">
                  Premium Grooming
                  <br />
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                    for the Modern Gentleman
                  </span>
                </h1>

                <p className="text-lg lg:text-xl text-warm-600 mb-8 max-w-xl leading-relaxed">
                  Experience precision cuts, expert beard trims, and luxury grooming services
                  in a refined atmosphere. Where style meets craftsmanship.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <motion.a
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href="#contact"
                    className="group px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    Book Your Appointment
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="#services"
                    className="px-8 py-4 border-2 border-warm-300 text-warm-700 font-semibold rounded-full hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 transition-all flex items-center justify-center"
                  >
                    View Services
                  </motion.a>
                </div>

                <div className="flex flex-wrap gap-8 text-warm-600">
                  {features.map((feature, i) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                      className="flex items-center gap-3"
                    >
                      <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                        <feature.icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-medium text-warm-900">{feature.title}</p>
                        <p className="text-sm text-warm-500">{feature.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                className="relative"
              >
                <div className="relative aspect-square max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-300 to-primary-500 rounded-3xl blur-2xl opacity-30 animate-pulse-soft" />
                  <div className="relative bg-cream-100 rounded-3xl p-1 shadow-2xl">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                      <div className="aspect-square bg-gradient-to-br from-warm-100 to-warm-200 flex items-center justify-center">
                        <div className="text-center p-8">
                          <Scissors className="w-24 h-24 text-primary-300 mx-auto mb-4 opacity-50" />
                          <p className="text-warm-500 font-medium">Salon Interior Preview</p>
                          <p className="text-warm-400 text-sm mt-1">Professional • Clean • Modern</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 lg:-left-12 bg-white rounded-2xl p-6 shadow-xl border border-warm-100 animate-float">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary-100 rounded-xl">
                      <Star className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-warm-900">4.9</p>
                      <p className="text-sm text-warm-500">Google Rating (200+ reviews)</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 lg:-right-12 bg-white rounded-2xl p-5 shadow-xl border border-warm-100 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-warm-100 rounded-lg">
                      <Clock className="w-5 h-5 text-warm-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-warm-900">Mon-Sat: 9AM - 8PM</p>
                      <p className="text-sm text-warm-500">Sunday: 10AM - 6PM</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:scale-105 transition-transform"
            >
              <ChevronDown className="w-6 h-6 text-warm-500" />
            </motion.div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                Our Services
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold text-warm-900 mb-4">
                Services Tailored
                <br />
                <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                  for You
                </span>
              </h2>
              <p className="text-lg text-warm-600 max-w-2xl mx-auto">
                From classic cuts to modern styles, our expert stylists deliver precision
                and quality in every service.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group relative bg-cream-50 rounded-2xl p-6 border border-warm-100 hover:border-primary-200 hover:shadow-xl transition-all duration-500"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex-shrink-0 p-3 bg-primary-100 rounded-xl text-primary-600"
                    >
                      <service.icon className="w-6 h-6" aria-hidden="true" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <h3 className="font-display text-lg font-semibold text-warm-900">
                          {service.name}
                        </h3>
                        <span className="font-display text-xl font-bold text-primary-600">
                          {service.price}
                        </span>
                      </div>
                      {service.popular && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary-500 text-white text-xs font-medium rounded-full"
                        >
                          <Star className="w-3 h-3" aria-hidden="true" />
                          Popular
                        </motion.span>
                      )}
                    </div>
                  </div>
                  <p className="text-warm-600 text-sm leading-relaxed mb-6">{service.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-3 bg-white border-2 border-warm-200 text-warm-700 font-medium rounded-xl hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 transition-all group-focus:ring-2 group-focus:ring-primary-500"
                  >
                    Book This Service
                  </motion.button>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 text-center"
            >
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Book Any Service
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 lg:py-32 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative aspect-[4/3]">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-300 to-primary-500 rounded-3xl blur-2xl opacity-30" />
                  <div className="relative bg-cream-100 rounded-3xl p-1 shadow-2xl">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg aspect-full">
                      <div className="w-full h-full bg-gradient-to-br from-warm-100 to-warm-200 flex items-center justify-center">
                        <div className="text-center p-8">
                          <Sparkles className="w-24 h-24 text-primary-300 mx-auto mb-4 opacity-50" />
                          <p className="text-warm-500 font-medium">Our Salon Space</p>
                          <p className="text-warm-400 text-sm mt-1">Designed for comfort & style</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-warm-100 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-warm-100 rounded-xl">
                      <Award className="w-6 h-6 text-warm-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-warm-900">10+</p>
                      <p className="text-sm text-warm-500">Years Experience</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                  About Us
                </span>
                <h2 className="font-display text-4xl lg:text-5xl font-semibold text-warm-900 mb-6">
                  Crafting Style
                  <br />
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                    Since 2014
                  </span>
                </h2>
                <div className="space-y-4 text-warm-600 leading-relaxed">
                  <p>
                    Welcome to StyleCut Salon, where traditional barbering meets modern grooming.
                    Founded with a passion for precision and a commitment to excellence, we've been
                    serving the community with top-tier hair and beard services for over a decade.
                  </p>
                  <p>
                    Our team of expert stylists brings 10+ years of combined experience, staying
                    current with the latest trends while mastering timeless techniques. We believe
                    every client deserves personalized attention and a style that reflects their
                    unique personality.
                  </p>
                  <p>
                    We use only premium, professional-grade products that are gentle on your skin
                    and hair. Every tool is sterilized, every station sanitized — because your
                    health and safety are our top priority.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    { label: 'Happy Clients', value: '2,500+' },
                    { label: 'Services Done', value: '15,000+' },
                    { label: 'Expert Stylists', value: '5+' },
                    { label: 'Years Experience', value: '10+' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                      className="text-center p-4 bg-white rounded-xl border border-warm-100"
                    >
                      <p className="font-display text-3xl font-bold text-primary-600">{stat.value}</p>
                      <p className="text-sm text-warm-500 mt-1">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                Gallery
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold text-warm-900">
                Our Work
                <br />
                <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                  Speaks Volumes
                </span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: 'Classic Cut', color: 'from-warm-200 to-warm-300' },
                { title: 'Beard Sculpting', color: 'from-primary-200 to-primary-300' },
                { title: 'Modern Fade', color: 'from-warm-300 to-primary-200' },
                { title: 'Hair Styling', color: 'from-primary-300 to-warm-200' },
                { title: 'Hair Color', color: 'from-warm-200 to-primary-200' },
                { title: 'Kids Cut', color: 'from-primary-200 to-warm-300' },
                { title: 'Facial Treatment', color: 'from-warm-300 to-primary-300' },
                { title: 'Premium Shave', color: 'from-primary-300 to-warm-200' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} transition-all duration-500 group-hover:scale-110`} />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <h3 className="text-white font-display text-xl font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      {item.title}
                    </h3>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-warm-900 text-sm font-medium rounded-full">
                      View Details
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 lg:py-32 bg-cream-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
                  Get In Touch
                </span>
                <h2 className="font-display text-4xl lg:text-5xl font-semibold text-warm-900 mb-6">
                  Ready for Your
                  <br />
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">
                    Best Look Yet?
                  </span>
                </h2>
                <p className="text-warm-600 leading-relaxed mb-8 max-w-lg">
                  Book your appointment today and experience the StyleCut difference.
                  Walk-ins welcome, but appointments recommended for guaranteed time slots.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: MapPin, title: 'Visit Us', desc: '123 Main Street, Your City, State 12345' },
                    { icon: Phone, title: 'Call Us', desc: '+91 98765 43210' },
                    { icon: Mail, title: 'Email Us', desc: 'hello@stylecutsalons.com' },
                    { icon: Clock, title: 'Hours', desc: 'Mon-Sat: 9AM-8PM • Sun: 10AM-6PM' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-4 p-4 bg-white rounded-xl border border-warm-100 hover:border-primary-200 hover:shadow-lg transition-all"
                    >
                      <div className="flex-shrink-0 p-3 bg-primary-100 rounded-xl">
                        <item.icon className="w-5 h-5 text-primary-600" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-warm-900">{item.title}</h3>
                        <p className="text-warm-600 text-sm mt-1">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 flex gap-4">
                  {[
                    { icon: Instagram, href: '#' },
                    { icon: Facebook, href: '#' },
                    { icon: Twitter, href: '#' },
                  ].map((social, i) => (
                    <motion.a
                      key={i}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.href}
                      className="p-3 bg-white border border-warm-200 rounded-xl text-warm-500 hover:border-primary-300 hover:text-primary-600 hover:shadow-lg transition-all"
                      aria-label={social.icon.displayName || 'Social link'}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-3xl p-6 lg:p-8 shadow-xl border border-warm-100"
              >
                <h3 className="font-display text-2xl font-semibold text-warm-900 mb-6">Book Appointment</h3>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-warm-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-warm-200 rounded-xl text-warm-900 placeholder-warm-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-warm-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-warm-200 rounded-xl text-warm-900 placeholder-warm-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-warm-700 mb-1.5">
                        Service
                      </label>
                      <select
                        id="service"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-warm-200 rounded-xl text-warm-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none"
                      >
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} - {s.price}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-warm-700 mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-warm-200 rounded-xl text-warm-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-warm-700 mb-1.5">
                      Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      className="w-full px-4 py-3 bg-cream-50 border border-warm-200 rounded-xl text-warm-900 placeholder-warm-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                      placeholder="Any specific requests or preferences..."
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:from-primary-600 hover:to-primary-700 transition-all"
                  >
                    Confirm Booking
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-warm-900 text-warm-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-1">
              <Link href="#home" className="flex items-center gap-2 mb-4" aria-label="StyleCut Salon Home">
                <div className="p-2 bg-primary-500 rounded-lg">
                  <Scissors className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <span className="font-display text-xl font-semibold text-white">StyleCut</span>
              </Link>
              <p className="text-warm-400 text-sm leading-relaxed mb-6">
                Premium grooming services for the modern gentleman. Where craftsmanship meets style.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, href: '#' },
                  { icon: Facebook, href: '#' },
                  { icon: Twitter, href: '#' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href={social.href}
                    className="p-2 bg-warm-800 rounded-lg text-warm-400 hover:bg-primary-500 hover:text-white transition-all"
                    aria-label={social.icon.displayName || 'Social link'}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <nav className="space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block text-warm-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <nav className="space-y-3">
                {services.slice(0, 6).map((service) => (
                  <Link
                    key={service.id}
                    href="#services"
                    className="block text-warm-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {service.name} - {service.price}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <address className="not-italic space-y-3 text-warm-400 text-sm">
                <p>123 Main Street, Your City</p>
                <p>State 12345, India</p>
                <p><a href="tel:+919876543210" className="hover:text-primary-400 transition-colors">+91 98765 43210</a></p>
                <p><a href="mailto:hello@stylecutsalons.com" className="hover:text-primary-400 transition-colors">hello@stylecutsalons.com</a></p>
              </address>
            </div>
          </div>

          <div className="pt-8 border-t border-warm-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-warm-500 text-sm">
              © 2024 StyleCut Salon. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-warm-500">
              <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}