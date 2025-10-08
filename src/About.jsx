import React from 'react'
import { Terminal } from 'lucide-react';


export default function About() {
      const skills = [
    { name: "HTML", level: 90 },
    { name: "Java", level: 35 },
    { name: "React", level: 88 },
    { name: "JavaScript", level: 92 },
    { name: "CSS", level: 85 },
    { name: "Git", level: 60 },
    { name: "Node.js", level: 48 },
    { name: "Tailwind", level: 75 },
    { name: "REST APIs", level: 93 }
  ];
  return (
          <section className="py-32 px-6 relative">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Terminal className="text-purple-400" size={32} />
                    <h2 className="text-5xl font-black">The Architect</h2>
                  </div>
                  <p className="text-gray-400 text-lg leading-relaxed mb-6">
                    I don't just write code; I engineer solutions that scale, perform, and inspire. From architecting robust Java backends to crafting immersive web experiences, I thrive at the intersection of logic and creativity.
                  </p>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    When I'm not pushing pixels or deploying microservices, you'll find me exploring cutting-edge tech, contributing to open source, or mentoring the next generation of developers.
                  </p>
                  
                  <div className="flex gap-4 flex-wrap">
                    <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-sm font-mono">
                      Upcoming Java Developer
                    </span>
                    <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-mono">
                      React Specialist
                    </span>
                    <span className="px-4 py-2 bg-pink-500/10 border border-pink-500/30 rounded-full text-pink-400 text-sm font-mono">
                      API Guru
                    </span>
                  </div>
                </div>
    
                <div className="space-y-6">
                  {skills.map((skill, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300 font-semibold">{skill.name}</span>
                        <span className="text-purple-400 font-mono">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out group-hover:scale-x-105"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
  )
}