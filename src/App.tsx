/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Coffee, Code, Terminal, FileCode, Database, MessageSquare, Clock, Users, GitBranch, Cloud, Table,
  Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Award, FileText, BookOpen, Sparkles, 
  Download, Printer, Send, Heart, CheckCircle, Menu, X, ChevronDown, Briefcase, Calendar, 
  GraduationCap, Plus, ArrowUp, Star, Layout, MessageCircleCode, Check, ShieldCheck, CheckSquare
} from 'lucide-react';
import { resumeData } from './data';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Typewriter } from './components/Typewriter';
import { CircularProgress } from './components/CircularProgress';
import { ResumeCard } from './components/ResumeCard';

export default function App() {
  const { personal, education, projects, skills, certifications, achievements, stats } = resumeData;

  // State management
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<'all' | 'programming' | 'web' | 'database' | 'soft'>('all');
  const [projectFeaturesOpen, setProjectFeaturesOpen] = useState<Record<string, boolean>>({});
  const [scrolled, setScrolled] = useState(false);
  
  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmissions, setFormSubmissions] = useState<any[]>([]);

  // Scroll percent state for Back-To-Top dynamic circle
  const [scrollProgress, setScrollProgress] = useState(0);

  // Statistics counters animation trigger
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState({
    projects: 0,
    skills: 0,
    certs: 0,
    hours: 0
  });

  // Load submissions from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('dharshan_portfolio_messages');
      if (stored) {
        setFormSubmissions(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
  }, []);

  // Monitor scroll for navbar styles and scroll position indicators
  useEffect(() => {
    const handleScroll = () => {
      // Navbar glow
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Track active section automatically
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'certifications', 'resume', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If section top is within 40% of viewport top
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.3) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor statistics section visibility to trigger dynamic counting
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setStatsVisible(true);
      }
    }, { threshold: 0.25 });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, []);

  // Execute counting animations
  useEffect(() => {
    if (!statsVisible) return;

    let startTime: number | null = null;
    const duration = 1600; // 1.6s

    const animateCounters = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      setCounters({
        projects: Math.floor(progress * stats.projectsCount),
        skills: Math.floor(progress * stats.skillsCount),
        certs: Math.floor(progress * stats.certificationsCount),
        hours: Math.floor(progress * stats.hackathonHours)
      });

      if (progress < 1) {
        requestAnimationFrame(animateCounters);
      }
    };

    requestAnimationFrame(animateCounters);
  }, [statsVisible, stats]);

  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    const newMessage = {
      id: Date.now().toString(),
      name: formName,
      email: formEmail,
      subject: formSubject || 'General Query',
      message: formMessage,
      timestamp: new Date().toLocaleString()
    };

    const updatedSubmissions = [newMessage, ...formSubmissions];
    setFormSubmissions(updatedSubmissions);
    
    try {
      localStorage.setItem('dharshan_portfolio_messages', JSON.stringify(updatedSubmissions));
    } catch (err) {
      console.error(err);
    }

    setFormSubmitted(true);
    
    // Clear fields
    setFormName('');
    setFormEmail('');
    setFormSubject('');
    setFormMessage('');

    // Reset status after a delay
    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  const clearSubmissions = () => {
    setFormSubmissions([]);
    localStorage.removeItem('dharshan_portfolio_messages');
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const toggleProjectFeatures = (id: string) => {
    setProjectFeaturesOpen(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="relative min-h-screen bg-background-dark text-slate-100 overflow-x-hidden space-bg-grid selection:bg-accent/30 selection:text-white font-sans">
      
      {/* Glow Orbs Backdrop (Decorative) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-accent/80 opacity-[0.04] blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[15%] w-[300px] h-[300px] rounded-full bg-primary/20 opacity-20 blur-[100px] pointer-events-none animate-float-delayed" />

      {/* Floating Canvas Particles */}
      <ParticleCanvas />

      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 no-print ${
        scrolled 
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 py-3.5 shadow-xl shadow-slate-950/20' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Terminal Style */}
          <div 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 cursor-pointer select-none group font-mono"
          >
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/20 transition-all duration-300">
              <Terminal className="w-4 h-4 text-accent" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-white group-hover:text-accent transition-colors">
              DHARSHAN<span className="text-accent font-medium">.S</span>
            </span>
          </div>

          {/* Desktop Menu links */}
          <div className="hidden lg:flex items-center gap-1.5 font-mono text-[12px] font-semibold">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'education', label: 'Education' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'certifications', label: 'Certifications' },
              { id: 'resume', label: 'Resume' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-lg transition-all cursor-pointer relative ${
                  activeSection === item.id 
                    ? 'text-accent bg-accent/5 font-bold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-1 left-4 right-4 h-[1.5px] bg-accent rounded" />
                )}
              </button>
            ))}
          </div>

          {/* Right action button */}
          <div className="hidden lg:block font-mono">
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold border border-accent/40 bg-accent/5 text-accent hover:bg-accent hover:text-slate-950 hover:shadow-lg hover:shadow-accent/20 transition-all cursor-pointer active:scale-95"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-slate-950/95 border-b border-slate-900 backdrop-blur-lg px-4 py-6 space-y-2 flex flex-col font-mono text-sm">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'education', label: 'Education' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'certifications', label: 'Certifications' },
              { id: 'resume', label: 'Resume' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left py-2.5 px-4 rounded-lg transition-all ${
                  activeSection === item.id 
                    ? 'text-accent bg-accent/5 font-bold border-l-2 border-accent' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 px-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full text-center py-2.5 rounded-lg text-xs font-semibold bg-accent text-slate-950 font-bold active:scale-95"
              >
                Hire Me
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero / Landing Section */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 md:py-0 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status notification pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-slate-800/80 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
              <span>Available for career opportunities</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-slate-400 font-mono text-sm md:text-base font-semibold tracking-wider uppercase">
                Hello, I am
              </h1>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-display">
                {personal.name}
              </h2>
              
              {/* Typewriter text roles */}
              <div className="text-lg sm:text-2xl font-semibold flex items-center text-slate-200 mt-2">
                <span className="text-slate-400 font-light mr-1">I'm an</span>
                <Typewriter 
                  words={["Aspiring Software Developer", "Java Developer", "Web System Creator", "Database Architect"]} 
                />
              </div>
            </div>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              {personal.objective}
            </p>

            {/* Quick tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-[10px] sm:text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-400 hover:text-accent transition-colors">
                #JavaProgrammer
              </span>
              <span className="text-[10px] sm:text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-400 hover:text-accent transition-colors">
                #WebDeveloper
              </span>
              <span className="text-[10px] sm:text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-400 hover:text-accent transition-colors">
                #SQLArchitect
              </span>
            </div>

            {/* CTA action cluster */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => scrollToSection('resume')}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-accent hover:bg-accent/90 text-slate-950 font-bold hover:shadow-lg hover:shadow-accent/20 flex items-center gap-2 transition-all cursor-pointer active:scale-95 group"
              >
                <FileText className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                View Resume
              </button>
              
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-slate-950 border border-slate-800/80 hover:bg-slate-900 text-white hover:border-slate-700 flex items-center gap-2 transition-all cursor-pointer active:scale-95 group"
              >
                <span>Explore Projects</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Social media footer */}
            <div className="pt-6 flex items-center gap-4">
              <span className="text-slate-500 font-mono text-xs">CONNECT:</span>
              <div className="flex items-center gap-3">
                <a 
                  href={personal.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer group hover:scale-105"
                >
                  <Github className="w-4.5 h-4.5 group-hover:rotate-6 transition-transform" />
                </a>
                <a 
                  href={personal.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer group hover:scale-105"
                >
                  <Linkedin className="w-4.5 h-4.5 group-hover:rotate-[-6deg] transition-transform" />
                </a>
                <a 
                  href={`mailto:${personal.email}`}
                  className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer group hover:scale-105"
                >
                  <Mail className="w-4.5 h-4.5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

          </div>

          {/* Right SVG Coder Illustration Column (Animated & Futuristic) */}
          <div className="lg:col-span-5 flex justify-center relative select-none">
            
            {/* Ambient Background Glow behind illustration */}
            <div className="absolute inset-0 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
            
            {/* Tech Float circles around avatar */}
            <div className="absolute top-10 left-5 w-12 h-12 rounded-full glass-panel border border-slate-800/80 flex items-center justify-center text-accent animate-float pointer-events-none shadow-md shadow-accent/5">
              <Coffee className="w-5 h-5" />
            </div>
            <div className="absolute bottom-16 right-5 w-14 h-14 rounded-full glass-panel border border-slate-800/80 flex items-center justify-center text-primary animate-float-delayed pointer-events-none shadow-md shadow-primary/5">
              <Database className="w-6 h-6" />
            </div>
            <div className="absolute bottom-5 left-12 w-10 h-10 rounded-full glass-panel border border-slate-800/80 flex items-center justify-center text-slate-400 animate-float pointer-events-none">
              <Code className="w-4 h-4" />
            </div>

            {/* Custom high tech avatar workstation container */}
            <div className="relative w-full max-w-[340px] md:max-w-[380px] aspect-square rounded-3xl glass-panel p-6 border border-slate-800/80 flex flex-col justify-between overflow-hidden gradient-border-card bg-slate-950/20">
              
              {/* Header with terminal style mock buttons */}
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">
                  workstation.sh
                </span>
              </div>

              {/* Main Illustration Area */}
              <div className="flex-1 flex items-center justify-center py-6">
                <svg viewBox="0 0 200 200" className="w-48 h-48 text-accent">
                  {/* Outer Tech Ring */}
                  <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6,6" className="opacity-20" />
                  <circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-10" />
                  
                  {/* Central Glow Orb */}
                  <circle cx="100" cy="100" r="30" className="fill-primary/5 stroke-primary/30" strokeWidth="1" />
                  
                  {/* Developer Laptop Silhouette */}
                  <path d="M 50,130 L 150,130 L 155,145 L 45,145 Z" fill="#0f172a" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="65" y="80" width="70" height="50" rx="3" fill="#1e293b" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="70" y1="135" x2="130" y2="135" stroke="currentColor" strokeWidth="1.5" />
                  
                  {/* Code Screen lines */}
                  <line x1="72" y1="90" x2="105" y2="90" stroke="currentColor" strokeWidth="1.5" className="opacity-80" />
                  <line x1="72" y1="100" x2="120" y2="100" stroke="#38bdf8" strokeWidth="1.5" />
                  <line x1="72" y1="110" x2="95" y2="110" stroke="currentColor" strokeWidth="1.5" className="opacity-80" />
                  <line x1="72" y1="120" x2="115" y2="120" stroke="#2563eb" strokeWidth="1.5" />
                  
                  {/* Floating Data Bubbles */}
                  <circle cx="50" cy="60" r="6" className="fill-accent/10 stroke-accent" strokeWidth="1" />
                  <circle cx="155" cy="75" r="8" className="fill-primary/10 stroke-primary" strokeWidth="1" />
                  <circle cx="145" cy="45" r="4" className="fill-slate-800 stroke-slate-500" strokeWidth="1" />
                </svg>
              </div>

              {/* Status footer inside console window */}
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-900 font-mono text-[10px] space-y-1 text-slate-400">
                <div className="flex items-center justify-between text-emerald-500">
                  <span>SYSTEM_STATUS:</span>
                  <span className="font-semibold animate-pulse">● COMPILED</span>
                </div>
                <div>LOCAL_IP: <span className="text-slate-300">127.0.0.1</span></div>
                <div>TECH_FOCUS: <span className="text-accent font-semibold">Java & PHP Web Systems</span></div>
              </div>

            </div>

          </div>

        </div>

        {/* Scroll Down mouse indicator */}
        <div 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-slate-500 hover:text-accent transition-colors hidden md:flex"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">SCROLL</span>
          <div className="w-5 h-8 rounded-full border-2 border-slate-600 flex justify-center p-1.5">
            <span className="w-1 h-2 rounded-full bg-accent animate-bounce inline-block" />
          </div>
        </div>

      </section>

      {/* STATISTICS SECTION (DYNAMIC COUNTERS) */}
      <section 
        ref={statsRef}
        className="py-12 bg-slate-950/40 border-y border-slate-900/60 relative no-print select-none"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          {/* Stat 1 */}
          <div className="space-y-1">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono flex items-center justify-center">
              <span>{counters.projects}</span>
              <span className="text-accent">+</span>
            </h3>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Academic Projects
            </p>
          </div>

          {/* Stat 2 */}
          <div className="space-y-1">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono flex items-center justify-center">
              <span>{counters.certs}</span>
              <span className="text-accent">+</span>
            </h3>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Certifications
            </p>
          </div>

          {/* Stat 3 */}
          <div className="space-y-1">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono flex items-center justify-center">
              <span>{counters.skills}</span>
              <span className="text-accent">+</span>
            </h3>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Skills Mastered
            </p>
          </div>

          {/* Stat 4 */}
          <div className="space-y-1">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono flex items-center justify-center">
              <span>{counters.hours}</span>
              <span className="text-accent">h</span>
            </h3>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Hackathon Sprint
            </p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"
      >
        {/* Section title */}
        <div className="text-center space-y-2">
          <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
            01 . GET TO KNOW ME
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
            About Me
          </h2>
          <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
        </div>

        {/* Bento grid style layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Biography block (Left) */}
          <div className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 border border-slate-800/80 text-left flex flex-col justify-between space-y-6 relative overflow-hidden gradient-border-card">
            
            {/* Header info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <BookOpen className="w-5 h-5" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">Professional Overview</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Aspiring software developer with a dedication to robust application architecture and problem solving.
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed font-sans">
                {personal.bio}
              </p>
            </div>

            {/* Strengths highlight cluster */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono text-slate-300 font-bold uppercase tracking-wider">
                My Strengths Include:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs">
                {personal.strengths.map((str, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-slate-300">
                    <CheckSquare className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>{str}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Key Facts / Status Card (Right) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            
            {/* Current Status Card */}
            <div className="rounded-2xl glass-panel p-6 border border-slate-800/80 text-left flex flex-col justify-between gap-4 relative gradient-border-card bg-slate-950/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-accent">
                  <GraduationCap className="w-5 h-5" />
                  <span className="font-mono text-xs font-bold tracking-wider uppercase">Current Status</span>
                </div>
                <span className="text-[10px] bg-accent/15 text-accent px-2 py-0.5 rounded-full font-mono uppercase font-bold">Pursuing MCA</span>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm font-semibold text-white">Master of Computer Applications</h4>
                <p className="text-slate-400 text-xs font-sans">
                  KGiSL - Institute of Information Management. Aiming to expand skills in scalable system developments and backend patterns.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-900 flex justify-between items-center text-xs font-mono text-slate-400">
                <span>ACADEMIC AVG:</span>
                <span className="text-accent font-bold text-sm">71%</span>
              </div>
            </div>

            {/* Quick Contacts Card */}
            <div className="rounded-2xl glass-panel p-6 border border-slate-800/80 text-left flex flex-col justify-between gap-4 relative gradient-border-card bg-slate-950/30">
              <div className="flex items-center gap-2 text-accent">
                <Users className="w-5 h-5" />
                <span className="font-mono text-xs font-bold tracking-wider uppercase">Personal Information</span>
              </div>
              
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="flex items-center justify-between border-b border-slate-900/80 pb-2">
                  <span className="text-slate-500">EMAIL:</span>
                  <a href={`mailto:${personal.email}`} className="text-slate-200 hover:text-accent transition-colors select-all">
                    {personal.email}
                  </a>
                </div>
                <div className="flex items-center justify-between border-b border-slate-900/80 pb-2">
                  <span className="text-slate-500">PHONE:</span>
                  <a href={`tel:${personal.phone}`} className="text-slate-200 hover:text-accent transition-colors select-all">
                    {personal.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">LOCATION:</span>
                  <span className="text-slate-200">{personal.location}</span>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-2 rounded-xl text-center text-xs font-mono border border-slate-800 hover:border-slate-700 bg-slate-950 text-slate-400 hover:text-accent transition-all cursor-pointer active:scale-95"
                >
                  Send Direct Message
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Education Section */}
      <section 
        id="education" 
        className="py-24 bg-slate-950/20 border-y border-slate-900/40 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Section title */}
          <div className="text-center space-y-2">
            <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
              02 . ACADEMIC ROADMAP
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
              Education Timeline
            </h2>
            <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
          </div>

          {/* Interactive Timeline layout */}
          <div className="max-w-3xl mx-auto relative text-left">
            
            {/* Timeline vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-accent/30 to-slate-900 pointer-events-none" />

            <div className="space-y-12">
              {education.map((edu, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div 
                    key={idx} 
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Timeline Node Badge icon */}
                    <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-9 h-9 rounded-full bg-slate-950 border-2 border-accent flex items-center justify-center text-accent z-10 shadow-lg shadow-accent/10">
                      <GraduationCap className="w-4 h-4" />
                    </div>

                    {/* Left blank spacer column (Desktop) */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Timeline Interactive card column */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                      <div className="rounded-2xl glass-panel p-6 border border-slate-800/80 hover:border-accent/40 bg-slate-950/20 shadow-xl transition-all duration-300 relative group gradient-border-card">
                        
                        {/* Glow indicator on hover */}
                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent/60 opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Date badge */}
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-mono text-accent font-semibold mb-3 uppercase">
                          <Calendar className="w-3 h-3" />
                          <span>{edu.year}</span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                          {edu.degree}
                        </h3>
                        <p className="text-slate-400 font-mono text-[11px] font-medium mt-0.5">
                          {edu.institution}
                        </p>

                        <div className="mt-2.5 bg-slate-900/60 rounded-xl p-2.5 border border-slate-900 flex justify-between items-center text-xs font-mono">
                          <span className="text-slate-500">SCORE:</span>
                          <span className="text-accent font-bold bg-accent/10 px-2 py-0.5 rounded">
                            {edu.percentage}
                          </span>
                        </div>

                        {edu.achievements && (
                          <div className="mt-4 space-y-2 border-t border-slate-900 pt-3">
                            <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold tracking-wider">Key Details:</span>
                            <ul className="list-disc pl-4 text-xs text-slate-400 space-y-1 font-sans">
                              {edu.achievements.map((ach, aIdx) => (
                                <li key={aIdx}>{ach}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section 
        id="skills" 
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 no-print"
      >
        {/* Section title */}
        <div className="text-center space-y-2">
          <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
            03 . REPERTOIRE
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
            Skills & Capabilities
          </h2>
          <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
        </div>

        {/* Skill categorization filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 font-mono text-[11px] font-bold">
          {[
            { id: 'all', label: 'ALL SKILLS' },
            { id: 'programming', label: 'PROGRAMMING LANGUAGES' },
            { id: 'web', label: 'WEB WEB-TECH' },
            { id: 'database', label: 'DATABASES' },
            { id: 'soft', label: 'SOFT SKILLS' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSkillFilter(tab.id as any)}
              className={`px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                skillFilter === tab.id 
                  ? 'bg-accent border-accent text-slate-950 font-extrabold shadow-md shadow-accent/15' 
                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-white hover:border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills circular charts responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 pt-4">
          {skills
            .filter(s => skillFilter === 'all' || s.category === skillFilter)
            .map((skill, idx) => (
              <CircularProgress 
                key={idx}
                percentage={skill.level}
                label={skill.name}
                iconName={skill.icon}
              />
            ))
          }
        </div>

        {/* Linear breakdown indicators on small screens / secondary display */}
        <div className="max-w-4xl mx-auto rounded-2xl glass-panel p-6 border border-slate-800/80 bg-slate-950/25 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left">
          <div className="md:col-span-2 border-b border-slate-900 pb-2 mb-2">
            <h4 className="text-xs font-mono text-slate-400 font-bold tracking-wider uppercase">
              Skills Competency Breakdown
            </h4>
          </div>
          {skills
            .filter(s => skillFilter === 'all' || s.category === skillFilter)
            .map((skill, idx) => (
              <div key={idx} className="space-y-1.5 font-mono text-xs select-none">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="font-semibold text-slate-200">{skill.name}</span>
                  <span className="text-[10px] text-accent font-bold">{skill.level}%</span>
                </div>
                {/* Horizontal slider bar */}
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))
          }
        </div>

      </section>

      {/* Projects Section */}
      <section 
        id="projects" 
        className="py-24 bg-slate-950/20 border-y border-slate-900/40 relative no-print"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Section title */}
          <div className="text-center space-y-2">
            <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
              04 . HANDS-ON BUILDS
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
              Featured Projects
            </h2>
            <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
          </div>

          {/* Projects Responsive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
            {projects.map((proj) => (
              <div 
                key={proj.id}
                className="rounded-2xl glass-panel overflow-hidden border border-slate-800/80 hover:border-accent/40 bg-slate-950/30 flex flex-col justify-between shadow-xl relative group gradient-border-card duration-300"
              >
                {/* Glow ring */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Simulated Wireframe Screen Previewer (Awesome Premium Visual Detail) */}
                <div className="h-44 bg-slate-950 border-b border-slate-900 flex items-center justify-center p-4 relative overflow-hidden select-none">
                  {/* Decorative mesh background */}
                  <div className="absolute inset-0 space-bg-grid opacity-30" />
                  
                  {proj.id === 'minmini-gift-shop' ? (
                    /* Mock Storefront Canvas representation */
                    <div className="relative w-full max-w-[280px] h-32 rounded-lg border border-slate-800/80 bg-slate-900/40 p-2.5 flex flex-col justify-between font-mono text-[8px] text-slate-500">
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
                        <span className="text-accent font-bold">🌸 MINMINI_GIFT_STORE</span>
                        <div className="flex items-center gap-1">
                          <span className="bg-slate-950 px-1 rounded text-slate-400">SEARCH</span>
                          <span className="bg-primary/20 text-accent px-1 rounded font-bold">CART (3)</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 py-2">
                        <div className="border border-slate-800 bg-slate-950 rounded p-1 text-center flex flex-col items-center gap-0.5">
                          <span className="text-slate-400">🎁 Gift Item</span>
                          <span className="text-[6px] text-emerald-500 font-bold">$12.00</span>
                        </div>
                        <div className="border border-slate-800 bg-slate-950 rounded p-1 text-center flex flex-col items-center gap-0.5">
                          <span className="text-slate-400">🧸 Teddy Bear</span>
                          <span className="text-[6px] text-emerald-500 font-bold">$18.50</span>
                        </div>
                        <div className="border border-accent/20 bg-primary/5 rounded p-1 text-center flex flex-col items-center gap-0.5">
                          <span className="text-slate-300">🍫 Chocolate</span>
                          <span className="text-[6px] text-emerald-400 font-bold">$8.99</span>
                        </div>
                      </div>
                      <div className="border-t border-slate-800/80 pt-1 text-[7px] text-slate-600 flex justify-between items-center">
                        <span>FRONTEND: HTML5/CSS3/JS</span>
                        <span>BACKEND: PHP & MySQL</span>
                      </div>
                    </div>
                  ) : (
                    /* Mock Console-Based Feedback logs representation */
                    <div className="relative w-full max-w-[280px] h-32 rounded-lg border border-slate-800/80 bg-slate-950 p-2.5 flex flex-col justify-between font-mono text-[8px] text-emerald-500">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-1 text-slate-500">
                        <span>SYSTEM_STREAMS // Feedback.java</span>
                        <span className="text-amber-500">JDK_17</span>
                      </div>
                      <div className="flex-1 py-1 text-[7px] text-emerald-400 leading-tight select-all">
                        <div>$ java StudentFeedbackSystem</div>
                        <div>[INFO] Initializing student evaluation stream...</div>
                        <div className="text-slate-300">-- Enter feedback for teaching session --</div>
                        <div>Rating (1-5): <span className="text-amber-400 font-bold">4.8</span> | Comment: "Excellent curriculum and labs"</div>
                        <div className="text-accent">[SUCCESS] Record calculated. Running Avg updated.</div>
                      </div>
                      <div className="border-t border-slate-900 pt-1 text-[7px] text-slate-600 flex justify-between items-center">
                        <span>CONSOLE INPUT STREAM</span>
                        <span>MENU-DRIVEN RUNTIME</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Details Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                        {proj.title}
                      </h3>
                      <span className="text-[9px] font-mono font-bold bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded uppercase">
                        {proj.category}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-slate-400 font-semibold italic">
                      {proj.tagline}
                    </p>

                    <p className="text-slate-400 text-xs leading-relaxed font-sans">
                      {proj.description}
                    </p>

                    {/* Expandable Features cluster */}
                    <div className="pt-2">
                      <button 
                        onClick={() => toggleProjectFeatures(proj.id)}
                        className="flex items-center gap-1.5 text-xs text-accent/80 hover:text-accent cursor-pointer select-none font-mono font-semibold"
                      >
                        <span>{projectFeaturesOpen[proj.id] ? 'Hide' : 'Show'} System Features</span>
                        <ChevronDown className={`w-3 h-3 transition-transform ${projectFeaturesOpen[proj.id] ? 'rotate-180' : ''}`} />
                      </button>

                      {projectFeaturesOpen[proj.id] && (
                        <ul className="mt-3 bg-slate-950/60 p-3 rounded-xl border border-slate-900/80 list-disc pl-4 text-xs text-slate-400 space-y-1.5 font-sans animate-fade-in">
                          {proj.features.map((feat, idx) => (
                            <li key={idx}>{feat}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Footer tech tags and links */}
                  <div className="pt-5 border-t border-slate-900/80 space-y-3.5">
                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech, idx) => (
                        <span 
                          key={idx}
                          className="text-[9px] font-mono font-semibold bg-slate-950/80 text-accent/80 border border-slate-900 px-2.5 py-0.5 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Repository simulation buttons */}
                    <div className="flex items-center justify-between text-xs font-mono pt-1">
                      <a 
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer group"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                        <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-accent transition-colors" />
                      </a>

                      <a 
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer group"
                      >
                        <Layout className="w-3.5 h-3.5" />
                        <span>Mockup / Docs</span>
                        <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-accent transition-colors" />
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Certifications Section */}
      <section 
        id="certifications" 
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"
      >
        {/* Section title */}
        <div className="text-center space-y-2">
          <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
            05 . VERIFIED ACCOMPLISHMENTS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
            Certifications & Hackathons
          </h2>
          <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
        </div>

        {/* Certifications and Hackathons side by side layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto text-left">
          
          {/* Certifications Card list (Left) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-accent mb-2">
              <Award className="w-5 h-5 text-accent" />
              <h3 className="font-mono text-xs font-bold tracking-wider uppercase">Professional Licenses</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div 
                  key={idx}
                  className="rounded-xl glass-panel p-5 border border-slate-800/80 hover:border-accent/30 bg-slate-950/20 shadow-md relative group gradient-border-card"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white group-hover:text-accent transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-slate-400 text-xs font-mono">
                        ISSUER: <span className="text-slate-300 font-semibold">{cert.organization}</span>
                      </p>
                    </div>
                    <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 font-mono font-semibold px-2 py-0.5 rounded">
                      {cert.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons / Experiential Achievements list (Right) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-accent mb-2">
              <Sparkles className="w-5 h-5 text-accent" />
              <h3 className="font-mono text-xs font-bold tracking-wider uppercase">Sprint Hackathons & Activities</h3>
            </div>

            <div className="space-y-4">
              {achievements.map((ach, idx) => (
                <div 
                  key={idx}
                  className="rounded-xl glass-panel p-5 border border-slate-800/80 hover:border-accent/30 bg-slate-950/20 shadow-md relative group gradient-border-card"
                >
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div className="space-y-0.5">
                      <span className="text-[9px] bg-accent/15 text-accent font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                        {ach.type}
                      </span>
                      <h4 className="text-sm font-bold text-white mt-1 group-hover:text-accent transition-colors">
                        {ach.title}
                      </h4>
                      <p className="text-slate-400 text-[11px] font-mono italic">
                        {ach.event}
                      </p>
                    </div>
                    <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 font-mono font-semibold px-2 py-0.5 rounded">
                      {ach.year}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed font-sans border-t border-slate-900/60 pt-2">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Resume Preview & Download Section */}
      <section 
        id="resume" 
        className="py-24 bg-slate-950/20 border-y border-slate-900/40 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Section title */}
          <div className="text-center space-y-2 no-print">
            <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
              06 . DOCUMENTATION
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
              Resume Viewport
            </h2>
            <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto font-sans pt-1">
              Preview, download, or trigger a clean printer-friendly monochrome format of my curriculum vitae for recruiter reviews.
            </p>
          </div>

          {/* Interactive Resume Card */}
          <ResumeCard />

        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 no-print"
      >
        {/* Section title */}
        <div className="text-center space-y-2">
          <span className="text-accent font-mono text-xs uppercase tracking-widest block font-bold">
            07 . GET IN TOUCH
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-display">
            Contact Me
          </h2>
          <span className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded inline-block" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto text-left">
          
          {/* Info Side Column (Left) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Let's build something epic!</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-sans">
                Seeking entry-level developer opportunities, collaborative projects, or general tech advice. Drop a line and I will respond within 24 hours.
              </p>
            </div>

            {/* Direct contact info cluster */}
            <div className="space-y-4 font-mono text-xs text-slate-300">
              <a 
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-800/80 bg-slate-950/20 hover:border-accent/30 transition-all group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-slate-950 transition-all">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-slate-500 block uppercase font-bold text-[9px] tracking-wider">EMAIL ME</span>
                  <span className="text-slate-200 select-all font-semibold">{personal.email}</span>
                </div>
              </a>

              <a 
                href={`tel:${personal.phone}`}
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-800/80 bg-slate-950/20 hover:border-accent/30 transition-all group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-slate-500 block uppercase font-bold text-[9px] tracking-wider">CALL ME</span>
                  <span className="text-slate-200 select-all font-semibold">{personal.phone}</span>
                </div>
              </a>

              <div 
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-800/80 bg-slate-950/20 select-all"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-slate-500 block uppercase font-bold text-[9px] tracking-wider">LOCATION</span>
                  <span className="text-slate-200 font-semibold">{personal.location}</span>
                </div>
              </div>
            </div>

            {/* Social media connections */}
            <div className="pt-4 space-y-2.5 border-t border-slate-900">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">COMMUNITY CHANNELS</span>
              <div className="flex items-center gap-2.5 font-mono text-[11px]">
                <a 
                  href={personal.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-900 flex items-center gap-1.5 text-slate-400 hover:text-white hover:border-slate-800 transition-all cursor-pointer hover:scale-[1.02]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a 
                  href={personal.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-900 flex items-center gap-1.5 text-slate-400 hover:text-white hover:border-slate-800 transition-all cursor-pointer hover:scale-[1.02]"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Interactive Form Side (Right) */}
          <div className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 border border-slate-800/80 bg-slate-950/20 flex flex-col justify-between relative overflow-hidden gradient-border-card">
            
            {/* Success Status Terminal Log overlay */}
            {formSubmitted ? (
              <div className="flex-1 flex flex-col justify-center items-center py-10 space-y-4 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10 animate-bounce">
                  <Check className="w-8 h-8 stroke-[3px]" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <h4 className="text-lg font-bold text-white">Transmission Successful</h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-mono">
                    [STDOUT] Message packaged and delivered. Local database copy synchronized. Returning status 200 (OK). Thank you for reaching out!
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5 flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input 
                      type="text" 
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-900 text-white text-xs font-sans placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input 
                      type="email" 
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="e.g. john@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-900 text-white text-xs font-sans placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                    Message Subject
                  </label>
                  <input 
                    type="text" 
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder="e.g. Career Opportunity / Collaboration"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-900 text-white text-xs font-sans placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                {/* Message body field */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                    Message Content <span className="text-accent">*</span>
                  </label>
                  <textarea 
                    rows={4}
                    required
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Hi Dharshan, I reviewed your software engineer portfolio and..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-900 text-white text-xs font-sans placeholder-slate-600 focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                {/* Submit action button */}
                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold bg-accent hover:bg-accent/95 text-slate-950 font-extrabold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/15 transition-all cursor-pointer active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Transmit Message Packet</span>
                  </button>
                </div>
              </form>
            )}

            {/* Simulated Admin inbox for submitted messages (A unique, highly collaborative premium touch) */}
            {formSubmissions.length > 0 && (
              <div className="mt-8 border-t border-slate-900 pt-6 space-y-3.5">
                <div className="flex items-center justify-between text-slate-500 font-mono text-[10px]">
                  <span className="font-bold uppercase tracking-wider">LOCAL TRANSMISSION LOGS ({formSubmissions.length})</span>
                  <button 
                    onClick={clearSubmissions}
                    className="hover:text-rose-400 transition-colors cursor-pointer text-[9px] font-semibold uppercase underline"
                  >
                    WIPE LOGS
                  </button>
                </div>

                <div className="max-h-36 overflow-y-auto space-y-2.5 pr-2">
                  {formSubmissions.map((sub) => (
                    <div 
                      key={sub.id}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-900/80 font-mono text-[10px] text-slate-400 space-y-1 text-left relative"
                    >
                      <div className="flex justify-between text-accent font-semibold text-[9px]">
                        <span>FROM: {sub.name} ({sub.email})</span>
                        <span className="text-slate-500">{sub.timestamp}</span>
                      </div>
                      <div className="text-white font-bold">SUBJECT: {sub.subject}</div>
                      <p className="text-slate-500 leading-normal italic select-all">"{sub.message}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-500 text-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center flex flex-col items-center">
          
          {/* Logo signature */}
          <div 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 cursor-pointer select-none group font-mono"
          >
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-accent" />
            </div>
            <span className="text-base font-extrabold tracking-tight text-white">
              DHARSHAN<span className="text-accent font-medium">.S</span>
            </span>
          </div>

          {/* Quick linkages */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-mono text-[10px] font-bold">
            <button onClick={() => scrollToSection('home')} className="hover:text-accent transition-colors cursor-pointer">HOME</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-accent transition-colors cursor-pointer">ABOUT</button>
            <button onClick={() => scrollToSection('education')} className="hover:text-accent transition-colors cursor-pointer">EDUCATION</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-accent transition-colors cursor-pointer">SKILLS</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-accent transition-colors cursor-pointer">PROJECTS</button>
            <button onClick={() => scrollToSection('resume')} className="hover:text-accent transition-colors cursor-pointer">RESUME</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-accent transition-colors cursor-pointer">CONTACT</button>
          </div>

          <p className="max-w-md mx-auto text-slate-500 text-[11px] leading-relaxed">
            Designed and engineered as a premium futuristic software developer portfolio. Supporting responsive layouts, full offline database simulators, and vector timeline components.
          </p>

          {/* Copyrights and visual check */}
          <div className="w-full max-w-lg border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-600">
            <span>© 2026 DHARSHAN S. ALL RIGHTS RESERVED.</span>
            <span className="flex items-center gap-1.5 text-slate-500">
              CRAFTED WITH <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" /> FOR EXCELLENCE
            </span>
          </div>

        </div>
      </footer>

      {/* Floating Dynamic Scroll Progress / Back To Top Button */}
      {scrollProgress > 3 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-slate-950 border border-slate-800 text-accent hover:text-white flex items-center justify-center hover:scale-115 transition-all shadow-xl shadow-slate-950/40 select-none cursor-pointer group no-print"
          title="Scroll back to top"
        >
          {/* Circular progress outline */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-95 pointer-events-none">
            <circle
              cx="22"
              cy="22"
              r="20"
              className="stroke-slate-900/60"
              strokeWidth="2.5"
              fill="transparent"
            />
            <circle
              cx="22"
              cy="22"
              r="20"
              className="stroke-accent"
              strokeWidth="2.5"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 20}
              strokeDashoffset={2 * Math.PI * 20 - (scrollProgress / 100) * (2 * Math.PI * 20)}
            />
          </svg>
          <ArrowUp className="w-4.5 h-4.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

    </div>
  );
}
