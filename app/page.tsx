'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Github, Linkedin, Twitter, Mail, Zap, Code2, Brain, Cloud, BookOpen, Award } from 'lucide-react'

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
    <main className="relative z-10 w-full">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text">Power Solution</div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#expertise" className="hover:text-blue-400 transition">Expertise</a>
            <a href="#portfolio" className="hover:text-blue-400 transition">Portfolio</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
        {/* Animated orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>

        <div className="max-w-5xl mx-auto text-center space-y-8 fade-in-up">
          {/* Badge */}
          <div className="inline-block">
            <div className="glass px-6 py-3 rounded-full">
              <span className="text-sm font-semibold text-blue-300">Welcome to Digital Transformation</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="gradient-text">Automate the Boring.</span>
            <br />
            <span className="gradient-text-purple">Simplify the Complex.</span>
            <br />
            <span className="text-white">Supercharge Your Business.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto">
            Solution Architect & Full-Stack Developer specializing in Power Platform, AI, and Cloud Innovation. 
            7+ years turning ideas into scalable, impactful solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="btn-primary">
              Start a Project
            </button>
            <button className="btn-glass">
              View My Work
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 flex justify-center">
            <div className="glass-heavy p-3 animate-bounce">
              <ChevronDown className="text-blue-400" size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="gradient-text">Who I Am</span>
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                I'm a consultant, solution architect, and full-stack developer on a mission to automate business processes 
                and drive digital transformation. With 7+ years of experience, I've helped enterprises unlock the power of 
                Microsoft's ecosystem.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My expertise spans Power Apps, Power Automate, SharePoint, Dataverse, Microsoft 365, Azure, and Copilot Studio. 
                I don't just build solutions—I build partnerships that transform how businesses operate.
              </p>
              <div className="flex gap-4 pt-4">
                <a href="#" className="glass p-3 rounded-lg hover:glow-blue transition">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="glass p-3 rounded-lg hover:glow-blue transition">
                  <Github size={24} />
                </a>
                <a href="#" className="glass p-3 rounded-lg hover:glow-blue transition">
                  <Twitter size={24} />
                </a>
              </div>
            </div>

            {/* Right side - Stats */}
            <div className="space-y-4">
              <div className="glass-heavy p-8 space-y-4">
                <div className="space-y-2">
                  <div className="text-4xl font-bold gradient-text">7+</div>
                  <p className="text-slate-300">Years of Experience</p>
                </div>
              </div>
              <div className="glass-heavy p-8 space-y-4">
                <div className="space-y-2">
                  <div className="text-4xl font-bold gradient-text">50+</div>
                  <p className="text-slate-300">Projects Completed</p>
                </div>
              </div>
              <div className="glass-heavy p-8 space-y-4">
                <div className="space-y-2">
                  <div className="text-4xl font-bold gradient-text">100%</div>
                  <p className="text-slate-300">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="gradient-text">My Expertise</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="glass-heavy p-8 space-y-4 hover:glow-blue transition group cursor-pointer">
              <div className="p-4 bg-blue-500/20 rounded-lg w-fit group-hover:bg-blue-500/30 transition">
                <Zap size={32} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">Automation</h3>
              <p className="text-slate-300">
                Power Automate, RPA, and AI-driven workflows to eliminate manual processes and boost productivity.
              </p>
              <ul className="text-sm text-slate-400 space-y-1 pt-2">
                <li>✓ Power Automate Flows</li>
                <li>✓ Robotic Process Automation</li>
                <li>✓ Cloud Flows & Triggers</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="glass-heavy p-8 space-y-4 hover:glow-blue transition group cursor-pointer">
              <div className="p-4 bg-blue-500/20 rounded-lg w-fit group-hover:bg-blue-500/30 transition">
                <Code2 size={32} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">Custom Development</h3>
              <p className="text-slate-300">
                SPFx components, PCF controls, and full-stack solutions tailored to your unique requirements.
              </p>
              <ul className="text-sm text-slate-400 space-y-1 pt-2">
                <li>✓ SPFx Components</li>
                <li>✓ PCF Controls</li>
                <li>✓ React & TypeScript</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="glass-heavy p-8 space-y-4 hover:glow-blue transition group cursor-pointer">
              <div className="p-4 bg-blue-500/20 rounded-lg w-fit group-hover:bg-blue-500/30 transition">
                <Cloud size={32} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">Cloud Solutions</h3>
              <p className="text-slate-300">
                Azure, Microsoft 365, and Dataverse integrations for scalable, enterprise-grade solutions.
              </p>
              <ul className="text-sm text-slate-400 space-y-1 pt-2">
                <li>✓ Azure Services</li>
                <li>✓ Microsoft 365</li>
                <li>✓ Dataverse</li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="glass-heavy p-8 space-y-4 hover:glow-blue transition group cursor-pointer">
              <div className="p-4 bg-purple-500/20 rounded-lg w-fit group-hover:bg-purple-500/30 transition">
                <Brain size={32} className="text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold">AI & Copilot</h3>
              <p className="text-slate-300">
                Copilot Studio and AI integration to bring intelligent automation to your workflows.
              </p>
              <ul className="text-sm text-slate-400 space-y-1 pt-2">
                <li>✓ Copilot Studio</li>
                <li>✓ AI Builder</li>
                <li>✓ Intelligent Document Processing</li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="glass-heavy p-8 space-y-4 hover:glow-blue transition group cursor-pointer">
              <div className="p-4 bg-purple-500/20 rounded-lg w-fit group-hover:bg-purple-500/30 transition">
                <BookOpen size={32} className="text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold">Learning Paths</h3>
              <p className="text-slate-300">
                Structured, hands-on training programs to upskill your team on Power Platform and Azure.
              </p>
              <ul className="text-sm text-slate-400 space-y-1 pt-2">
                <li>✓ SPFx Mastery</li>
                <li>✓ PCF Development</li>
                <li>✓ Architecture Patterns</li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="glass-heavy p-8 space-y-4 hover:glow-blue transition group cursor-pointer">
              <div className="p-4 bg-purple-500/20 rounded-lg w-fit group-hover:bg-purple-500/30 transition">
                <Award size={32} className="text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold">Consulting</h3>
              <p className="text-slate-300">
                Strategy and architecture guidance to transform your business with the Microsoft ecosystem.
              </p>
              <ul className="text-sm text-slate-400 space-y-1 pt-2">
                <li>✓ Digital Transformation</li>
                <li>✓ Architecture Design</li>
                <li>✓ Best Practices</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="gradient-text">Featured Work</span>
          </h2>
          <p className="text-center text-slate-300 mb-16">Real-world solutions that deliver results</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="glass-heavy p-8 space-y-4 group cursor-pointer hover:glow-blue transition">
              <div className="w-full h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <Code2 size={48} className="text-blue-300 opacity-50" />
              </div>
              <h3 className="text-2xl font-bold">SPFx Component Library</h3>
              <p className="text-slate-300">
                Built a reusable SPFx component library with 10+ customizable controls for modern SharePoint experiences.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="glass px-3 py-1 text-xs rounded-full">SPFx</span>
                <span className="glass px-3 py-1 text-xs rounded-full">React</span>
                <span className="glass px-3 py-1 text-xs rounded-full">TypeScript</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="glass-heavy p-8 space-y-4 group cursor-pointer hover:glow-blue transition">
              <div className="w-full h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                <Zap size={48} className="text-blue-300 opacity-50" />
              </div>
              <h3 className="text-2xl font-bold">Workflow Automation</h3>
              <p className="text-slate-300">
                Automated invoice processing reducing manual work from 5 days to 2 hours using Power Automate & AI Builder.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="glass px-3 py-1 text-xs rounded-full">Power Automate</span>
                <span className="glass px-3 py-1 text-xs rounded-full">AI Builder</span>
                <span className="glass px-3 py-1 text-xs rounded-full">RPA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto glass-heavy p-12 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="gradient-text">Ready to Transform?</span>
          </h2>
          <p className="text-xl text-slate-300">
            Let's discuss how I can help you automate workflows, build custom solutions, and drive digital transformation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary flex items-center justify-center gap-2">
              <Mail size={20} />
              Schedule a Call
            </button>
            <button className="btn-glass flex items-center justify-center gap-2">
              <Github size={20} />
              View GitHub
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700/50 mt-20">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2026 Power Solution. Crafted with care and cutting-edge technology.</p>
        </div>
      </footer>
    </main>
  )
}
