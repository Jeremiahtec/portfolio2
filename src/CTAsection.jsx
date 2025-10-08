import React from 'react'
import { Github, Linkedin, Mail, ArrowRight, Code2, Zap, Sparkles, Terminal, ExternalLink } from 'lucide-react';

const CTAsection = () => {
  return (
        <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139,92,246,0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Zap className="text-yellow-400 mx-auto mb-6" size={48} />
          <h2 className="text-6xl font-black mb-6">Let's Build Something Legendary</h2>
          <p className="text-xl text-gray-400 mb-12">
            Got a project that needs that extra spark? Let's turn your vision into reality.
          </p>
          
          <div className="flex gap-6 justify-center flex-wrap">
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-xl hover:scale-105 transition-all duration-300 shadow-2xl shadow-purple-500/50">
              <a href="https://wa.me/09061158331">Connect on Whatsapp</a>
            </button>
            <button className="px-10 py-5 border-2 border-white rounded-full font-bold text-xl hover:bg-white hover:text-black transition-all duration-300">
              <a href="https://calendly.com/your-schedule-link">Schedule a Call</a>
            </button>
          </div>
        </div>
      </section>
  )
}

export default CTAsection