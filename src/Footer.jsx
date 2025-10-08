import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 font-mono">© 2025 • Built with rebellion & React</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors font-mono">GitHub</a>
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors font-mono">LinkedIn</a>
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors font-mono">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors font-mono">Email</a>
          </div>
        </div>
      </footer>
      </div>
  )
}

export default Footer