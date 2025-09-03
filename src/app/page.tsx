'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { 
  Phone, Mail, MapPin, Truck, Building, Clock, Star, ChevronLeft, ChevronRight, 
  Users, Award, Shield, Zap, CheckCircle, Quote, Play, ArrowRight, Menu, X,
  Factory, HardHat, Gauge, Calendar
} from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    projectType: ''
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [showStickyButton, setShowStickyButton] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const heroImages = [
    {
      src: '/concrete-batching-plant.jpg',
      title: 'State-of-the-Art Batching Plant',
      subtitle: 'Premium concrete production facility with advanced automation'
    },
    {
      src: '/concrete-mixer.jpg',
      title: 'Professional Equipment',
      subtitle: 'Modern concrete mixing technology for consistent quality'
    },
    {
      src: '/concrete-facility.jpg',
      title: 'Quality Operations',
      subtitle: 'Reliable concrete solutions with industry-leading standards'
    },
    {
      src: '/concrete-truck.jpg',
      title: 'Fleet Excellence',
      subtitle: 'Professional delivery fleet for timely service'
    },
    {
      src: '/concrete-operations.jpg',
      title: 'Expert Operations',
      subtitle: 'Skilled professionals ensuring quality at every step'
    }
  ];

  const galleryImages = [
    { src: '/concrete-batching-plant.jpg', title: 'Batching Plant Operations', category: 'Equipment' },
    { src: '/concrete-mixer.jpg', title: 'Concrete Mixer Equipment', category: 'Equipment' },
    { src: '/concrete-facility.jpg', title: 'Production Facility', category: 'Facility' },
    { src: '/concrete-truck.jpg', title: 'Delivery Fleet', category: 'Fleet' },
    { src: '/concrete-operations.jpg', title: 'Daily Operations', category: 'Operations' },
    { src: '/WhatsApp Image 2025-09-03 at 15.13.19(1).jpeg', title: 'Quality Control', category: 'Operations' },
    { src: '/WhatsApp Image 2025-09-03 at 15.13.20(2).jpeg', title: 'Advanced Machinery', category: 'Equipment' },
    { src: '/WhatsApp Image 2025-09-03 at 15.13.21(1).jpeg', title: 'Professional Team', category: 'Operations' }
  ];

  const testimonials = [
    {
      name: "John Makgoba",
      company: "Makgoba Construction",
      text: "MPP Readymix has been our trusted partner for over 3 years. Their quality and reliability are unmatched in the region.",
      rating: 5
    },
    {
      name: "Sarah Mokoena",
      company: "Mokopane Builders",
      text: "Exceptional service and premium concrete quality. They've never missed a delivery deadline on our projects.",
      rating: 5
    },
    {
      name: "David Lebelo",
      company: "Lebelo Developments",
      text: "The best concrete supplier in Limpopo. Professional team, modern equipment, and competitive pricing.",
      rating: 5
    }
  ];

  const stats = [
    { value: 500, suffix: '+', label: 'Projects Completed' },
    { value: 15, suffix: '', label: 'Years Experience' },
    { value: 1000, suffix: 'm³+', label: 'Concrete Delivered' },
    { value: 99, suffix: '%', label: 'Client Satisfaction' }
  ];

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [statsRef, statsInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 8000); // Slowed down from 4000ms to 8000ms (8 seconds)
    return () => clearInterval(timer);
  }, [heroImages.length]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyButton(window.scrollY > 800);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbzdEjBW8cpfs8UZmWk195lcI_NX2AJSzc7EVe6T3XaxBN5VH2aXqm-Xe5tr3KVuCXE/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: 'mppreadymix',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          projectType: formData.projectType,
          message: formData.message,
          timestamp: new Date().toISOString(),
          source: 'MPP Readymix Website'
        }),
      });

      // Since we're using no-cors, we can't read the response
      // but if no error was thrown, we assume success
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        projectType: ''
      });

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);

    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      
      // Clear error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  if (isLoading) {
    return (
      <motion.div 
        className="fixed inset-0 bg-black flex items-center justify-center z-50"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-white border-t-transparent rounded-full"
        />
        <motion.h1 
          className="text-white text-2xl font-bold ml-4"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          MPP READYMIX
        </motion.h1>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="fixed w-4 h-4 bg-black rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Header */}
      <motion.header 
        className="bg-white/95 backdrop-blur-md shadow-lg border-b-4 border-black fixed w-full z-40"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <motion.div 
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.05 }}
            >
              <Image
                src="/logo.png"
                alt="MPP Readymix Logo"
                width={120}
                height={60}
                className="h-12 w-auto"
                priority
              />
            </motion.div>
            
            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center space-x-8 text-black font-medium">
              <a href="#home" className="hover:text-gray-600 transition-colors">Home</a>
              <a href="#services" className="hover:text-gray-600 transition-colors">Services</a>
              <a href="#gallery" className="hover:text-gray-600 transition-colors">Gallery</a>
              <a href="#about" className="hover:text-gray-600 transition-colors">About</a>
              <a href="#contact" className="hover:text-gray-600 transition-colors">Contact</a>
            </nav>

            <div className="hidden lg:flex items-center space-x-6 text-black">
              <motion.div 
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <Phone className="h-4 w-4" />
                <span className="font-medium">+27 60 816 2444</span>
              </motion.div>
              <motion.a
                href="#contact"
                className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-3 font-black transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                FREE QUOTE
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-gray-200"
            >
              <nav className="px-4 py-6 space-y-4">
                <a href="#home" className="block font-medium hover:text-gray-600">Home</a>
                <a href="#services" className="block font-medium hover:text-gray-600">Services</a>
                <a href="#gallery" className="block font-medium hover:text-gray-600">Gallery</a>
                <a href="#about" className="block font-medium hover:text-gray-600">About</a>
                <a href="#contact" className="block font-medium hover:text-gray-600">Contact</a>
                <div className="pt-4 border-t">
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="h-4 w-4" />
                    <span>+27 60 816 2444</span>
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Slideshow */}
      <section id="home" className="relative h-screen overflow-hidden">
        <div className="relative h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={heroImages[currentSlide].src}
                alt={heroImages[currentSlide].title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
            </motion.div>
          </AnimatePresence>
          
          {/* Slideshow Controls */}
          <motion.button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>
          <motion.button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>

          {/* Hero Content */}
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div className="max-w-5xl mx-auto px-4">
              <motion.div
                key={currentSlide}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.h1 
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 sm:mb-6 tracking-tight px-4"
                  style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
                >
                  MPP READYMIX
                </motion.h1>
                <motion.p 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-3 sm:mb-4 font-light tracking-wider px-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  KONKRETE BATCHING
                </motion.p>
                <motion.p 
                  className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed px-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {heroImages[currentSlide].subtitle}
                </motion.p>
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <motion.a 
                    href="#contact" 
                    className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 sm:px-12 lg:px-16 py-4 sm:py-5 text-lg sm:text-xl font-black transition-all duration-300 border-3 border-red-600 inline-flex items-center justify-center space-x-2 sm:space-x-3 shadow-2xl hover:shadow-red-500/50"
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>GET FREE QUOTE</span>
                    <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </motion.a>
                  <motion.a 
                    href="tel:+27608162444" 
                    className="border-3 border-white hover:bg-white hover:text-black text-white px-8 sm:px-12 lg:px-16 py-4 sm:py-5 text-lg sm:text-xl font-black transition-all duration-300 inline-flex items-center justify-center space-x-2 sm:space-x-3 shadow-2xl hover:shadow-white/50"
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span>CALL NOW</span>
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {heroImages.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-5xl font-black mb-2">
                  {statsInView && (
                    <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
                  )}
                </div>
                <p className="text-gray-300 text-lg font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black mb-4 sm:mb-6 px-4">OUR SERVICES</h2>
            <motion.div 
              className="w-24 sm:w-32 h-2 bg-black mx-auto mb-6 sm:mb-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
              Comprehensive concrete solutions powered by cutting-edge technology and unmatched expertise
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              {
                icon: Building,
                title: 'RESIDENTIAL CONCRETE',
                description: 'Premium concrete solutions for homes, driveways, foundations, and outdoor living spaces.',
                features: ['Custom Mix Designs', 'Foundation Expertise', 'Decorative Options', 'Quick Installation']
              },
              {
                icon: Factory,
                title: 'COMMERCIAL PROJECTS',
                description: 'Large-scale concrete supply for commercial, industrial, and infrastructure projects.',
                features: ['High-Volume Supply', 'Project Management', 'Quality Assurance', '24/7 Support']
              },
              {
                icon: Truck,
                title: 'EXPRESS DELIVERY',
                description: 'Rapid concrete delivery service with GPS tracking and real-time updates.',
                features: ['Same-Day Delivery', 'GPS Tracking', 'Professional Drivers', 'Quality Guarantee']
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 sm:p-8 lg:p-10 shadow-2xl hover:shadow-3xl transition-all duration-500 border-t-8 border-black group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <motion.div 
                  className="bg-gray-100 w-20 h-20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-black transition-colors duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="h-10 w-10 text-black group-hover:text-white transition-colors duration-300" />
                </motion.div>
                <h3 className="text-xl sm:text-2xl font-black mb-4 sm:mb-6 text-black group-hover:text-gray-800 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center space-x-3 text-sm text-gray-500"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index * 0.2) + (i * 0.1) }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.div 
                  className="mt-8 pt-6 border-t border-gray-200"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: (index * 0.2) + 0.5 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    href="#contact"
                    className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-8 py-3 font-black transition-all duration-300 inline-flex items-center space-x-2 shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>GET QUOTE</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                </motion.div>
              </motion.div>
            ))}
          </div>
          
          {/* Section CTA */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="#contact"
              className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-12 py-4 text-xl font-black transition-all duration-300 inline-flex items-center space-x-3 shadow-2xl hover:shadow-red-500/50"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>REQUEST FREE QUOTE NOW</span>
              <ArrowRight className="h-6 w-6" />
            </motion.a>
            <p className="text-gray-600 mt-4 font-medium">Get your personalized quote in under 24 hours</p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black mb-4 sm:mb-6 px-4">OUR OPERATIONS</h2>
            <motion.div 
              className="w-24 sm:w-32 h-2 bg-black mx-auto mb-6 sm:mb-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
              Witness the power of modern concrete production with our state-of-the-art equipment and professional operations
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {galleryImages.map((image, index) => (
              <motion.div 
                key={index}
                className="group relative overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-black"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="aspect-w-16 aspect-h-12 relative h-48 sm:h-64 lg:h-80">
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-black/90 transition-all duration-500" />
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 p-6 text-white"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <div className="text-xs font-bold text-gray-300 mb-2 uppercase tracking-wider">{image.category}</div>
                    <h3 className="font-bold text-lg leading-tight">{image.title}</h3>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Gallery CTA */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-black mb-4">Ready to Start Your Project?</h3>
            <p className="text-xl text-gray-600 mb-8">Join hundreds of satisfied customers who trust MPP Readymix</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#contact"
                className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-10 py-4 text-lg font-black transition-all duration-300 inline-flex items-center space-x-2 shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>GET FREE QUOTE</span>
                <ArrowRight className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="tel:+27608162444"
                className="bg-black hover:bg-gray-800 text-white px-10 py-4 text-lg font-black transition-all duration-300 inline-flex items-center space-x-2 shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="h-5 w-5" />
                <span>CALL NOW</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-black mb-6">CLIENT TESTIMONIALS</h2>
            <motion.div 
              className="w-32 h-2 bg-white mx-auto mb-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Quote className="h-8 w-8 text-white/60 mb-4" />
                <p className="text-lg leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-white/70 text-sm">{testimonial.company}</div>
                    <div className="flex mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Testimonials CTA */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-4">Experience the MPP Difference</h3>
            <p className="text-xl text-gray-300 mb-8">Join our growing list of satisfied customers today</p>
            <motion.a
              href="#contact"
              className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-12 py-4 text-xl font-black transition-all duration-300 inline-flex items-center space-x-3 shadow-2xl hover:shadow-red-500/50"
              whileHover={{ scale: 1.08, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>START YOUR PROJECT</span>
              <ArrowRight className="h-6 w-6" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-black text-black mb-6">WHY CHOOSE MPP READYMIX?</h2>
            <motion.div 
              className="w-32 h-2 bg-black mx-auto mb-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Star, title: 'PREMIUM QUALITY', description: 'ISO-certified concrete with rigorous quality control and testing protocols' },
              { icon: Clock, title: 'TIMELY DELIVERY', description: 'GPS-tracked fleet with 99.8% on-time delivery rate and real-time updates' },
              { icon: Truck, title: 'MODERN FLEET', description: 'State-of-the-art trucks with advanced mixing technology and safety systems' },
              { icon: Users, title: 'EXPERT TEAM', description: 'Certified professionals with decades of experience and continuous training' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="bg-black w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-gray-800 transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="h-12 w-12 text-white" />
                </motion.div>
                <h3 className="text-xl font-black mb-4 text-black">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
          
          {/* Why Choose Us CTA */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-black text-white p-12 rounded-2xl">
              <h3 className="text-4xl font-bold mb-4">Ready for Premium Concrete?</h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">Don't settle for ordinary. Get the quality and service that sets us apart from the competition.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="#contact"
                  className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-12 py-4 text-xl font-black transition-all duration-300 inline-flex items-center space-x-3 shadow-2xl"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>GET FREE QUOTE</span>
                  <ArrowRight className="h-6 w-6" />
                </motion.a>
                <motion.a
                  href="tel:+27608162444"
                  className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-12 py-4 text-xl font-black transition-all duration-300 inline-flex items-center space-x-3"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone className="h-6 w-6" />
                  <span>CALL NOW</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white border-t-8 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black mb-4 sm:mb-6 px-4">REQUEST A QUOTE</h2>
            <motion.div 
              className="w-24 sm:w-32 h-2 bg-black mx-auto mb-6 sm:mb-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
              Get a personalized quote in under 24 hours. Our experts are ready to help with your concrete needs.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black mb-6 sm:mb-8">Get Your Free Quote</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label htmlFor="name" className="block text-sm font-black text-black mb-3">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 sm:border-3 border-gray-300 focus:border-black focus:outline-none transition-all duration-300 text-base sm:text-lg"
                      required
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label htmlFor="email" className="block text-sm font-black text-black mb-3">
                      EMAIL *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 sm:border-3 border-gray-300 focus:border-black focus:outline-none transition-all duration-300 text-base sm:text-lg"
                      required
                    />
                  </motion.div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label htmlFor="phone" className="block text-sm font-black text-black mb-3">
                      PHONE NUMBER *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 sm:border-3 border-gray-300 focus:border-black focus:outline-none transition-all duration-300 text-base sm:text-lg"
                      required
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <label htmlFor="projectType" className="block text-sm font-black text-black mb-3">
                      PROJECT TYPE *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 sm:border-3 border-gray-300 focus:border-black focus:outline-none transition-all duration-300 text-base sm:text-lg"
                      required
                    >
                      <option value="">Select project type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="industrial">Industrial</option>
                      <option value="infrastructure">Infrastructure</option>
                      <option value="other">Other</option>
                    </select>
                  </motion.div>
                </div>
                
                <motion.div whileFocus={{ scale: 1.02 }}>
                  <label htmlFor="message" className="block text-sm font-black text-black mb-3">
                    PROJECT DETAILS *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your concrete needs, quantities, timeline, and location..."
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 sm:border-3 border-gray-300 focus:border-black focus:outline-none transition-all duration-300 text-base sm:text-lg resize-none"
                    required
                  ></textarea>
                </motion.div>
                
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-8 py-6 text-xl font-black transition-all duration-300 inline-flex items-center justify-center space-x-3 shadow-2xl ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : submitStatus === 'success'
                      ? 'bg-green-600 hover:bg-green-700'
                      : submitStatus === 'error'
                      ? 'bg-red-800 hover:bg-red-900'
                      : 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 hover:shadow-red-500/50'
                  } text-white`}
                  whileHover={!isSubmitting ? { scale: 1.02, y: -3 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>SENDING REQUEST...</span>
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <CheckCircle className="h-6 w-6" />
                      <span>QUOTE REQUEST SENT!</span>
                    </>
                  ) : submitStatus === 'error' ? (
                    <>
                      <X className="h-6 w-6" />
                      <span>FAILED - TRY AGAIN</span>
                    </>
                  ) : (
                    <>
                      <span>SUBMIT QUOTE REQUEST</span>
                      <ArrowRight className="h-6 w-6" />
                    </>
                  )}
                </motion.button>

                {/* Success/Error Messages */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-green-50 border border-green-200 rounded-lg p-4 text-center"
                    >
                      <div className="flex items-center justify-center space-x-2 text-green-800">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-semibold">Success! Your quote request has been submitted.</span>
                      </div>
                      <p className="text-green-600 text-sm mt-2">
                        We'll get back to you within 24 hours. Thank you for choosing MPP Readymix!
                      </p>
                    </motion.div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-50 border border-red-200 rounded-lg p-4 text-center"
                    >
                      <div className="flex items-center justify-center space-x-2 text-red-800">
                        <X className="h-5 w-5" />
                        <span className="font-semibold">Oops! Something went wrong.</span>
                      </div>
                      <p className="text-red-600 text-sm mt-2">
                        Please try again or call us directly at +27 60 816 2444.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black mb-6 sm:mb-8">Contact Information</h3>
              
              <div className="space-y-8 mb-12">
                {[
                  { icon: Phone, title: 'Phone', value: '+27 60 816 2444', subtitle: '24/7 Emergency Support' },
                  { icon: Mail, title: 'Email', value: 'info@mppreadymix.co.za', subtitle: 'Quick Response Guaranteed' },
                  { icon: MapPin, title: 'Address', value: '123 Industrial Avenue\nMokopane, Limpopo\n0600, South Africa', subtitle: 'GPS Coordinates Available' }
                ].map((contact, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start space-x-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div 
                      className="bg-black p-4 rounded-xl"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <contact.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="text-2xl font-black text-black mb-1">{contact.title}</h4>
                      <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">{contact.value}</p>
                      <p className="text-sm text-gray-500 font-medium mt-1">{contact.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Google Maps */}
              <motion.div 
                className="border-8 border-black overflow-hidden h-80 rounded-2xl shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115376.39659107728!2d29.408087!3d-24.1867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ec712d5b97c0001%3A0xa00a8b2df6ac8e74!2sMokopane%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1635000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex items-center justify-center space-x-4 mb-8"
              whileHover={{ scale: 1.05 }}
            >
              <Image
                src="/logo.png"
                alt="MPP Readymix Logo"
                width={160}
                height={80}
                className="h-16 w-auto filter invert"
              />
            </motion.div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div 
                className="flex flex-col items-center space-y-3"
                whileHover={{ scale: 1.05 }}
              >
                <Phone className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-bold">+27 60 816 2444</div>
                  <div className="text-gray-400 text-sm">24/7 Support</div>
                </div>
              </motion.div>
              <motion.div 
                className="flex flex-col items-center space-y-3"
                whileHover={{ scale: 1.05 }}
              >
                <Mail className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-bold">info@mppreadymix.co.za</div>
                  <div className="text-gray-400 text-sm">Quick Response</div>
                </div>
              </motion.div>
              <motion.div 
                className="flex flex-col items-center space-y-3"
                whileHover={{ scale: 1.05 }}
              >
                <MapPin className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-bold">Mokopane, Limpopo</div>
                  <div className="text-gray-400 text-sm">Serving All Areas</div>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              className="border-t border-gray-700 pt-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1 }}
            >
              <p className="text-gray-400 text-lg leading-relaxed">
                © 2024 MPP Readymix. All rights reserved. | <span className="font-bold">KONKRETE BATCHING</span><br />
                Premium concrete solutions with unmatched quality and reliability.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </footer>

      {/* Sticky Floating CTA Button */}
      <AnimatePresence>
        {showStickyButton && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <motion.a
              href="#contact"
              className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-6 py-4 font-black shadow-2xl hover:shadow-red-500/50 transition-all duration-300 flex items-center space-x-3 rounded-full"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="hidden sm:block">GET FREE QUOTE</span>
              <span className="sm:hidden">QUOTE</span>
              <div className="bg-white/20 p-1 rounded-full">
                <ArrowRight className="h-4 w-4" />
              </div>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Call Button */}
      <motion.div
        className="fixed bottom-6 left-6 z-50 sm:hidden"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.a
          href="tel:+27608162444"
          className="bg-black hover:bg-gray-800 text-white p-4 rounded-full shadow-2xl transition-all duration-300"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <Phone className="h-6 w-6" />
        </motion.a>
      </motion.div>
    </div>
  );
}