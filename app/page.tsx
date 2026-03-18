'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Github, Linkedin, Twitter, Mail, Zap, Code2, Brain, Cloud, BookOpen, Award, ArrowRight } from 'lucide-react'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="relative w-full bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 min-h-screen">
      {/* Fixed Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-2' : 'py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold gradient-text">Power Solution</div>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-blue-300 transition">About</a>
            <a href="#expertise" className="hover:text-blue-300 transition">Expertise</a>
            <a href="#portfolio" className="hover:text-blue-300 transition">Work</a>
            <a href="#contact" className="hover:text-blue-300 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 min-h-[100vh] flex items-center justify-center relative overflow-hidden">
        {/* Background orbs - positioned absolutely, don't affect layout */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

        {/* Content container - properly constrained */}
        <div className="relative z-10 max-w-4xl w-full mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-block">
            <div className="glass px-6 py-2 rounded-full text-sm font-medium text-blue-300">
              Welcome to Digital Transformation
            </div>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="gradient-text block">Automate</span>
              <span className="gradient-text-purple block">Simplify</span>
              <span className="text-white block">Innovate</span>
            </h1>
          </div>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Solution Architect & Full-Stack Developer. 7+ years building intelligent automation, custom solutions, and cloud transformations with Power Platform and Azure.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap">
              Start a Project
              <ArrowRight size={18} />
            </button>
            <button className="btn-glass inline-flex items-center justify-center gap-2 whitespace-nowrap">
              View My Work
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-16 flex justify-center">
            <div className="glass-heavy p-3 rounded-lg animate-bounce">
              <ChevronDown className="text-blue-400" size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 border-t border-slate-700/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="gradient-text">Who I Am</span>
              </h2>
              <div className="space-y-4 text-slate-300">
                <p className="text-lg leading-relaxed">
                  I'm a Solution Architect with 7+ years of experience transforming how businesses operate through intelligent automation, custom development, and cloud innovation.
                </p>
                <p className="text-lg leading-relaxed">
                  Specializing in Power Platform, Azure, and AI—I partner with enterprises to automate workflows, build scalable solutions, and unlock the full potential of the Microsoft ecosystem.
                </p>
              </div>
              <div className="flex gap-4 pt-4">
                <a href="#" className="glass p-3 rounded-lg hover:bg-blue-500/20 transition group">
                  <Linkedin size={20} className="text-blue-300 group-hover:text-blue-200" />
                </a>
                <a href="#" className="glass p-3 rounded-lg hover:bg-blue-500/20 transition group">
                  <Github size={20} className="text-blue-300 group-hover:text-blue-200" />
                </a>
                <a href="#" className="glass p-3 rounded-lg hover:bg-blue-500/20 transition group">
                  <Twitter size={20} className="text-blue-300 group-hover:text-blue-200" />
                </a>
              </div>
            </div>

            {/* Right side - Stats */}
            <div className="space-y-4">
              <div className="glass-heavy p-8 rounded-xl">
                <div className="text-5xl font-bold gradient-text mb-2">7+</div>
                <div className="text-slate-300">Years of Experience</div>
              </div>
              <div className="glass-heavy p-8 rounded-xl">
                <div className="text-5xl font-bold gradient-text mb-2">50+</div>
                <div className="text-slate-300">Projects Delivered</div>
              </div>
              <div className="glass-heavy p-8 rounded-xl">
                <div className="text-5xl font-bold gradient-text mb-2">100%</div>
                <div className="text-slate-300">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 px-6 border-t border-slate-700/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-center">
              <span className="gradient-text">My Expertise</span>
            </h2>
            <p className="text-center text-slate-400 mt-4">Specialized skills across the Microsoft ecosystem</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Automation",
                desc: "Power Automate, RPA, AI-driven workflows",
                items: ["Power Automate Flows", "RPA Solutions", "Intelligent Automation"]
              },
              {
                icon: Code2,
                title: "Development",
                desc: "SPFx, PCF, Custom Full-Stack Solutions",
                items: ["SPFx Components", "PCF Controls", "React & TypeScript"]
              },
              {
                icon: Cloud,
                title: "Cloud Solutions",
                desc: "Azure, Microsoft 365, Dataverse",
                items: ["Azure Services", "Microsoft 365", "Dataverse Integration"]
              },
              {
                icon: Brain,
                title: "AI & Copilot",
                desc: "Copilot Studio, AI Builder integration",
                items: ["Copilot Studio", "AI Builder", "Document Processing"]
              },
              {
                icon: BookOpen,
                title: "Training",
                desc: "Structured learning paths & mentoring",
                items: ["SPFx Mastery", "PCF Development", "Architecture"]
              },
              {
                icon: Award,
                title: "Consulting",
                desc: "Strategy, architecture, transformation",
                items: ["Digital Strategy", "Architecture Design", "Best Practices"]
              }
            ].map((item, idx) => (
              <div key={idx} className="glass-heavy p-8 rounded-xl space-y-4 hover:border-blue-400/50 transition group cursor-pointer">
                <div className="p-3 bg-blue-500/10 rounded-lg w-fit group-hover:bg-blue-500/20 transition">
                  <item.icon size={28} className="text-blue-300" />
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
                <ul className="space-y-2 pt-2">
                  {item.items.map((i, idx) => (
                    <li key={idx} className="text-slate-400 text-sm flex items-start gap-2">
                      <span className="text-blue-300 mt-1">→</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6 border-t border-slate-700/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-center">
              <span className="gradient-text">Featured Work</span>
            </h2>
            <p className="text-center text-slate-400 mt-4">Real solutions delivering measurable results</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-heavy p-8 rounded-xl space-y-6 hover:border-blue-400/50 transition">
              <div className="w-full h-56 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <Code2 size={56} className="text-blue-300/40" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">SPFx Component Library</h3>
                <p className="text-slate-300 mb-4">
                  Built a comprehensive library of 10+ reusable SharePoint Framework components, reducing development time by 60% across teams.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["SPFx", "React", "TypeScript"].map(tag => (
                    <span key={tag} className="glass px-3 py-1 text-xs rounded-full text-slate-300">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-heavy p-8 rounded-xl space-y-6 hover:border-blue-400/50 transition">
              <div className="w-full h-56 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <Zap size={56} className="text-blue-300/40" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Workflow Automation</h3>
                <p className="text-slate-300 mb-4">
                  Automated invoice processing reducing manual effort from 5 days to 2 hours using Power Automate and AI Builder.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Power Automate", "AI Builder", "RPA"].map(tag => (
                    <span key={tag} className="glass px-3 py-1 text-xs rounded-full text-slate-300">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-6 border-t border-slate-700/30">
        <div className="max-w-4xl mx-auto glass-heavy p-12 rounded-2xl text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="gradient-text">Ready to Transform?</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Let's discuss how we can automate your workflows, build innovative solutions, and accelerate your digital transformation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary inline-flex items-center justify-center gap-2">
              <Mail size={18} />
              Schedule a Call
            </button>
            <button className="btn-glass inline-flex items-center justify-center gap-2">
              <Github size={18} />
              View GitHub
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700/30 mt-20">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2026 Power Solution. Built with modern technology and design excellence.</p>
        </div>
      </footer>
    </main>
  )
}
