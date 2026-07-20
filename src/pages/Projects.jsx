import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Search, ExternalLink, Github, FolderGit2, Rocket, Sparkles, X, CheckCircle2, Layers, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  const filters = ['All', 'Full Stack', 'Frontend', 'Games'];

  const projectsList = [
    {
      id: 'budget-buddy',
      title: 'Budget Buddy',
      subtitle: 'Personal Finance & Budget Tracker',
      category: 'Full Stack',
      description: 'A comprehensive full-stack web application designed to help users track daily expenses, set budget goals, and visualize spending habits.',
      fullDescription: 'Budget Buddy empowers users to manage their daily financial goals with interactive categorization, spending history charts, and budget alert thresholds. Built as a core full-stack project.',
      tags: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Finance'],
      icon: FolderGit2,
      badge: 'Full Stack',
      highlights: [
        'Interactive expense logging and category filtering',
        'Dynamic chart visualizations for monthly spending',
        'RESTful Express backend API integration',
        'Responsive layout tuned for desktop and mobile screens'
      ],
      github: 'https://github.com',
      demo: '#'
    },
    {
      id: 'roll-dice',
      title: 'Roll the Dice Game',
      subtitle: 'Interactive Logic Web Game',
      category: 'Games',
      description: 'An engaging browser-based game built to practice core JavaScript logic, state management, and turn-based gameplay.',
      fullDescription: 'Roll the Dice features interactive 2-player mechanics, real-time score accumulation, dice roll animations, and winner detection.',
      tags: ['JavaScript', 'HTML5', 'CSS3', 'Game UI', 'Logic'],
      icon: Rocket,
      badge: 'Game UI',
      highlights: [
        'Dynamic state management & real-time turn score accumulation',
        'Animated dice rolling and victory triggers',
        'Clean responsive UI with game reset options'
      ],
      github: 'https://github.com',
      demo: '#'
    },
    {
      id: 'genai-hub',
      title: 'GenAI Prompt & Code Hub',
      subtitle: 'AI Developer Assistant',
      category: 'Full Stack',
      description: 'A developer dashboard designed during Gen AI studies at GNIOT to prompt, optimize, and store AI web component snippets.',
      fullDescription: 'Built to streamline prompt engineering for web developers. Features prompt templates, snippet syntax highlighting, and API integrations with generative models.',
      tags: ['React', 'Gen AI', 'Express', 'Tailwind CSS'],
      icon: Sparkles,
      badge: 'Full Stack',
      highlights: [
        'Curated library of Gen AI prompts for full-stack developers',
        'Instant code preview and copy-to-clipboard functionality',
        'Express backend middleware integration'
      ],
      github: 'https://github.com',
      demo: '#'
    },
    {
      id: 'tanwi-portfolio',
      title: 'Tanwi Gupta Portfolio V2',
      subtitle: 'Black, White & Orange Developer Site',
      category: 'Frontend',
      description: 'High-performance responsive personal portfolio website with React, Framer Motion animations, and Node.js Express API handling.',
      fullDescription: 'The current web app showcase! Engineered with React Router multi-page routing, fluid Framer Motion transitions, and Express contact API handling.',
      tags: ['React', 'Framer Motion', 'Node.js', 'Express', 'Tailwind CSS'],
      icon: Layers,
      badge: 'Frontend UI',
      highlights: [
        'Multi-page React Router architecture with Framer Motion transitions',
        'Node.js Express contact submission backend endpoint',
        'Stark high-contrast Black, White, and Electric Orange theme'
      ],
      github: 'https://github.com',
      demo: '#'
    }
  ];

  const filteredProjects = projectsList.filter(proj => {
    const matchesFilter = activeFilter === 'All' || proj.category === activeFilter;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen pt-28 pb-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-dark-900 border border-dark-700 text-accent-orange text-xs font-mono font-semibold uppercase tracking-wider">
            <Briefcase className="w-4 h-4 text-accent-orange" />
            <span>Handcrafted Projects & Applications</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-extrabold text-white">
            Featured <span className="text-accent-orange">Projects</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-zinc-400 text-base sm:text-lg">
            Applications, games, and developer tools built during my Full Stack & Gen AI studies.
          </motion.p>
        </div>

        {/* Filters & Search Bar */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeFilter === filter
                    ? 'btn-orange shadow-md'
                    : 'bg-dark-900 text-zinc-400 hover:text-white border border-dark-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-dark-900 border border-dark-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-accent-orange transition-colors"
            />
          </div>

        </motion.div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedProject(project)}
              className="rounded-2xl card-contrast p-7 shadow-xl cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange">
                    <project.icon className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-mono font-bold uppercase rounded-full orange-badge">
                    {project.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white group-hover:text-accent-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{project.subtitle}</p>
                  <p className="text-zinc-300 text-sm leading-relaxed mt-3">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 text-[11px] font-mono text-zinc-300 rounded bg-dark-950 border border-dark-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-dark-700 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-accent-orange">
                <span>View Details & Highlights</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-dark-900 border border-dark-700 rounded-2xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-dark-950 text-zinc-400 hover:text-white hover:border-accent-orange border border-dark-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange flex-shrink-0">
                    <selectedProject.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                    <span className="text-xs text-accent-orange font-mono uppercase font-bold">{selectedProject.subtitle}</span>
                  </div>
                </div>

                <p className="text-zinc-300 text-sm leading-relaxed">
                  {selectedProject.fullDescription}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase font-bold text-white tracking-widest">Key Highlights</h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-accent-orange flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase font-bold text-white tracking-widest">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((t) => (
                      <span key={t} className="px-3 py-1 text-xs rounded bg-dark-950 text-accent-orange border border-dark-700 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center space-x-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-dark-950 hover:bg-dark-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 border border-dark-700 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Code</span>
                  </a>
                  <button
                    onClick={() => alert(`Demo preview for ${selectedProject.title}!`)}
                    className="flex-1 py-3 rounded-xl btn-orange font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Demo</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
