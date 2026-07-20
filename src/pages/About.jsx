import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin, Sparkles, Code2, Rocket, Compass, CheckCircle2 } from 'lucide-react';

export default function About() {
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

  const keypoints = [
    {
      title: "1st Year B.Tech Student",
      subtitle: "GNIOT Greater Noida",
      description: "Pursuing Bachelor of Technology in Computer Science, building strong core foundations in programming and web architecture.",
      icon: GraduationCap,
    },
    {
      title: "Originally from Jharkhand",
      subtitle: "Hometown Roots",
      description: "Rooted in Jharkhand with a passion for problem-solving, dedication, and lifelong learning.",
      icon: MapPin,
    },
    {
      title: "Full Stack & Gen AI Focus",
      subtitle: "Modern Web Engineering",
      description: "Actively mastering Full Stack Web Development combined with Generative AI workflows.",
      icon: Sparkles,
    },
    {
      title: "Scalable Web Applications",
      subtitle: "User Experience First",
      description: "Dedicated to designing fast, responsive, and intuitive digital interfaces with solid backend logic.",
      icon: Code2,
    },
    {
      title: "Collaborative Mindset",
      subtitle: "Hackathons & Projects",
      description: "Enthusiastic about hackathons, team coding, peer reviews, and creative problem solving.",
      icon: Rocket,
    },
    {
      title: "Emerging Tech Explorer",
      subtitle: "Always Learning",
      description: "Constantly testing new developer tools, frameworks, and UI components to craft impactful software.",
      icon: Compass,
    }
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen pt-28 pb-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-dark-900 border border-dark-700 text-accent-orange text-xs font-mono font-semibold uppercase tracking-wider">
            <User className="w-4 h-4 text-accent-orange" />
            <span>Personal Profile & Journey</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-extrabold text-white">
            About <span className="text-accent-orange">Me</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-zinc-400 text-base sm:text-lg">
            Discover my background, academic foundation, technical passions, and what drives my work.
          </motion.p>
        </div>

        {/* Profile Card */}
        <motion.div variants={itemVariants} className="mb-16">
          <div className="rounded-2xl card-contrast p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              <div className="md:col-span-4 flex justify-center">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56">
                  <div className="absolute -inset-1.5 rounded-2xl bg-accent-orange/30 border border-accent-orange/50 -rotate-2" />
                  <img
                    src="/tanwi.jpg"
                    alt="Tanwi Gupta"
                    className="relative w-full h-full object-cover rounded-xl border border-dark-700 shadow-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/pic.jpeg";
                    }}
                  />
                </div>
              </div>

              <div className="md:col-span-8 space-y-4 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Hi, I'm <span className="text-accent-orange">Tanwi Gupta</span>
                </h2>
                <p className="text-zinc-300 text-base leading-relaxed">
                  I am a 1st year B.Tech student studying at <span className="text-white font-bold">Greater Noida Institute of Technology (GNIOT)</span>. Hailing from Jharkhand, India, I bring curiosity, strong technical discipline, and enthusiasm to full-stack web engineering.
                </p>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  My focus is on mastering <span className="text-white font-semibold">Full Stack Web Development</span> with <span className="text-accent-orange font-semibold">Generative AI integration</span>. I enjoy translating complex logic into intuitive digital experiences.
                </p>
                
                <div className="pt-3 flex flex-wrap justify-center md:justify-start gap-3 text-xs font-mono">
                  <span className="px-3.5 py-1.5 rounded-lg bg-dark-950 border border-dark-700 text-zinc-300 flex items-center space-x-1.5">
                    <GraduationCap className="w-4 h-4 text-accent-orange" />
                    <span>GNIOT Greater Noida</span>
                  </span>
                  <span className="px-3.5 py-1.5 rounded-lg bg-dark-950 border border-dark-700 text-zinc-300 flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-accent-orange" />
                    <span>Jharkhand, India</span>
                  </span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* 6 Key Highlights */}
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-extrabold text-white">Core Highlights</h3>
            <p className="text-xs text-zinc-400">Pillars defining my developer journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keypoints.map((kp, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="rounded-2xl card-contrast p-6 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange">
                      <kp.icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-mono font-bold uppercase rounded-full orange-badge">
                      {kp.subtitle}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white">{kp.title}</h4>
                  <p className="text-zinc-300 text-sm leading-relaxed">{kp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
