import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Phone, 
  FileText, 
  Mail, 
  MapPin, 
  Clock, 
  Star,
  Plus,
  Menu,
  X,
  Home,
  Building2,
  RefreshCw,
  DollarSign,
  FileTextIcon,
  Briefcase,
  Award,
  Users,
  TrendingUp,
  Shield,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import { 
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaStar,
  FaHome,
  FaBuilding,
  FaExchangeAlt,
  FaMoneyBillWave,
  FaFileAlt,
  FaBriefcase,
  FaAward,
  FaUsers,
  FaChartLine,
  FaShieldAlt,
  FaCheckCircle
} from 'react-icons/fa'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    loanType: '',
    message: ''
  })

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry! I will contact you soon.')
    setFormData({
      fullName: '',
      mobile: '',
      loanType: '',
      message: ''
    })
  }

  const services = [
    {
      icon: <FaHome className="service-icon-svg" />,
      title: 'Home Loan',
      description: 'Buy your dream home with the best interest rates and faster approvals from top banks.',
      rate: 'Starting 8.5% p.a.'
    },
    {
      icon: <FaBuilding className="service-icon-svg" />,
      title: 'Loan Against Property (LAP)',
      description: 'Use your property\'s value to get funds for any business or personal needs.',
      rate: 'Starting 9.5% p.a.'
    },
    {
      icon: <FaExchangeAlt className="service-icon-svg" />,
      title: 'Balance Transfer',
      description: 'Switch your existing loan to a lower interest rate and save thousands.',
      rate: 'Save up to 2% p.a.'
    },
    {
      icon: <FaMoneyBillWave className="service-icon-svg" />,
      title: 'Top-Up Loan',
      description: 'Get additional funds over your existing loan — quickly and with minimal documentation.',
      rate: 'Quick approval'
    },
    {
      icon: <FaFileAlt className="service-icon-svg" />,
      title: 'Business Loan',
      description: 'Customized loans for self-employed and business owners to grow faster.',
      rate: 'Up to ₹5 Crores'
    },
    {
      icon: <FaBriefcase className="service-icon-svg" />,
      title: 'Working Capital',
      description: 'Short-term funding to meet your business cash flow needs.',
      rate: '24-hour approval'
    }
  ]

  const benefits = [
    { icon: <FaAward />, text: '10+ Years of Experience' },
    { icon: <FaUsers />, text: 'Personalised Doorstep Service' },
    { icon: <FaShieldAlt />, text: 'Tie-ups with Leading Banks & NBFCs' },
    { icon: <FaChartLine />, text: 'Fast Approval & Transparent Process' },
    { icon: <FaCheckCircle />, text: 'End-to-End Loan Assistance' }
  ]

  const stats = [
    { number: '500+', label: 'Happy Clients', icon: <Users /> },
    { number: '₹100Cr+', label: 'Loans Sanctioned', icon: <TrendingUp /> },
    { number: '15+', label: 'Bank Partners', icon: <Building2 /> },
    { number: '10+', label: 'Years Experience', icon: <Award /> }
  ]

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai Western',
      text: 'Arvind helped me get my home loan approved in just 15 days! His expertise and personal attention made the entire process smooth and stress-free.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      location: 'Navi Mumbai',
      text: 'Got the best interest rate for my business loan through Arvind. His transparent approach and doorstep service saved me so much time.',
      rating: 5
    },
    {
      name: 'Suresh Patel',
      location: 'Thane',
      text: 'Excellent service for my property loan. Arvind guided me through every step and helped me save lakhs through balance transfer.',
      rating: 5
    }
  ]

  const faqs = [
    {
      question: 'What documents are required for a home loan?',
      answer: 'Basic documents include: Income proof (salary slips/ITR), Identity proof (Aadhar/PAN), Address proof, Bank statements (6 months), Property documents, and passport size photographs.'
    },
    {
      question: 'How long does loan approval take?',
      answer: 'With proper documentation, most loans get approved within 7-15 days. Home loans may take 15-30 days depending on property verification.'
    },
    {
      question: 'Do you charge any fees for consultation?',
      answer: 'No, my consultation and advisory services are completely FREE. I only get paid by the banks after successful loan disbursement.'
    },
    {
      question: 'What is the minimum credit score required?',
      answer: 'Generally, a CIBIL score of 750+ is preferred for best rates. However, we can help arrange loans even with scores as low as 650.'
    },
    {
      question: 'Can I get a loan if I\'m self-employed?',
      answer: 'Absolutely! I specialize in loans for self-employed individuals. We have special products for business owners, professionals, and freelancers.'
    }
  ]

  const [openFAQ, setOpenFAQ] = useState(null)

  return (
    <div className="App">
      {/* Floating WhatsApp Button */}
      <motion.div 
        className="whatsapp-float"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <a href="https://wa.me/918779397581" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
        </a>
      </motion.div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-container">
          <motion.div 
            className="nav-logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Arvind Yadav</h2>
            <span>Loan Expert</span>
          </motion.div>
          <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          </div>
          <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        {/* Animated Background Elements */}
        <div className="hero-bg-elements">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>
        
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Trust Badge */}
            <motion.div 
              className="hero-trust-badge"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Shield size={16} />
              <span>Trusted by 500+ Families</span>
              <div className="trust-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </div>
            </motion.div>

            {/* Enhanced Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="hero-highlight">Expert in</span>{' '}
              <span className="hero-gradient-text">Home Loans</span>{' '}
              &{' '}
              <span className="hero-gradient-text">Loan Against Property</span>
            </motion.h1>

            {/* Enhanced Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Helping families & businesses get the right loan — <strong>hassle-free</strong> and with <strong>doorstep service</strong> across Mumbai & Navi Mumbai.
            </motion.p>

            {/* Key Benefits */}
            <motion.div 
              className="hero-benefits"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="benefit-item">
                <CheckCircle size={16} />
                <span>Quick Approval</span>
              </div>
              <div className="benefit-item">
                <CheckCircle size={16} />
                <span>Best Rates</span>
              </div>
              <div className="benefit-item">
                <CheckCircle size={16} />
                <span>Free Consultation</span>
              </div>
            </motion.div>

            {/* Enhanced Buttons */}
            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <motion.a 
                href="tel:8779397581" 
                className="btn btn-primary hero-btn-primary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone size={20} /> 
                <span>Call Now</span>
                <div className="btn-pulse"></div>
              </motion.a>
              <motion.a 
                href="https://wa.me/918779397581" 
                className="btn btn-secondary hero-btn-secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp size={20} /> 
                <span>Chat on WhatsApp</span>
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn btn-outline hero-btn-outline"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FileText size={20} /> 
                <span>Apply Now</span>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Decorative Elements */}
            <div className="hero-image-decoration">
              <div className="decoration-circle circle-1"></div>
              <div className="decoration-circle circle-2"></div>
              <div className="decoration-gradient"></div>
            </div>
            
            <div className="hero-image">
              <motion.img 
                src="/home-loan.jpeg" 
                alt="Arvind Yadav - Professional Loan Consultant" 
                whileHover={{ 
                  transform: "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1.05)",
                  transition: { duration: 0.3 }
                }}
              />
              
              {/* Achievement Badge */}
              <motion.div 
                className="achievement-badge"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <Award size={20} />
                <div>
                  <span className="badge-number">10+</span>
                  <span className="badge-text">Years</span>
                </div>
              </motion.div>

              {/* Success Stats */}
              <motion.div 
                className="success-stat"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                <TrendingUp size={18} />
                <div>
                  <span className="stat-number">₹100Cr+</span>
                  <span className="stat-text">Loans Sanctioned</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1
                }}
                viewport={{ once: true }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <motion.div 
              className="about-image-container"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="about-image-decoration">
                <div className="about-decoration-1"></div>
                <div className="about-decoration-2"></div>
              </div>
              <div className="about-image">
                <motion.img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" 
                  alt="Arvind Yadav - Loan Expert" 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="image-overlay">
                  <div className="experience-badge">
                    <Award size={20} />
                    <span>10+ Years</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="about-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="section-tag">
                  <Users size={16} />
                  <span>About Me</span>
                </div>
                <h2>Meet Your Trusted <span className="highlight">Loan Expert</span></h2>
              </motion.div>

              <motion.div 
                className="about-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <p>I'm <strong>Arvind Yadav</strong>, a Home Loan & Loan Against Property (LAP) expert with over <strong>10 years of experience</strong> in the financial services industry. I've helped hundreds of clients across Mumbai Western, Navi Mumbai, South Mumbai, and Thane get the right loan at the right time — with <strong>100% transparency</strong> and personal service.</p>
                <p>Whether you're buying your first home, refinancing, or expanding your business, I ensure <strong>smooth processing</strong> and <strong>doorstep service</strong> — so you can focus on what matters most.</p>
              </motion.div>

              <motion.div 
                className="about-highlights"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="highlight-item">
                  <CheckCircle size={16} />
                  <span>Free Consultation & Advisory</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle size={16} />
                  <span>Doorstep Service Available</span>
                </div>
                <div className="highlight-item">
                  <CheckCircle size={16} />
                  <span>End-to-End Loan Processing</span>
                </div>
              </motion.div>

              <motion.div 
                className="certifications"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <h4>Authorized Partner</h4>
                <div className="cert-badges">
                  <motion.span 
                    className="cert-badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Award size={16} /> HDFC Bank
                  </motion.span>
                  <motion.span 
                    className="cert-badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Award size={16} /> ICICI Bank
                  </motion.span>
                  <motion.span 
                    className="cert-badge"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Award size={16} /> SBI
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <motion.div 
            className="services-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">
              <Briefcase size={16} />
              <span>Our Services</span>
            </div>
            <h2>Comprehensive <span className="highlight">Loan Solutions</span></h2>
            <p>From home loans to business financing, we provide end-to-end loan services tailored to your needs</p>
          </motion.div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                className="service-card"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                viewport={{ once: true }}
              >
                <div className="service-card-inner">
                  <div className="service-icon-wrapper">
                    <div className="service-icon">{service.icon}</div>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-rate">
                      <TrendingUp size={14} />
                      <span>{service.rate}</span>
                    </div>
                  </div>
                  <motion.a 
                    href="#contact" 
                    className="service-cta"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Get Quote</span>
                    <ArrowRight size={16} />
                  </motion.a>
                  <div className="service-shine"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="why-choose">
        <div className="container">
          <motion.div 
            className="why-choose-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">
              <Shield size={16} />
              <span>Why Choose Me</span>
            </div>
            <h2>Your Success is <span className="highlight">My Priority</span></h2>
            <p>Experience the difference of working with a dedicated loan expert who puts your needs first</p>
          </motion.div>
          
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index} 
                className="benefit-card"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -5,
                  scale: 1.03,
                  transition: { duration: 0.2 }
                }}
                viewport={{ once: true }}
              >
                <div className="benefit-card-inner">
                  <div className="benefit-icon-wrapper">
                    <span className="benefit-icon">{benefit.icon}</span>
                    <div className="benefit-glow"></div>
                  </div>
                  <div className="benefit-content">
                    <span className="benefit-text">{benefit.text}</span>
                  </div>
                  <div className="benefit-shine"></div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Trust Indicators */}
          <motion.div 
            className="trust-indicators"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="trust-item">
              <CheckCircle size={20} />
              <span>100% Transparent Process</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={20} />
              <span>No Hidden Charges</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={20} />
              <span>Quick Loan Approval</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            What Our Clients Say
          </motion.h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index} 
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                <p>"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span><MapPin size={14} /> {testimonial.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                className="faq-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div 
                  className="faq-question" 
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFAQ === index ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Plus size={20} />
                  </motion.div>
                </div>
                {openFAQ === index && (
                  <motion.div 
                    className="faq-answer"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Get Your Loan Approved?</h2>
            <p>Join 500+ satisfied customers who got the best loan deals through our expert guidance</p>
            <div className="cta-buttons">
              <motion.a 
                href="tel:8779397581" 
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone size={20} /> Call Now: 8779397581
              </motion.a>
              <motion.a 
                href="https://wa.me/918779397581" 
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp size={20} /> WhatsApp for Instant Help
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Contact Me
          </motion.h2>
          <div className="contact-content">
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Get in Touch</h3>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <div>
                  <strong>Call / WhatsApp:</strong>
                  <a href="tel:8779397581">8779397581</a>
                </div>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" />
                <div>
                  <strong>Email:</strong>
                  <a href="mailto:yadav.arvind39@gmail.com">yadav.arvind39@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <div>
                  <strong>Service Areas:</strong>
                  <span>Mumbai Western, Navi Mumbai, South Mumbai, Thane</span>
                </div>
              </div>
              <div className="contact-item">
                <Clock className="contact-icon" />
                <div>
                  <strong>Office Hours:</strong>
                  <span>Mon-Sat: 9:00 AM - 8:00 PM</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="contact-form"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Send a Message</h3>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  required
                />
                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Loan Type</option>
                  <option value="home-loan">Home Loan</option>
                  <option value="lap">Loan Against Property</option>
                  <option value="balance-transfer">Balance Transfer</option>
                  <option value="top-up">Top-Up Loan</option>
                  <option value="business-loan">Business Loan</option>
                  <option value="working-capital">Working Capital</option>
                  <option value="project-finance">Project Finance</option>
                </select>
                <textarea
                  name="message"
                  placeholder="Message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                ></textarea>
                <motion.button 
                  type="submit" 
                  className="btn btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FileText size={20} /> Submit Application
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>Arvind Yadav</h3>
              <p>Home Loan & LAP Expert</p>
              <p>Trusted by 500+ families across Mumbai</p>
            </div>
            <div className="footer-contact">
              <p><Phone size={16} /> 8779397581 | <Mail size={16} /> yadav.arvind39@gmail.com</p>
              <p>© 2024 Arvind Yadav. All rights reserved.</p>
            </div>
          </div>
      </div>
      </footer>
      </div>
  )
}

export default App
