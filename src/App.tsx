/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import {
  Stethoscope,
  Activity,
  FileText,
  Shield,
  Globe,
  Users,
  Award,
  Clock,
  Lock,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Upload,
  UserCheck,
  MessageSquare,
  CreditCard,
  Wallet,
  Bell,
  BarChart3,
  Database,
  Cpu,
  Zap,
  Calendar,
  MapPin,
  TrendingUp,
  Menu,
  Heart,
  Sparkles,
  Languages,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { translations, TranslationSet } from "./translations";

export default function App() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeChallenge, setActiveChallenge] = useState<number>(0);
  const [activeBenefitTab, setActiveBenefitTab] = useState<"patients" | "doctors" | "hospitals" | "investors">("patients");
  const [activeStep, setActiveStep] = useState<number>(0);

  const t: TranslationSet = translations[lang];
  const isRtl = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [lang, isRtl]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  // Icon mapping for features
  const featureIcons = [
    <Users className="w-5 h-5 text-teal-500" />,        // Patient Portal
    <Stethoscope className="w-5 h-5 text-teal-500" />, // Doctor Portal
    <Activity className="w-5 h-5 text-teal-500" />,     // Admin Dashboard
    <Upload className="w-5 h-5 text-teal-500" />,       // File Upload
    <FileText className="w-5 h-5 text-teal-500" />,     // Medical Imaging
    <MessageSquare className="w-5 h-5 text-teal-500" />, // Secure Messaging
    <CreditCard className="w-5 h-5 text-teal-500" />,    // Stripe Payments
    <Wallet className="w-5 h-5 text-teal-500" />,        // Doctor Wallet
    <Award className="w-5 h-5 text-teal-500" />,         // Ratings
    <Check className="w-5 h-5 text-teal-500" />,         // Certificates
    <TrendingUp className="w-5 h-5 text-teal-500" />,    // Leaderboards
    <Sparkles className="w-5 h-5 text-teal-500" />,      // Doctor of the Month
    <Bell className="w-5 h-5 text-teal-500" />,          // Notifications
    <BarChart3 className="w-5 h-5 text-teal-500" />,     // Analytics
    <Cpu className="w-5 h-5 text-teal-500" />,           // AI-ready Architecture
    <Database className="w-5 h-5 text-teal-500" />,      // Cloud Infrastructure
  ];

  // Icon mapping for Security
  const securityIcons = [
    <Lock className="w-6 h-6 text-emerald-500" />,
    <Shield className="w-6 h-6 text-emerald-500" />,
    <FileText className="w-6 h-6 text-emerald-500" />,
    <UserCheck className="w-6 h-6 text-emerald-500" />,
    <Database className="w-6 h-6 text-emerald-500" />,
    <Activity className="w-6 h-6 text-emerald-500" />
  ];

  // Metadata Structured Data Injection (SEO validation)
  useEffect(() => {
    const scriptId = "structured-data-2ndopinion";
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": "2nd Opinion",
      "alternateName": "الرأي الثاني",
      "url": "https://2nd-opinion.vercel.app/",
      "logo": "https://2nd-opinion.vercel.app/logo.png",
      "description": "Empowering Patients. Supporting Doctors. Strengthening Healthcare. A state-of-the-art secure medical second opinion platform.",
      "slogan": t.nav.launch,
      "knowsAbout": ["Medical Consultation", "Telemedicine", "Second Opinions", "DICOM Imaging"],
      "areaServed": ["JO", "Middle East", "Worldwide"]
    });
  }, [lang, t]);

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 text-slate-900 selection:bg-teal-500/20 selection:text-teal-900 font-sans transition-all duration-300 antialiased overflow-x-hidden">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-soft"></div>
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-soft" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] bg-slate-200/40 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-soft" style={{ animationDelay: '4s' }}></div>

      {/* HEADER & NAVIGATION */}
      <header id="site-header" className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-200 glass-panel border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div id="header-brand" className="flex items-center gap-2.5 cursor-pointer group" onClick={() => scrollToSection("hero")}>
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/10 group-hover:bg-teal-600 transition-colors duration-300">
              <Stethoscope className="w-5.5 h-5.5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-900">2nd Opinion</span>
              <span className="text-[10px] text-teal-600 font-bold uppercase tracking-wider">
                {isRtl ? "الرأي الطبي الثاني" : "Medical Second Opinion"}
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-6 lg:gap-8">
            <button onClick={() => scrollToSection("challenges")} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors cursor-pointer">
              {t.nav.challenges}
            </button>
            <button onClick={() => scrollToSection("benefits")} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors cursor-pointer">
              {t.nav.benefits}
            </button>
            <button onClick={() => scrollToSection("how-it-works")} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors cursor-pointer">
              {t.nav.howItWorks}
            </button>
            <button onClick={() => scrollToSection("features")} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors cursor-pointer">
              {t.nav.features}
            </button>
            <button onClick={() => scrollToSection("security")} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors cursor-pointer">
              {t.nav.security}
            </button>
            <button onClick={() => scrollToSection("roadmap")} className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors cursor-pointer">
              {t.nav.roadmap}
            </button>
          </nav>

          {/* Nav Actions */}
          <div id="nav-actions" className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <button 
              id="language-toggle-desktop"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-teal-600 font-semibold text-xs transition-all duration-200 cursor-pointer"
            >
              <Languages className="w-4 h-4 text-teal-600" />
              <span>{t.nav.switchLang}</span>
            </button>

            {/* Launch App Button */}
            <a 
              id="nav-launch-button"
              href="https://2nd-opinion.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-teal-600 text-white font-semibold text-xs transition-all duration-200 shadow-md shadow-slate-900/10 hover:shadow-teal-600/20 flex items-center gap-1.5"
            >
              <span>{t.nav.launch}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            {/* Language Switcher for Mobile */}
            <button 
              id="language-toggle-mobile-icon"
              onClick={toggleLanguage}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
              title={t.nav.switchLang}
            >
              <Languages className="w-5 h-5 text-teal-600" />
            </button>

            <button 
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Spacer to reserve header height in normal document flow */}
      <div className="h-20"></div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass-panel border-b border-slate-200 w-full overflow-hidden fixed top-20 left-0 right-0 z-40"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <button onClick={() => scrollToSection("challenges")} className="text-left rtl:text-right py-2 text-base font-medium text-slate-700 border-b border-slate-100 pb-1">
                {t.nav.challenges}
              </button>
              <button onClick={() => scrollToSection("benefits")} className="text-left rtl:text-right py-2 text-base font-medium text-slate-700 border-b border-slate-100 pb-1">
                {t.nav.benefits}
              </button>
              <button onClick={() => scrollToSection("how-it-works")} className="text-left rtl:text-right py-2 text-base font-medium text-slate-700 border-b border-slate-100 pb-1">
                {t.nav.howItWorks}
              </button>
              <button onClick={() => scrollToSection("features")} className="text-left rtl:text-right py-2 text-base font-medium text-slate-700 border-b border-slate-100 pb-1">
                {t.nav.features}
              </button>
              <button onClick={() => scrollToSection("security")} className="text-left rtl:text-right py-2 text-base font-medium text-slate-700 border-b border-slate-100 pb-1">
                {t.nav.security}
              </button>
              <button onClick={() => scrollToSection("roadmap")} className="text-left rtl:text-right py-2 text-base font-medium text-slate-700 border-b border-slate-100 pb-1">
                {t.nav.roadmap}
              </button>

              <div className="pt-2 flex flex-col gap-3">
                <a 
                  id="mobile-launch-btn"
                  href="https://2nd-opinion.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center px-5 py-3 rounded-xl bg-slate-900 hover:bg-teal-600 text-white font-bold text-sm transition-all duration-200"
                >
                  {t.nav.launch}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="hero" className="relative pt-10 pb-20 md:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div id="hero-content" className="lg:col-span-7 flex flex-col items-start text-left rtl:items-start rtl:text-right">
              
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100/50 text-teal-700 text-xs font-bold mb-6 hover:bg-teal-100/30 transition-colors duration-200 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                <span>{t.hero.trustBadge}</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
                <span className={isRtl ? "brand-gradient-text-ar block" : "brand-gradient-text block"}>
                  {t.hero.titlePart1}
                </span>
                <span className="block mt-1 text-slate-800">
                  {t.hero.titlePart2}
                </span>
              </h1>

              {/* Subtitle description */}
              <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
                {t.hero.subtitle}
              </p>

              {/* Call-to-actions */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3.5 mb-10">
                <a 
                  id="hero-cta-opinion"
                  href="https://2nd-opinion.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-sm font-bold shadow-lg shadow-slate-900/15 hover:shadow-teal-600/20 transform hover:-translate-y-0.5 transition-all duration-200 text-center flex items-center justify-center gap-2"
                >
                  <Stethoscope className="w-4.5 h-4.5" />
                  <span>{t.hero.ctaRequest}</span>
                </a>

                <a 
                  id="hero-cta-doctor"
                  href="https://2nd-opinion.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-sm transform hover:-translate-y-0.5 transition-all duration-200 text-center flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-4.5 h-4.5 text-teal-600" />
                  <span>{t.hero.ctaDoctor}</span>
                </a>

                <button 
                  id="hero-cta-learn"
                  onClick={() => scrollToSection("challenges")}
                  className="px-6 py-4 rounded-xl text-slate-600 hover:text-teal-600 text-sm font-bold transition-colors duration-200 text-center hover:bg-slate-100/50 cursor-pointer"
                >
                  {t.hero.ctaLearnMore}
                </button>
              </div>

              {/* Platform Stats Metrics */}
              <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-200/60 pt-8 w-full max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-950">500+</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">{t.hero.activeDoctors}</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-teal-600">24h</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">{t.hero.avgResponse}</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">99.4%</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">{isRtl ? "معدل الرضا العام" : "Satisfaction Rate"}</p>
                </div>
              </div>

            </div>

            {/* Right Graphic/Illustration Column */}
            <div id="hero-graphic" className="lg:col-span-5 relative flex justify-center">
              
              {/* Main Decorative Card */}
              <div className="relative w-full max-w-[420px] bg-white rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-900/10 border border-slate-100 overflow-hidden group">
                
                {/* Embedded Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl group-hover:bg-teal-500/15 transition-all duration-300"></div>
                
                {/* Top Interface Accent */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-teal-50 flex items-center justify-center border border-teal-100">
                      <Activity className="w-5.5 h-5.5 text-teal-600 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900">{isRtl ? "فحص طبي نشط" : "Active Case Review"}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">CASE-99281-AM</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    {isRtl ? "تم التحقق" : "Verified"}
                  </span>
                </div>

                {/* Simulated DICOM Medical Imaging Asset */}
                <div className="relative aspect-[4/3] w-full bg-slate-950 rounded-2xl overflow-hidden mb-6 flex flex-col justify-between p-4 border border-slate-800">
                  
                  {/* Subtle Grid overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

                  <div className="flex justify-between items-start z-10">
                    <span className="text-[9px] text-slate-400 font-mono">SE: 4 / IM: 12<br />TE: 90 / TR: 3200</span>
                    <span className="text-[9px] text-teal-400 font-mono font-bold tracking-wider">{isRtl ? "عارض DICOM" : "DICOM VIEWER v4.2"}</span>
                  </div>

                  {/* High Quality Abstract Vector Medical Waveform to look premium */}
                  <div className="my-auto flex items-center justify-center relative h-20">
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <div className="w-32 h-32 rounded-full border border-teal-500/50 animate-ping"></div>
                    </div>
                    
                    {/* SVG Brain / Crosssection representation */}
                    <svg className="w-24 h-24 text-teal-500/80 drop-shadow-[0_0_15px_rgba(14,165,164,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M50 20C33.4315 20 20 33.4315 20 50C20 66.5685 33.4315 80 50 80C66.5685 80 80 66.5685 80 50C80 33.4315 66.5685 20 50 20Z" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3"/>
                      <path d="M50 30C38.9543 30 30 38.9543 30 50C30 61.0457 38.9543 70 50 70C61.0457 70 70 61.0457 70 50C70 38.9543 61.0457 30 50 30Z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M50 10V90M10 50H90" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3"/>
                      <circle cx="50" cy="50" r="6" fill="#22C55E" className="animate-pulse" />
                    </svg>
                  </div>

                  <div className="flex justify-between items-end z-10">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white font-semibold">{isRtl ? "د. ناديا التميمي" : "Dr. Nadia Al-Tamimi"}</span>
                      <span className="text-[8px] text-slate-400">{isRtl ? "أخصائية الأعصاب" : "Consultant Neurologist"}</span>
                    </div>
                    <span className="text-[9px] text-emerald-400 font-mono font-semibold">FPS: 60.0</span>
                  </div>
                </div>

                {/* Interactive Consultation Summary Bubble */}
                <div className="space-y-3.5">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                    <div className="w-5 h-5 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xs font-extrabold text-slate-900">{isRtl ? "تم تقديم الرأي السريري" : "Clinical Consensus Reached"}</h5>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {isRtl 
                          ? "التشخيص الأولي دقيق. نوصي باستبدال بروتوكول العلاج بـ ..."
                          : "Primary diagnosis is accurate. We recommend substituting treatment protocol with..."}
                      </p>
                    </div>
                  </div>

                  {/* Mini-Profile Badge representing security */}
                  <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
                    <span className="flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-teal-600" />
                      {isRtl ? "متوافق مع HIPAA" : "HIPAA Compliant Data"}
                    </span>
                    <span className="font-mono text-[10px]">E2E ENCRYPTED</span>
                  </div>
                </div>

              </div>

              {/* Decorative floating badge */}
              <div className="absolute -bottom-6 -left-6 sm:-left-12 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3 max-w-[210px] z-10 animate-bounce" style={{ animationDuration: '6s' }}>
                <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h5 className="text-xs font-extrabold text-slate-900">{isRtl ? "معدل موثوقية مرتفع" : "Top Medical Board"}</h5>
                  <p className="text-[10px] text-slate-400">{isRtl ? "أطباء استشاريين مرخصين" : "Active Board-Certified"}</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* THE CHALLENGES WE ARE SOLVING */}
      <section id="challenges" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.challenges.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600">
              {t.challenges.sectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Challenge Selection List */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              
              {/* Challenge Item 1 */}
              <div 
                id="challenge-card-1"
                onClick={() => setActiveChallenge(0)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeChallenge === 0 
                    ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                    : "bg-slate-50 border-slate-200/60 hover:bg-slate-100/70 text-slate-800"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${activeChallenge === 0 ? "bg-teal-500/20 text-teal-400" : "bg-slate-200 text-slate-600"}`}>
                    01
                  </span>
                  <h3 className="font-extrabold text-base">{t.challenges.ch1Title}</h3>
                </div>
                <p className={`text-xs leading-relaxed ${activeChallenge === 0 ? "text-slate-300" : "text-slate-500"}`}>
                  {isRtl ? "صعوبة العثور على فرص لممارسة المهنة للأطباء الجدد" : "Helping newly graduated doctors practice professionally and remotely."}
                </p>
              </div>

              {/* Challenge Item 2 */}
              <div 
                id="challenge-card-2"
                onClick={() => setActiveChallenge(1)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeChallenge === 1 
                    ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                    : "bg-slate-50 border-slate-200/60 hover:bg-slate-100/70 text-slate-800"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${activeChallenge === 1 ? "bg-teal-500/20 text-teal-400" : "bg-slate-200 text-slate-600"}`}>
                    02
                  </span>
                  <h3 className="font-extrabold text-base">{t.challenges.ch2Title}</h3>
                </div>
                <p className={`text-xs leading-relaxed ${activeChallenge === 1 ? "text-slate-300" : "text-slate-500"}`}>
                  {isRtl ? "حاجة المرضى لتأكيد القرارات العلاجية الحرجة" : "Empowering patients to make critical choices with absolute assurance."}
                </p>
              </div>

              {/* Challenge Item 3 */}
              <div 
                id="challenge-card-3"
                onClick={() => setActiveChallenge(2)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeChallenge === 2 
                    ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                    : "bg-slate-50 border-slate-200/60 hover:bg-slate-100/70 text-slate-800"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${activeChallenge === 2 ? "bg-teal-500/20 text-teal-400" : "bg-slate-200 text-slate-600"}`}>
                    03
                  </span>
                  <h3 className="font-extrabold text-base">{t.challenges.ch3Title}</h3>
                </div>
                <p className={`text-xs leading-relaxed ${activeChallenge === 2 ? "text-slate-300" : "text-slate-500"}`}>
                  {isRtl ? "توفير شبكة أخصائيين مرنة للمؤسسات والمستثمرين" : "Creating responsive, verified healthcare specialist networks."}
                </p>
              </div>

              {/* Challenge Item 4 */}
              <div 
                id="challenge-card-4"
                onClick={() => setActiveChallenge(3)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeChallenge === 3 
                    ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                    : "bg-slate-50 border-slate-200/60 hover:bg-slate-100/70 text-slate-800"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${activeChallenge === 3 ? "bg-teal-500/20 text-teal-400" : "bg-slate-200 text-slate-600"}`}>
                    04
                  </span>
                  <h3 className="font-extrabold text-base">{t.challenges.ch4Title}</h3>
                </div>
                <p className={`text-xs leading-relaxed ${activeChallenge === 3 ? "text-slate-300" : "text-slate-500"}`}>
                  {isRtl ? "أهمية الممارسة السريرية المستمرة لبناء المعرفة" : "Ensuring continuous practice and active engagement in clinical updates."}
                </p>
              </div>

              {/* Challenge Item 5 */}
              <div 
                id="challenge-card-5"
                onClick={() => setActiveChallenge(4)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeChallenge === 4 
                    ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                    : "bg-slate-50 border-slate-200/60 hover:bg-slate-100/70 text-slate-800"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${activeChallenge === 4 ? "bg-teal-500/20 text-teal-400" : "bg-slate-200 text-slate-600"}`}>
                    05
                  </span>
                  <h3 className="font-extrabold text-base">{t.challenges.ch5Title}</h3>
                </div>
                <p className={`text-xs leading-relaxed ${activeChallenge === 4 ? "text-slate-300" : "text-slate-500"}`}>
                  {isRtl ? "صعوبة وصول المرضى في المناطق البعيدة للأخصائيين" : "Dissolving geographic boundaries for patients in remote locations."}
                </p>
              </div>

            </div>

            {/* Right Professional Explanation Panel */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChallenge}
                  initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-50 border border-slate-100 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between h-full"
                >
                  
                  {/* Decorative Background Icon */}
                  <div className="absolute -bottom-10 -right-10 w-44 h-44 text-slate-200/30 pointer-events-none">
                    <Activity className="w-full h-full" />
                  </div>

                  <div>
                    <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest block mb-3">
                      {isRtl ? "دراسة التحدي السريري" : "Clinical Case Study"}
                    </span>
                    
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
                      {activeChallenge === 0 && t.challenges.ch1Title}
                      {activeChallenge === 1 && t.challenges.ch2Title}
                      {activeChallenge === 2 && t.challenges.ch3Title}
                      {activeChallenge === 3 && t.challenges.ch4Title}
                      {activeChallenge === 4 && t.challenges.ch5Title}
                    </h3>

                    <div className="space-y-6">
                      <div className="flex gap-4 items-start">
                        <div className="w-2 h-2 rounded-full bg-slate-900 mt-2 shrink-0"></div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-800 mb-1">
                            {isRtl ? "طبيعة المشكلة السريرية" : "The Root Problem"}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {activeChallenge === 0 && "Many newly graduated doctors experience difficulty finding opportunities to practice and gain experience."}
                            {activeChallenge === 1 && "Patients sometimes want reassurance before making important medical decisions."}
                            {activeChallenge === 2 && "Healthcare organizations and investors often need flexible access to qualified specialists."}
                            {activeChallenge === 3 && "Continuous medical practice is important for maintaining professional knowledge."}
                            {activeChallenge === 4 && "Access to specialists can be difficult for patients living in remote areas."}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className="w-2 h-2 rounded-full bg-teal-500 mt-2 shrink-0"></div>
                        <div>
                          <h4 className="text-sm font-extrabold text-teal-700 mb-1">
                            {t.challenges.solvedTitle}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {activeChallenge === 0 && t.challenges.ch1Desc}
                            {activeChallenge === 1 && t.challenges.ch2Desc}
                            {activeChallenge === 2 && t.challenges.ch3Desc}
                            {activeChallenge === 3 && t.challenges.ch4Desc}
                            {activeChallenge === 4 && t.challenges.ch5Desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200/60 pt-6 mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 font-medium">
                      {isRtl ? "نظام موزع لإدارة الأطروحات السريرية" : "Distributed clinical registry system integration"}
                    </span>
                    <a 
                      id={`challenge-learn-more-${activeChallenge}`}
                      href="https://2nd-opinion.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-slate-900 hover:text-teal-600 flex items-center gap-1 transition-colors"
                    >
                      <span>{isRtl ? "مراجعة البروتوكول" : "Review protocol"}</span>
                      {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </a>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* WHY PATIENTS CHOOSE 2ND OPINION */}
      <section id="why-choose" className="py-20 bg-slate-50 relative border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100/50 text-teal-700 text-xs font-bold mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-teal-500" />
              <span>{isRtl ? "مقارنة المسارات العلاجية" : "Comparing Healthcare Journeys"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.whyChoose.sectionTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            
            {/* Left Side: Traditional Process */}
            <div className="flex flex-col bg-white rounded-3xl p-8 border border-slate-200/60 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-300 relative overflow-hidden">
              
              {/* Traditional red/amber warning accent top indicator */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-500"></div>
              
              {/* Traditional Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-amber-50 flex items-center justify-center border border-amber-100">
                    <Clock className="w-5.5 h-5.5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">{t.whyChoose.traditionalTitle}</h3>
                    <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">
                      {isRtl ? "المسار المعقد والمكلف" : "Inefficient & Time-Consuming"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Steps timeline */}
              <div className="space-y-6 flex-1">
                {t.whyChoose.traditionalSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 font-bold text-sm flex items-center justify-center border border-amber-200 shadow-inner">
                        {idx + 1}
                      </div>
                      {idx < t.whyChoose.traditionalSteps.length - 1 && (
                        <div className="w-0.5 h-10 bg-amber-100 mt-1"></div>
                      )}
                    </div>
                    <div className="pt-1">
                      <p className="text-sm text-slate-700 font-medium leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Summary */}
              <div className="mt-8 pt-6 border-t border-slate-100 bg-amber-50/40 rounded-2xl p-4 border border-amber-100/50">
                <p className="text-xs text-amber-800 font-bold text-center leading-relaxed italic">
                  {t.whyChoose.traditionalSummary}
                </p>
              </div>

            </div>

            {/* Right Side: 2nd Opinion Experience */}
            <div className="flex flex-col bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl shadow-slate-900/15 hover:shadow-teal-950/20 transition-all duration-300 relative overflow-hidden">
              
              {/* Premium teal/emerald accent top indicator */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 to-emerald-500"></div>
              
              {/* Premium Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-teal-500/10 flex items-center justify-center border border-teal-500/20">
                    <Stethoscope className="w-5.5 h-5.5 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{t.whyChoose.platformTitle}</h3>
                    <p className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">
                      {isRtl ? "المسار الرقمي السلس" : "Seamless, Fast & Trusted"}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold">
                  {isRtl ? "موصى به" : "Recommended"}
                </span>
              </div>

              {/* Steps timeline */}
              <div className="space-y-6 flex-1">
                {t.whyChoose.platformSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 font-bold text-sm flex items-center justify-center border border-teal-500/40 shadow-inner">
                        {idx + 1}
                      </div>
                      {idx < t.whyChoose.platformSteps.length - 1 && (
                        <div className="w-0.5 h-10 bg-slate-800 mt-1"></div>
                      )}
                    </div>
                    <div className="pt-1">
                      <p className="text-sm text-slate-200 font-semibold leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Summary */}
              <div className="mt-8 pt-6 border-t border-slate-800 bg-teal-500/10 rounded-2xl p-4 border border-teal-500/20">
                <p className="text-xs text-teal-300 font-extrabold text-center leading-relaxed">
                  {t.whyChoose.platformSummary}
                </p>
              </div>

            </div>

          </div>

          {/* Informational Callout Box */}
          <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left rtl:sm:text-right">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0">
              <Stethoscope className="w-6 h-6 text-slate-700" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 mb-1">{t.whyChoose.calloutTitle}</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{t.whyChoose.calloutDesc}</p>
            </div>
          </div>

        </div>
      </section>

      {/* BENEFITS FOR PATIENTS SECTION */}
      <section id="patient-benefits" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100/50 text-emerald-700 text-xs font-bold mb-4 shadow-sm">
              <Award className="w-3.5 h-3.5 text-emerald-500" />
              <span>{isRtl ? "مزايا وفوائد حصرية" : "Exclusive Platform Advantages"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.patientBenefits.sectionTitle}
            </h2>
          </div>

          {/* Grid of 6 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.patientBenefits.cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 hover:bg-white hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-950/5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:border-teal-500 transition-colors duration-300">
                    {idx === 0 && <Globe className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />}
                    {idx === 1 && <Clock className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />}
                    {idx === 2 && <Wallet className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />}
                    {idx === 3 && <Heart className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />}
                    {idx === 4 && <Award className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />}
                    {idx === 5 && <Lock className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors" />}
                  </div>
                  
                  {/* Text Content */}
                  <h3 className="text-lg font-extrabold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Highlighted Quote */}
          <div className="mt-16 relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-slate-900 text-white shadow-xl flex flex-col items-center justify-center text-center">
            {/* Decorative background gradients */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <span className="text-4xl text-teal-400 font-serif leading-none mb-4">“</span>
            <h3 className="text-lg sm:text-xl md:text-2xl font-extrabold max-w-4xl leading-relaxed mb-6">
              {t.patientBenefits.quoteTitle}
            </h3>
            <p className="text-sm text-teal-400 font-semibold uppercase tracking-wider">
              {t.patientBenefits.quoteDesc}
            </p>
          </div>

        </div>
      </section>

      {/* WHO BENEFITS SECTION */}
      <section id="benefits" className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.benefits.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600">
              {t.benefits.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Navigation Tabs for Benefits */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {[
              { id: "patients", label: t.benefits.patients.title, icon: <Users className="w-4 h-4" /> },
              { id: "doctors", label: t.benefits.doctors.title, icon: <Stethoscope className="w-4 h-4" /> },
              { id: "hospitals", label: t.benefits.hospitals.title, icon: <Activity className="w-4 h-4" /> },
              { id: "investors", label: t.benefits.investors.title, icon: <TrendingUp className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`benefit-tab-${tab.id}`}
                onClick={() => setActiveBenefitTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                  activeBenefitTab === tab.id 
                    ? "bg-slate-900 text-white shadow-md" 
                    : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content Card with Framer Motion Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBenefitTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-slate-900/5 border border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              
              {/* Left Details Info */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest">
                    {isRtl ? "الفئة المستهدفة" : "Beneficiary Profile"}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                    {activeBenefitTab === "patients" && t.benefits.patients.title}
                    {activeBenefitTab === "doctors" && t.benefits.doctors.title}
                    {activeBenefitTab === "hospitals" && t.benefits.hospitals.title}
                    {activeBenefitTab === "investors" && t.benefits.investors.title}
                  </h3>
                  <p className="text-base text-slate-600 mt-3">
                    {activeBenefitTab === "patients" && t.benefits.patients.desc}
                    {activeBenefitTab === "doctors" && t.benefits.doctors.desc}
                    {activeBenefitTab === "hospitals" && t.benefits.hospitals.desc}
                    {activeBenefitTab === "investors" && t.benefits.investors.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(activeBenefitTab === "patients" ? t.benefits.patients.bullets :
                    activeBenefitTab === "doctors" ? t.benefits.doctors.bullets :
                    activeBenefitTab === "hospitals" ? t.benefits.hospitals.bullets :
                    t.benefits.investors.bullets).map((bullet, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start">
                        <div className="w-5 h-5 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-xs text-slate-600 font-medium leading-relaxed">{bullet}</span>
                      </div>
                  ))}
                </div>

                <div className="pt-4">
                  <a 
                    id="benefit-learn-more-link"
                    href="https://2nd-opinion.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all duration-200"
                  >
                    <span>{isRtl ? "عرض تفاصيل الشراكة" : "Explore Integration"}</span>
                    {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </a>
                </div>
              </div>

              {/* Right Graphical Mock Illustration for Context */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[320px] bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-xl overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/20 rounded-full blur-2xl pointer-events-none"></div>
                  
                  {activeBenefitTab === "patients" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded bg-teal-500/20 text-teal-400 flex items-center justify-center">
                          <Users className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">{isRtl ? "بوابة مريض آمنة" : "Patient Health Portal"}</h4>
                          <p className="text-[10px] text-slate-400">ACTIVE SESSION</p>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700/50 text-[11px] space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "الحالة:" : "Status:"}</span>
                          <span className="text-teal-400 font-bold">{isRtl ? "تمت مراجعة التقارير" : "Report Released"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "الأخصائي المراجع:" : "Specialist Assigned:"}</span>
                          <span className="text-white font-medium">{isRtl ? "د. ناديا التميمي" : "Dr. Nadia Al-Tamimi"}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeBenefitTab === "doctors" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded bg-teal-500/20 text-teal-400 flex items-center justify-center">
                          <Stethoscope className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">{isRtl ? "مستودع الأتعاب المهنية" : "Clinical Workstation"}</h4>
                          <p className="text-[10px] text-slate-400">LICENSED CLINICIAN</p>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700/50 text-[11px] space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "المحفظة الرقمية:" : "Active Balance:"}</span>
                          <span className="text-teal-400 font-mono font-bold">$1,450.00 USD</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "الترخيص النشط:" : "License Status:"}</span>
                          <span className="text-emerald-400 font-medium">{isRtl ? "معتمد نشط" : "Active verified"}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeBenefitTab === "hospitals" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded bg-teal-500/20 text-teal-400 flex items-center justify-center">
                          <Activity className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">{isRtl ? "منظومة المستشفى" : "Institutional Panel"}</h4>
                          <p className="text-[10px] text-slate-400">ORGANIZATION API</p>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700/50 text-[11px] space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "الأطباء المتعاقدون:" : "On-Demand Specialists:"}</span>
                          <span className="text-white font-medium">142 Active</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "متوسط ​​رضا المريض:" : "Patient Trust Index:"}</span>
                          <span className="text-teal-400 font-mono">98.9%</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeBenefitTab === "investors" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded bg-teal-500/20 text-teal-400 flex items-center justify-center">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">{isRtl ? "محرك الاستثمار والنمو" : "Platform Analytics"}</h4>
                          <p className="text-[10px] text-slate-400">SCALABLE INFRASTRUCTURE</p>
                        </div>
                      </div>
                      <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700/50 text-[11px] space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "معدل النمو الشهري:" : "MoM Transaction Vol:"}</span>
                          <span className="text-emerald-400 font-bold">+28.4%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{isRtl ? "تكلفة التشغيل الهامشية:" : "Marginal Ops Cost:"}</span>
                          <span className="text-teal-400 font-mono font-medium">Near Zero</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-[9px] text-slate-500 border-t border-slate-800 mt-4 pt-3 flex justify-between">
                    <span>SECURE METADATA</span>
                    <span>2ndopinion.app</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.howItWorks.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600">
              {t.howItWorks.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Steps timeline with indicators */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative">
            
            {/* Horizontal timeline connector bar for desktop */}
            <div className="hidden md:block absolute top-[38px] left-[10%] right-[10%] h-[2px] bg-slate-100 -z-0"></div>

            {t.howItWorks.steps.map((step, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveStep(idx)}
                className="relative flex flex-col items-center text-center cursor-pointer group z-10"
              >
                
                {/* Step Circle Indicator */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 ${
                  idx === activeStep 
                    ? "bg-slate-900 text-white border-slate-900 scale-105 shadow-lg" 
                    : "bg-white text-slate-400 border-slate-200 group-hover:border-teal-500 group-hover:text-teal-600"
                }`}>
                  <span className="text-base font-black font-mono">0{idx + 1}</span>
                </div>

                <h4 className={`text-sm font-extrabold mt-5 mb-2 transition-colors duration-200 ${
                  idx === activeStep ? "text-teal-600" : "text-slate-900"
                }`}>
                  {step.title}
                </h4>
                
                <p className="text-xs text-slate-500 leading-relaxed max-w-[160px]">
                  {step.desc}
                </p>

                {/* Vertical arrow/connector for mobile screen layout between steps */}
                {idx < 5 && (
                  <div className="md:hidden my-4 text-slate-300">
                    <ChevronDown className="w-5 h-5 animate-bounce" />
                  </div>
                )}

              </div>
            ))}

          </div>

          {/* Detailed step focused panel */}
          <div className="mt-16 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <Activity className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-teal-600 uppercase tracking-widest">
                  {isRtl ? "تفاصيل إجراءات الخطوة" : `Workflow Step ${activeStep + 1} Details`}
                </span>
                <h4 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  {t.howItWorks.steps[activeStep].title}
                </h4>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {t.howItWorks.steps[activeStep].desc} {isRtl 
                    ? "تتم هذه العملية عبر تشفير ثنائي كامل لمنع أي تسريب للبيانات وضمان الخصوصية القصوى للمريض والامتثال للأنظمة الطبية المعمول بها."
                    : "This operation is performed securely via isolated data channels to guarantee strict medical record confidentiality."}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES GRID SECTION */}
      <section id="features" className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.features.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600">
              {t.features.sectionSubtitle}
            </p>
          </div>

          {/* 16 Feature bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.features.items.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5"
              >
                
                {/* Feature Header containing Icon & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-teal-500/10 transition-colors duration-300">
                    {featureIcons[idx] || <Check className="w-5 h-5 text-teal-600" />}
                  </div>
                  {item.badge && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[9px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-extrabold text-slate-900 mb-1.5 group-hover:text-teal-600 transition-colors duration-200">
                  {item.title}
                </h3>
                
                <p className="text-xs text-slate-500 leading-relaxed">
                  {item.desc}
                </p>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY 2nd OPINION IS DIFFERENT (COMPARISON SECTION) */}
      <section id="why-different" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.whyDifferent.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600">
              {t.whyDifferent.sectionSubtitle}
            </p>
          </div>

          {/* Comparison Table */}
          <div className="max-w-4xl mx-auto overflow-hidden rounded-3xl border border-slate-200/80 shadow-lg">
            
            {/* Header row */}
            <div className="grid grid-cols-12 bg-slate-900 text-white font-extrabold text-sm sm:text-base py-5 px-6">
              <div className="col-span-4 rtl:col-span-4 text-left rtl:text-right">
                {isRtl ? "المعيار الطبي" : "Medical Dimension"}
              </div>
              <div className="col-span-4 text-center text-slate-400">
                {t.whyDifferent.traditional}
              </div>
              <div className="col-span-4 text-center text-teal-400">
                {t.whyDifferent.ourPlatform}
              </div>
            </div>

            {/* Body rows */}
            <div className="divide-y divide-slate-100">
              {t.whyDifferent.aspects.map((aspect, idx) => (
                <div key={idx} className="grid grid-cols-12 text-xs sm:text-sm py-4.5 px-6 items-center hover:bg-slate-50/70 transition-colors duration-150">
                  
                  {/* Category Name */}
                  <div className="col-span-4 rtl:col-span-4 font-bold text-slate-900 text-left rtl:text-right">
                    {aspect.title}
                  </div>

                  {/* Traditional Method */}
                  <div className="col-span-4 text-center text-slate-500 px-2 flex flex-col items-center justify-center gap-1">
                    <X className="w-4 h-4 text-red-400 shrink-0" />
                    <span className="text-[11px] sm:text-xs">{aspect.traditional}</span>
                  </div>

                  {/* 2nd Opinion Platform */}
                  <div className="col-span-4 text-center text-teal-800 font-semibold px-2 flex flex-col items-center justify-center gap-1 bg-teal-50/20 h-full py-2">
                    <Check className="w-4 h-4 text-teal-600 shrink-0" />
                    <span className="text-[11px] sm:text-xs">{aspect.our}</span>
                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECURITY */}
      <section id="security" className="py-20 bg-slate-900 text-white relative overflow-hidden">
        
        {/* Abstract vector backgrounds for technical security feel */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-teal-400 text-xs font-bold mb-4">
              <Shield className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
              <span>{isRtl ? "حماية سرية للغاية" : "Military Grade Medical Security"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              {t.security.sectionTitle}
            </h2>
            <p className="text-lg text-slate-400">
              {t.security.sectionSubtitle}
            </p>
          </div>

          {/* Security Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.security.items.map((item, idx) => (
              <div 
                key={idx}
                className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-8 hover:border-slate-600 transition-all duration-300 relative group overflow-hidden"
              >
                
                {/* Subtle highlight sheen */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-linear-gradient(90deg,transparent,rgba(14,165,164,0.3),transparent)"></div>

                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 border border-slate-700 group-hover:bg-teal-500/10 group-hover:border-teal-500/40 transition-colors duration-300">
                  {securityIcons[idx] || <Shield className="w-6 h-6 text-emerald-400" />}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>

              </div>
            ))}
          </div>

          {/* Compliance Logos Bar */}
          <div className="mt-16 border-t border-slate-800 pt-10 flex flex-wrap justify-center items-center gap-8 sm:gap-16 opacity-50">
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">HIPAA COMPLIANT</span>
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">GDPR CONSENT</span>
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">ISO 27001 SECURE</span>
            <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">HL7 STANDARDS</span>
          </div>

        </div>
      </section>

      {/* FUTURE ROADMAP SECTION */}
      <section id="roadmap" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t.roadmap.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600">
              {t.roadmap.sectionSubtitle}
            </p>
          </div>

          {/* Vertical Roadmap Timeline */}
          <div className="max-w-3xl mx-auto relative pl-4 sm:pl-0">
            
            {/* Center Timeline line for desktop */}
            <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-100"></div>

            <div className="space-y-12">
              {t.roadmap.phases.map((phase, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="relative flex flex-col sm:flex-row items-stretch">
                    
                    {/* Left Space on desktop (if Even) */}
                    <div className={`hidden sm:block w-1/2 ${isEven ? "pr-8 text-right" : "pl-8"}`}>
                      {isEven && (
                        <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-teal-50 text-teal-700 text-[10px] font-bold uppercase tracking-wider mb-2">
                            <MapPin className="w-3 h-3" />
                            {phase.location}
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 mb-1">{phase.title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{phase.desc}</p>
                        </div>
                      )}
                    </div>

                    {/* Roadmap Dot */}
                    <div className="absolute left-0 sm:left-1/2 transform sm:-translate-x-1/2 top-4 w-8 h-8 rounded-full bg-white border-2 border-teal-500 flex items-center justify-center z-10 shadow-sm">
                      <span className="text-[10px] font-black text-slate-900">{idx + 1}</span>
                    </div>

                    {/* Right Space on desktop (if Odd) */}
                    <div className={`w-full sm:w-1/2 pl-10 sm:pl-8 ${isEven ? "sm:pl-8" : "sm:pl-8"}`}>
                      {!isEven ? (
                        <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-teal-50 text-teal-700 text-[10px] font-bold uppercase tracking-wider mb-2">
                            <MapPin className="w-3 h-3" />
                            {phase.location}
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 mb-1">{phase.title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{phase.desc}</p>
                        </div>
                      ) : (
                        /* Mobile Fallback presentation for Even items */
                        <div className="sm:hidden bg-slate-50 border border-slate-100 p-6 rounded-2xl">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-teal-50 text-teal-700 text-[10px] font-bold uppercase tracking-wider mb-2">
                            <MapPin className="w-3 h-3" />
                            {phase.location}
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 mb-1">{phase.title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{phase.desc}</p>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="launch-cta" className="py-20 bg-slate-50 border-t border-slate-200/50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 sm:p-14 text-center border border-slate-800 shadow-2xl relative overflow-hidden">
            
            {/* Animated Glow Sheen Background decoration */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-soft"></div>

            <span className="text-xs font-black text-teal-400 uppercase tracking-widest block mb-4">
              {isRtl ? "رعاية صحية عابرة للحدود" : "TRANSFORMING MEDICAL OUTCOMES"}
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 max-w-3xl mx-auto leading-tight">
              {t.cta.title}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              {t.cta.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                id="main-cta-launch-button"
                href="https://2nd-opinion.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-base transition-all duration-200 shadow-lg shadow-teal-500/20 transform hover:-translate-y-0.5"
              >
                {t.cta.button}
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="site-footer" className="bg-slate-900 text-white border-t border-slate-800 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
            
            {/* Column 1: Brand & Desc */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollToSection("hero")}>
                <div className="w-9 h-9 rounded-lg bg-teal-500 flex items-center justify-center shadow-lg">
                  <Stethoscope className="w-5.5 h-5.5 text-slate-900" />
                </div>
                <span className="text-lg font-black tracking-tight text-white">2nd Opinion</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t.footer.desc}
              </p>
              
              {/* Social Channels */}
              <div className="flex items-center gap-3 pt-2">
                {["Twitter", "LinkedIn", "Facebook", "Instagram"].map((social, idx) => (
                  <a 
                    key={idx} 
                    id={`footer-social-${social}`}
                    href="#" 
                    className="text-xs text-slate-400 hover:text-white transition-colors border border-slate-800 rounded-lg px-2.5 py-1.5"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Dynamic Columns 2, 3, 4 */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {t.footer.columns.map((column, colIdx) => (
                <div key={colIdx} className="space-y-4">
                  <h4 className="text-xs font-extrabold tracking-wider text-slate-400 uppercase">
                    {column.title}
                  </h4>
                  <ul className="space-y-2 text-xs">
                    {column.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <button 
                          id={`footer-nav-link-${colIdx}-${linkIdx}`}
                          onClick={() => link.href.startsWith("#") ? scrollToSection(link.href.replace("#", "")) : null}
                          className="text-slate-400 hover:text-teal-400 transition-colors text-left rtl:text-right cursor-pointer"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>

          {/* Bottom Copyright line */}
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              {t.footer.rights}
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">{isRtl ? "الشروط والأحكام" : "Terms"}</a>
              <a href="#" className="hover:text-white transition-colors">{isRtl ? "سياسة الخصوصية" : "Privacy"}</a>
              <a href="#" className="hover:text-white transition-colors">{isRtl ? "ملفات تعريف الارتباط" : "Cookies"}</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
