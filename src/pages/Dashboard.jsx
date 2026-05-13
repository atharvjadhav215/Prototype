import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Bot, ScanLine, Users, TrendingUp, Store, Cloud, BookOpen, Shield, Zap, Globe, BarChart3, MessageSquare, CheckCircle2, ArrowRight, Leaf, Target, Award, Sparkles, Brain, Heart, Database, Smartphone, PlayCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import landing from "../assets/Landing.png";
import landing2 from "../assets/landing2.png";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  { icon: Bot, color: "from-emerald-400 to-green-600", path: "/chatbot", bg: "https://i.pinimg.com/1200x/5a/77/97/5a779738ab624dc4b236f3c526b5d53c.jpg", title: "AI Assistant", desc: "Get instant answers to your farming questions with our intelligent chatbot.", benefits: ["24/7 instant support", "Crop-specific advice", "Disease identification", "Best practices guidance"] },
  { icon: ScanLine, color: "from-green-400 to-lime-600", path: "/crop-analysis", bg: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80", title: "Crop Analysis", desc: "Analyze your crops with AI-powered image recognition and get detailed insights.", benefits: ["Disease detection", "Growth monitoring", "Yield prediction", "Treatment recommendations"] },
  { icon: TrendingUp, color: "from-orange-400 to-red-500", path: "/market-prices", bg: "https://i.pinimg.com/736x/3c/af/27/3caf27c62f0296b9b54f3685f9478918.jpg", title: "Market Prices", desc: "Real-time market prices and predictions to help you sell at the right time.", benefits: ["Live price updates", "Price forecasting", "Market trends", "Best time to sell"] },
  { icon: Store, color: "from-rose-400 to-pink-600", path: "/marketplace", bg: "https://i.pinimg.com/1200x/64/d2/73/64d2733b08b7006767593e9ce12f5499.jpg", title: "Marketplace", desc: "Buy and sell agricultural products directly with other farmers and buyers.", benefits: ["Direct trading", "No middlemen", "Secure transactions", "Wide network"] },
  { icon: Users, color: "from-yellow-400 to-orange-500", path: "/communities", bg: "https://i.pinimg.com/1200x/67/39/18/6739180698b78019b9e96148e47f2ba2.jpg", title: "Community", desc: "Connect with fellow farmers, share experiences, and learn from each other.", benefits: ["Farmer networks", "Knowledge sharing", "Group discussions", "Local support"] },
  { icon: BookOpen, color: "from-blue-400 to-indigo-600", path: "/gov-schemes", bg: "https://i.pinimg.com/1200x/6c/17/b3/6c17b3a3ea5f89a98355d91305c486bc.jpg", title: "Gov Schemes", desc: "Discover and apply for government schemes and subsidies tailored for farmers.", benefits: ["Scheme discovery", "Eligibility check", "Application guide", "Status tracking"] },
  { icon: Users, color: "from-purple-400 to-fuchsia-600", path: "/expert-help", bg: "https://i.pinimg.com/736x/fe/8d/e2/fe8de28b7387fa75180412602afdc11e.jpg", title: "Expert Help", desc: "Consult with agricultural experts for personalized advice and solutions.", benefits: ["Expert consultations", "Personalized advice", "Problem solving", "Certified professionals"] },
  { icon: Cloud, color: "from-sky-400 to-cyan-600", path: "/climate-change", bg: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", title: "Climate Analysis", desc: "Weather forecasts, climate data, and alerts to plan your farming activities.", benefits: ["Weather forecasts", "Climate alerts", "Rain predictions", "Planning tools"] },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const featuresRef = useRef(null);
  const howToUseRef = useRef(null);
  const benefitsRef = useRef(null);
  const ctaRef = useRef(null);

  React.useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-title", { y: 60, opacity: 0, duration: 1 })
        .from(".hero-subtitle", { y: 40, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-description", { y: 30, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".hero-cta", { scale: 0.8, opacity: 0, duration: 0.6 }, "-=0.2");
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    [
      [aboutRef, ".about-content"],
      [featuresRef, ".feature-card"],
      [howToUseRef, ".step-card"],
      [benefitsRef, ".benefit-card"],
      [ctaRef, ".cta-content"],
    ].forEach(([ref, cls]) => {
      if (ref.current) {
        gsap.fromTo(cls, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
      }
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div className="bg-[#f4fdf8] min-h-screen">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[92vh] rounded-[2.8rem] overflow-hidden mx-4 pb-8 -mt-12">
        <img src={landing} alt="AgriMitra" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#2d8c59]/80 to-[#1c7c54] z-10" />
        <div className="relative z-20 min-h-full flex items-center justify-center md:justify-end px-4 md:px-8 py-8">
          <div className="w-full md:w-[60%] lg:w-[55%] my-32 pr-4 md:pr-8 lg:pr-20 pl-4 md:pl-10 text-center md:text-right flex flex-col items-center md:items-end">
            <h1 className="hero-title text-5xl md:text-8xl font-extrabold text-white drop-shadow-2xl">Agri<span className="text-emerald-300">Mitra</span></h1>
            <p className="hero-subtitle mt-6 text-lg md:text-2xl text-white/90 max-w-xl leading-relaxed border-r-4 border-emerald-300 pr-6">Your AI-powered companion for smarter, sustainable farming</p>
            <p className="hero-description mt-4 text-base md:text-lg text-white/80 max-w-xl">From crop analysis to market insights — everything a modern farmer needs in one platform.</p>
            <button onClick={() => navigate("/chatbot")} className="hero-cta mt-8 px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 flex items-center gap-2">
              <PlayCircle size={20} /> Get Started Free
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section ref={aboutRef} className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="about-content text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">Why <span className="text-emerald-600">AgriMitra</span> Matters</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">Indian agriculture faces unprecedented challenges. AgriMitra bridges the gap between traditional farming and modern technology.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { icon: Target, color: "from-red-400 to-pink-500", title: "Addressing Real Challenges", desc: "Farmers face unpredictable weather, market volatility, and limited access to expert knowledge. AgriMitra provides solutions for all these challenges." },
              { icon: Leaf, color: "from-green-400 to-emerald-500", title: "Sustainable Agriculture", desc: "Promote eco-friendly farming practices with AI-powered recommendations that balance productivity with environmental conservation." },
              { icon: TrendingUp, color: "from-blue-400 to-indigo-500", title: "Economic Empowerment", desc: "Help farmers maximize profits through real-time market insights, price predictions, and direct marketplace access." },
            ].map((item, idx) => (
              <div key={idx} className="about-content bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-emerald-100">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6`}><item.icon size={32} className="text-white" /></div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section ref={featuresRef} className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">Powerful <span className="text-emerald-600">Features</span></h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to transform your farming practice into a data-driven operation.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, idx) => (
              <div key={idx} className="feature-card relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-emerald-100 group cursor-pointer" onClick={() => navigate(f.path)}>
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${f.bg})` }} />
                <div className="absolute inset-0 bg-gray-900/50 group-hover:bg-transparent transition-all duration-300" />
                <div className="relative z-10 p-6 h-full flex flex-col min-h-[300px]">
                  <div className="group-hover:opacity-0 group-hover:hidden transition-all duration-300">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg`}><f.icon size={28} className="text-white" /></div>
                    <h3 className="text-xl font-bold text-white mb-2 drop-shadow-lg">{f.title}</h3>
                    <p className="text-white/90 text-sm leading-relaxed mb-4 drop-shadow-md">{f.desc}</p>
                    <ul className="space-y-2 flex-grow">
                      {f.benefits.map((b, i) => (<li key={i} className="flex items-center gap-2 text-sm text-white/90"><CheckCircle2 size={16} className="text-emerald-300 flex-shrink-0" /><span>{b}</span></li>))}
                    </ul>
                    <button onClick={(e) => { e.stopPropagation(); navigate(f.path); }} className="mt-4 w-full py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-white/30 transition-colors flex items-center justify-center gap-2 border border-white/30">
                      Explore <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-2xl text-center px-4">{f.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section ref={howToUseRef} className="relative py-20 px-4 md:px-8 m-5 rounded-3xl overflow-hidden">
        <img src={landing2} alt="bg" className="absolute inset-0 w-full h-full object-cover z-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/40 via-green-700/45 to-emerald-800/40 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">How to <span className="text-emerald-200/70">Get Started</span></h2>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">Three simple steps to begin your smart farming journey with AgriMitra.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Smartphone, color: "from-blue-400 to-indigo-500", title: "Sign Up & Setup", desc: "Create your account in minutes and set up your profile with your farming details.", actions: ["Register with email or phone", "Complete your profile", "Add your location and crops", "Set your preferences"] },
              { icon: Zap, color: "from-yellow-400 to-orange-500", title: "Explore Features", desc: "Navigate through our comprehensive features and find what you need.", actions: ["Browse the dashboard", "Try the AI assistant", "Check market prices", "Join communities"] },
              { icon: Target, color: "from-emerald-400 to-green-600", title: "Start Using", desc: "Begin using AgriMitra to improve your farming practices and increase yields.", actions: ["Ask questions to AI", "Upload crop images", "Monitor market trends", "Connect with experts"] },
            ].map((step, idx) => (
              <div key={idx} className="step-card relative bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl z-30">{idx + 1}</div>
                <div className="mt-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}><step.icon size={28} className="text-white" /></div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{step.desc}</p>
                  <ul className="space-y-2">
                    {step.actions.map((a, i) => (<li key={i} className="flex items-start gap-2 text-sm text-gray-600"><ArrowRight size={16} className="text-emerald-500 mt-1 flex-shrink-0" /><span>{a}</span></li>))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "10,000+", label: "Active Farmers" },
              { icon: BarChart3, value: "50%", label: "Yield Increase" },
              { icon: TrendingUp, value: "30%", label: "Profit Boost" },
              { icon: Award, value: "500+", label: "Expert Consultations" },
            ].map((s, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center mx-auto mb-4"><s.icon size={32} className="text-white" /></div>
                <div className="text-4xl font-extrabold text-emerald-600 mb-2">{s.value}</div>
                <div className="text-gray-600 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section ref={benefitsRef} className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">Why Choose <span className="text-emerald-600">AgriMitra</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Brain, color: "from-purple-400 to-fuchsia-500", title: "AI-Powered Insights", desc: "Leverage artificial intelligence to get personalized recommendations for your crops." },
              { icon: Globe, color: "from-blue-400 to-cyan-500", title: "Real-Time Data", desc: "Access up-to-date market prices, weather forecasts, and agricultural news in real-time." },
              { icon: Shield, color: "from-green-400 to-emerald-500", title: "Secure & Reliable", desc: "Your data is protected with enterprise-grade security. We prioritize your privacy." },
              { icon: MessageSquare, color: "from-orange-400 to-red-500", title: "Expert Support", desc: "Get help from certified agricultural experts whenever you need guidance." },
              { icon: Database, color: "from-indigo-400 to-purple-500", title: "Comprehensive Database", desc: "Access a vast database of government schemes, crop information, and resources." },
              { icon: Heart, color: "from-pink-400 to-rose-500", title: "Community Driven", desc: "Join a thriving community of farmers sharing knowledge and experiences." },
            ].map((b, idx) => (
              <div key={idx} className="benefit-card bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 border-emerald-500">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${b.color} flex items-center justify-center flex-shrink-0`}><b.icon size={24} className="text-white" /></div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{b.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="py-20 px-4 md:px-8 bg-gradient-to-br from-emerald-600 via-green-600 to-emerald-700 m-5 rounded-3xl">
        <div className="max-w-4xl mx-auto text-center cta-content">
          <Sparkles className="w-20 h-20 text-emerald-200 mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Start Your Smart Farming Journey</h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">Join thousands of farmers who are already using AgriMitra to grow more, earn more, and worry less.</p>
          <button onClick={() => navigate("/communities")} className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 inline-flex items-center gap-2">
            <Users size={20} /> Join Community
          </button>
        </div>
      </section>
    </div>
  );
}
