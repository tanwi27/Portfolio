import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Linkedin, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-950 border-t border-dark-700 pt-16 pb-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-dark-700">
          
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-accent-orange flex items-center justify-center font-extrabold text-white text-base shadow-md">
                TG
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                Tanwi Gupta<span className="text-accent-orange">.</span>
              </span>
            </div>
            
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              1st Year B.Tech student at GNIOT, Greater Noida. Full Stack Web Developer & Generative AI enthusiast building robust, responsive digital products with passion.
            </p>

            <div className="flex items-center space-x-2 text-xs font-semibold text-accent-orange">
              <MapPin className="w-4 h-4 text-white" />
              <span>Greater Noida, India • Hometown: Jharkhand</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/" className="hover:text-accent-orange transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent-orange transition-colors">About Me</Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-accent-orange transition-colors">Skills & Tech Stack</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-accent-orange transition-colors">Featured Projects</Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-accent-orange transition-colors">Achievements</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent-orange transition-colors">Get In Touch</Link>
              </li>
            </ul>
          </div>

          {/* Socials & Direct Mail */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Connect</h4>
            <p className="text-xs text-zinc-400">Open for projects, hackathons, and web dev discussions.</p>
            
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="mailto:itstanwi27@gmail.com"
                className="w-9 h-9 rounded-xl bg-dark-900 border border-dark-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-accent-orange hover:bg-accent-orange transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-dark-900 border border-dark-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-accent-orange hover:bg-accent-orange transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-dark-900 border border-dark-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-accent-orange hover:bg-accent-orange transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <a
                href="mailto:itstanwi27@gmail.com"
                className="inline-flex items-center space-x-1 text-xs font-mono text-white hover:text-accent-orange transition-colors font-bold"
              >
                <span>itstanwi27@gmail.com</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent-orange" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 space-y-4 sm:space-y-0 font-medium">
          <p>© {currentYear} Tanwi Gupta. Designed & Built in India.</p>
          <p className="flex items-center space-x-1.5">
            <span>Powered by</span>
            <span className="text-white font-bold">React</span>
            <span>+</span>
            <span className="text-accent-orange font-bold">Framer Motion</span>
            <span>+</span>
            <span className="text-white font-bold">Node.js</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
