import React, { useState, useEffect } from 'react';
import { Play, Instagram, Mail, Menu, X, ArrowRight, Video, Camera, Award } from 'lucide-react';
import "./App.css";
import Background_image from "./Assets/background_image.png"
import Signature from "./Assets/signature.png";

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    { id: 1, title: "Urban Rhythms", category: "Commercial", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80", description: "High-octane visual storytelling for contemporary streetwear labels." },
    { id: 2, title: "The Golden Hour", category: "Cinematic", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80", description: "An award-winning exploration of light, shadow, and human nostalgia." },
    { id: 3, title: "Eternal Union", category: "Events", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80", description: "Preserving the raw, unscripted emotions of luxury matrimonial celebrations." },
    { id: 4, title: "Tech Genesis", category: "Commercial", image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80", description: "Strategic brand films designed to disrupt the modern tech landscape." },

  ];

  const stats = [
    { label: "Projects Delivered", value: "10", icon: <Video size={20}/> },
    { label: "Global Clients", value: "1", icon: <Award size={20}/> },
    { label: "Frames Captured", value: "1K", icon: <Camera size={20}/> },
  ];

  const filteredProjects = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <div className="app-wrapper">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo-group">
            <span className="logo-v">V</span>
            <span className="logo-text">PHOTOGRAPHY</span>
          </div>

          <div className={`nav-links ${isMenuOpen ? 'mobile-active' : ''}`}>
            <a href="#works" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>The Studio</a>
            <a href="+917211180395" className="cta-nav">BOOK A CONSULTATION</a>
          </div>

          {/* <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button> */}
        </div>
      </nav>

      <header className="hero">
        <div className="hero-video-bg">
            {/* You can replace this with a real low-res muted loop later */}
            <div className="gradient-overlay"></div>
        </div>
        <div className="hero-content">
          <img src={Background_image} alt="" />
          <p className="pre-title">EST. 2025 — CINEMATOGRAPHY & ART DIRECTION</p>
          <h1 className="hero-title">
            CRAFTING <span className="text-gradient">EMOTION</span> <br/> 
            THROUGH EDITS
          </h1>
          <p className="hero-sub">YOUR VISION, RECONSTRUCTED INTO A POWERHOUSE VISUAL WEAPON.</p>
          <div className="hero-btns">
            <button className="btn-glass">WATCH SHOWREEL <Play size={14} fill="currentColor"/></button>
          </div>
        </div>
      </header>

      <section className="stats-bar">
        {stats.map((stat, i) => (
            <div key={i} className="stat-item">
                <span className="stat-icon">{stat.icon}</span>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
            </div>
        ))}
      </section>

      <section id="works" className="section portfolio">
        <div className="section-intro">
          <h2 className="section-title">SELECTED <span className="outline-text">WORKS</span></h2>
        <div className="filter-group">
  <div className={`custom-select ${isMenuOpen ? 'active' : ''}`}>
    <button 
      className="select-trigger" 
      onClick={() => setIsMenuOpen(!isMenuOpen)}
    >
      <span>{activeCategory === 'All' ? 'EXPLORE CATEGORIES' : activeCategory.toUpperCase()}</span>
      <div className={`arrow-icon ${isMenuOpen ? 'rotate' : ''}`}>
        <ArrowRight size={18} />
      </div>
    </button>
    
    <div className="options-container">
      {['All', 'Commercial', 'Cinematic', 'Events'].map((cat, index) => (
        <div 
          key={cat} 
          className={`option-item ${activeCategory === cat ? 'selected' : ''}`}
          style={{ '--delay': `${index * 0.1}s` }} // For staggered animation
          onClick={() => {
            setActiveCategory(cat);
            setIsMenuOpen(false);
          }}
        >
          {cat}
        </div>
      ))}
    </div>
  </div>
</div>
        </div>

        <div className="project-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="image-wrapper">
                <img src={project.image} alt={project.title} />
                <div className="card-overlay">
                    <p className="p-cat">{project.category}</p>
                    <h3 className="p-title">{project.title}</h3>
                    <p className="p-desc">{project.description}</p>
                    <button className="view-btn">VIEW PROJECT <ArrowRight size={16}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section about">
        <div className="about-grid">
          <div className="about-visual">
             <div className="experience-badge">02+ Years of Professional Editing</div>
          </div>
          <div className="about-text">
            {/* <p className="accent-text">THE DIRECTOR</p> */}
            <h2>VINIET <span className="text-gradient">PATNI</span></h2>
            <p className="lead-text">
              With over two years of experience in visual storytelling, Viniet Patni has worked independently with individual clients to deliver cinematic and creatively driven content. He specializes in lighting, composition, and post-production, ensuring each project reflects both artistic vision and professional quality. Currently seeking opportunities to collaborate with brands and production teams, 
              he is focused on expanding his portfolio and contributing to impactful commercial projects.
            </p>
            <div className="signature">
              <img 
                src={Signature} 
                alt="Viniet Patni Signature"
                className="signature-img"
             />
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
            <div className="footer-brand">
                <h2>VPHOTOGRAPHY</h2>
                <p>Photography & Videography</p>
            </div>
            <div className="footer-socials">
                <a href="https://instagram.com/vphotography.06"><Instagram /></a>
                <a href="mailto:capturebyvp@gmail.com"><Mail /></a>
            </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 VPHOTOGRAPHY. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;