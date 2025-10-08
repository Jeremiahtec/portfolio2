import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Code2, Zap, Sparkles, Terminal, ExternalLink } from 'lucide-react';
import About from './About';
import CTAsection from './CTAsection';
import Footer from './Footer';

export default function Portfolio() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      title: "WebDev Clone",
      tech: "html, css, js",
      desc: "Created a fully responsive clone of WebDev using html,css,js showcasing modern UI design, clean code, and real-world web development skills",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Velocity API",
      tech: "Java + Microservices",
      desc: "High-performance REST API handling 10M+ requests/day of weather",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "CodeFlow",
      tech: "React + TypeScript",
      desc: "Collaborative code editor with live syntax highlighting",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Cursor Glow Effect */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none z-50 mix-blend-screen opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transition: 'all 0.1s ease'
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
        
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(139,92,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <div className="inline-block mb-6 px-4 py-2 border border-purple-500/30 rounded-full bg-purple-500/10 backdrop-blur-sm">
            <span className="text-purple-400 text-sm font-mono">Available for opportunities</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            BUILD.<br/>BREAK.<br/>INNOVATE.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-8 font-light max-w-2xl mx-auto">
            Java architect & web alchemist crafting digital experiences that don't just work; they <span className="text-purple-400 font-semibold">dominate</span>.
          </p>

          <div className="flex gap-4 justify-center items-center flex-wrap">
            <button className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-purple-500/50">
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all duration-300">
              Download CV
            </button>
          </div>

          <div className="mt-12 flex gap-6 justify-center">
            <a href="https://github.com/Jeremiahtec" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Github size={28} />
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Linkedin size={28} />
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
              <Mail size={28} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-500/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-500 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      <About />

      {/* Projects Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-black to-purple-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <Sparkles className="text-purple-400" size={32} />
              <h2 className="text-6xl font-black">Featured Work</h2>
            </div>
            <p className="text-gray-400 text-xl">Projects that pushed boundaries and delivered impact</p>
          </div>

          <div className="space-y-8">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 overflow-hidden"
                onMouseEnter={() => setActiveProject(idx)}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <Code2 className="text-purple-400" size={28} />
                      <h3 className="text-3xl font-bold">{project.title}</h3>
                    </div>
                    <p className="text-purple-400 font-mono text-sm mb-3">{project.tech}</p>
                    <p className="text-gray-400 text-lg">{project.desc}</p>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="p-4 border border-gray-700 rounded-full hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300">
                      <Github size={24} href="https://github.com/Jeremiahtec" />
                    </button>
                    <button className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:scale-110 transition-transform duration-300">
                      <ExternalLink size={24} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="group px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all duration-300 inline-flex items-center gap-2">
              <a href="https://github.com/Jeremiahtec?tab=repositories">View All Projects</a>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </div>
      </section>
      <CTAsection />
      <Footer />
    </div>
  );
}