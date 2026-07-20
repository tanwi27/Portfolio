import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Layers, Code, Sparkles, Layout } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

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

  const categories = ['All', 'Frontend & UI', 'Backend & Languages', 'Tools & AI'];

  const skillsData = [
    {
      name: 'HTML5',
      category: 'Frontend & UI',
      level: 90,
      description: 'Semantic markup, accessibility, modern web layout',
      image: '/html.png',
      badge: 'Markup Language',
    },
    {
      name: 'CSS3',
      category: 'Frontend & UI',
      level: 85,
      description: 'Flexbox, Grid, keyframe animations, responsive design',
      image: '/css-3.png',
      badge: 'Styling & Design',
    },
    {
      name: 'Java',
      category: 'Backend & Languages',
      level: 80,
      description: 'OOP concepts, data structures, backend logic',
      image: '/java.png',
      badge: 'Programming',
    },
    {
      name: 'Python',
      category: 'Backend & Languages',
      level: 85,
      description: 'Scripting, algorithm design, data structures',
      image: '/python.png',
      badge: 'Programming',
    },
    {
      name: 'Full Stack Web Development',
      category: 'Frontend & UI',
      level: 85,
      description: 'Building complete web applications end-to-end',
      image: '/mobile.png',
      badge: 'Full Stack',
    },
    {
      name: 'Python Developer',
      category: 'Backend & Languages',
      level: 80,
      description: 'Backend API integrations and automation scripts',
      image: '/pythondev.png',
      badge: 'Backend',
    },
    {
      name: 'React.js',
      category: 'Frontend & UI',
      level: 82,
      description: 'Component architecture, state, hooks, routing',
      icon: Code,
      badge: 'Frontend Library',
    },
    {
      name: 'Node.js & Express',
      category: 'Backend & Languages',
      level: 78,
      description: 'RESTful API creation, middleware, server routing',
      icon: Terminal,
      badge: 'Backend Runtime',
    },
    {
      name: 'Generative AI & LLMs',
      category: 'Tools & AI',
      level: 82,
      description: 'Prompt engineering, LLM integration into web apps',
      icon: Sparkles,
      badge: 'Gen AI',
    },
    {
      name: 'Tailwind CSS & Framer Motion',
      category: 'Frontend & UI',
      level: 88,
      description: 'Modern styling design system & UI animations',
      icon: Layout,
      badge: 'UI Motion',
    },
    {
      name: 'Git & GitHub',
      category: 'Tools & AI',
      level: 85,
      description: 'Version control, branch management, teamwork',
      icon: Layers,
      badge: 'DevOps & Tools',
    }
  ];

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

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
            <Cpu className="w-4 h-4 text-accent-orange" />
            <span>Technical Stack & Toolkit</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-extrabold text-white">
            Skills & <span className="text-accent-orange">Technologies</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-zinc-400 text-base sm:text-lg">
            Languages, frameworks, developer tools, and technologies I use to build modern digital products.
          </motion.p>
        </div>

        {/* Category Filters */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'btn-orange shadow-md'
                  : 'bg-dark-900 text-zinc-400 hover:text-white border border-dark-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="rounded-2xl card-contrast p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-xl bg-dark-950 border border-dark-700 p-2 flex items-center justify-center">
                    {skill.image ? (
                      <img src={skill.image} alt={skill.name} className="w-10 h-10 object-contain" />
                    ) : (
                      <skill.icon className="w-8 h-8 text-accent-orange" />
                    )}
                  </div>
                  <span className="px-3 py-1 text-[11px] font-mono font-bold uppercase rounded-full orange-badge">
                    {skill.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                  <p className="text-xs text-zinc-400 mt-1">{skill.description}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="pt-6 mt-4 border-t border-dark-700 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span className="text-zinc-400">Proficiency</span>
                  <span className="text-accent-orange">{skill.level}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-dark-950 overflow-hidden border border-dark-700 p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                    className="h-full rounded-full bg-accent-orange"
                  />
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.div>
  );
}
