import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, FolderGit2, Rocket, ExternalLink, Terminal, Cpu, Mail, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  const stats = [
    { number: '1st Year', label: 'B.Tech Student', sub: 'GNIOT Greater Noida' },
    { number: '2+', label: 'Hackathons Participated', sub: 'Rapid Prototyping' },
    { number: 'Full Stack', label: 'Web Dev & Gen AI', sub: 'React & Node Stack' },
    { number: 'Jharkhand', label: 'Hometown', sub: 'India' },
  ];

  const marqueeSkills = [
    'React.js', 'Node.js', 'Express', 'Generative AI', 'Python', 'Java', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3', 'REST APIs', 'Git & GitHub'
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen pt-28 pb-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Hero Banner */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-dark-900 border border-dark-700 text-accent-orange text-xs font-mono font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent-orange animate-ping" />
                <span>Full Stack Web Developer & Gen AI Enthusiast</span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Crafting modern web apps with <span className="text-accent-orange underline decoration-accent-orange/40 underline-offset-8">passion & purpose</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                Hi, I'm <span className="text-white font-bold">Tanwi Gupta</span>. A 1st year B.Tech CS student at <span className="text-white font-bold">GNIOT</span>, Greater Noida. I build scalable full-stack web applications and leverage Generative AI tools to construct exceptional digital experiences.
              </motion.p>

              {/* Action Buttons */}
              <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/projects"
                  className="px-7 py-3.5 rounded-full btn-orange font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-accent-orange/25"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                
                <Link
                  to="/contact"
                  className="px-7 py-3.5 rounded-full bg-dark-900 hover:bg-dark-800 text-white border border-dark-700 font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all hover:border-accent-orange"
                >
                  <Mail className="w-4 h-4 text-accent-orange" />
                  <span>Contact Me</span>
                </Link>
              </motion.div>

              {/* Human-Made Trust Badges */}
              <motion.div variants={itemVariants} className="pt-6 border-t border-dark-700/80 flex flex-wrap justify-center lg:justify-start gap-6 text-xs text-zinc-400 font-mono">
                <div className="flex items-center space-x-2">
                  <span className="text-accent-orange font-bold">●</span>
                  <span>GNIOT Student</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-accent-orange font-bold">●</span>
                  <span>Jharkhand Roots</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-accent-orange font-bold">●</span>
                  <span>Open for Opportunities</span>
                </div>
              </motion.div>

            </div>

            {/* Right Hero Profile Box */}
            <motion.div variants={itemVariants} className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm w-full">
                
                {/* Sharp Orange Accent Frame */}
                <div className="absolute -inset-2 rounded-3xl bg-accent-orange/20 border border-accent-orange/40 -rotate-2 group-hover:rotate-0 transition-transform duration-300" />

                <div className="relative rounded-2xl bg-dark-900 border border-dark-700 p-4 shadow-2xl overflow-hidden">
                  <div className="relative rounded-xl overflow-hidden aspect-square bg-dark-950">
                    <img
                      src="/tanwi.jpg"
                      alt="Tanwi Gupta"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/pic.jpeg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-dark-900/90 border border-dark-700 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white">Tanwi Gupta</h4>
                        <p className="text-[10px] text-zinc-400">Full Stack Developer</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-accent-orange/20 text-accent-orange border border-accent-orange/40 text-[10px] font-bold uppercase tracking-wider">
                        Available
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>
        </section>

        {/* Ticker Marquee Strip */}
        <section className="my-10 py-4 bg-dark-900 border-y border-dark-700 overflow-hidden relative">
          <div className="flex space-x-8 whitespace-nowrap animate-marquee">
            {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
              <div key={idx} className="flex items-center space-x-3 text-xs font-bold uppercase tracking-widest text-zinc-300">
                <span className="text-accent-orange">✦</span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Grid */}
        <section className="my-16">
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-2xl bg-dark-900 border border-dark-700 shadow-xl"
          >
            {stats.map((st, i) => (
              <div key={i} className="text-center p-3 border-r last:border-r-0 border-dark-700/80">
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{st.number}</p>
                <p className="text-xs font-extrabold uppercase tracking-wider text-accent-orange mt-1">{st.label}</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">{st.sub}</p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Featured Projects Highlight */}
        <section className="my-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-dark-700 pb-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent-orange">Selected Work</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Featured Projects</h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-white hover:text-accent-orange transition-colors mt-4 md:mt-0"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4 text-accent-orange" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Card 1: Budget Buddy */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="rounded-2xl card-contrast p-8 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange">
                    <FolderGit2 className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded-full orange-badge">
                    Full Stack
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-accent-orange transition-colors">
                    Budget Buddy
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">Personal Finance & Budget Tracker</p>
                  <p className="text-zinc-300 text-sm leading-relaxed mt-3">
                    A comprehensive personal finance management web application designed to help users track expenses, set budget caps, and analyze daily spending habits.
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-zinc-400 pt-2">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange flex-shrink-0" />
                    <span>Dynamic expense logging & category filtering</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange flex-shrink-0" />
                    <span>Visual breakdown charts & budget goal warnings</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-dark-700 flex items-center justify-between">
                <div className="flex space-x-2 text-xs font-mono text-zinc-400">
                  <span>React</span> • <span>Node.js</span> • <span>Tailwind</span>
                </div>
                <Link to="/projects" className="p-2 rounded-xl bg-dark-950 text-accent-orange hover:bg-accent-orange hover:text-white transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Card 2: Roll the Dice */}
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="rounded-2xl card-contrast p-8 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded-full orange-badge">
                    Game UI
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-accent-orange transition-colors">
                    Roll the Dice Game
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">Interactive Logic & Turn Web Game</p>
                  <p className="text-zinc-300 text-sm leading-relaxed mt-3">
                    An interactive web game focused on logic building and frontend basics. Features turn switching, score keeping, and responsive UI design.
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-zinc-400 pt-2">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange flex-shrink-0" />
                    <span>Real-time score calculation and state triggers</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange flex-shrink-0" />
                    <span>Smooth dice rolling animations & winner alerts</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-dark-700 flex items-center justify-between">
                <div className="flex space-x-2 text-xs font-mono text-zinc-400">
                  <span>JavaScript</span> • <span>HTML5</span> • <span>CSS3</span>
                </div>
                <Link to="/projects" className="p-2 rounded-xl bg-dark-950 text-accent-orange hover:bg-accent-orange hover:text-white transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

          </div>
        </section>

      </div>
    </motion.div>
  );
}
