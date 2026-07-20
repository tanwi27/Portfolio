import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Trophy, Star, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  const achievements = [
    {
      title: "Hackathon Participation (2 Hackathons)",
      category: "Competition & Teamwork",
      date: "2025 - Present",
      description: "Participated in 2 hackathons, building rapid full-stack prototypes, collaborating under tight timelines, and presenting technical demos.",
      icon: Trophy,
      badge: "Hackathons",
      points: [
        "Collaborated with cross-functional developers under tight time constraints",
        "Built responsive frontend prototypes within 24-48 hour hackathon sprints",
        "Engaged in technical problem solving & live solution pitches"
      ]
    },
    {
      title: "Enthusiastic Learner Milestone",
      category: "Growth & Mindset",
      date: "Ongoing",
      description: "Continuously improving full-stack engineering skills, practicing data structure concepts, and building user-focused web apps.",
      icon: Star,
      badge: "Milestone",
      points: [
        "Mastering modern React, Node.js, and API architecture",
        "Integrating Generative AI LLM workflows into web applications",
        "Maintaining code quality, clean design systems, and git repositories"
      ]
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
            <Award className="w-4 h-4 text-accent-orange" />
            <span>Academic Foundations & Competitions</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl font-extrabold text-white">
            Education & <span className="text-accent-orange">Achievements</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-zinc-400 text-base sm:text-lg">
            Academic degree, hackathons, and growth milestones shaping my engineering path.
          </motion.p>
        </div>

        {/* Education Highlight Card */}
        <motion.div variants={itemVariants} className="mb-16 max-w-4xl mx-auto">
          <div className="rounded-2xl card-contrast p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              
              <div className="w-20 h-20 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange flex-shrink-0">
                <GraduationCap className="w-10 h-10" />
              </div>

              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full orange-badge text-xs font-mono font-bold uppercase">
                    1st Year Student
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-400 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-accent-orange" />
                    <span>2024 - 2028</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Bachelor of Technology (B.Tech)</h2>
                <p className="text-accent-orange font-bold text-base">Greater Noida Institute of Technology (GNIOT)</p>
                <p className="text-zinc-400 text-sm flex items-center space-x-1.5">
                  <MapPin className="w-4 h-4 text-accent-orange" />
                  <span>Greater Noida, Uttar Pradesh, India</span>
                </p>
                
                <p className="text-zinc-300 text-sm pt-2 leading-relaxed">
                  Building strong foundations in Computer Science, Data Structures, OOP in Java and Python, Full Stack Web Development, and software engineering practice.
                </p>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-extrabold text-white">Hackathons & Key Milestones</h3>
            <p className="text-xs text-zinc-400">Teamwork, competitions, and technical growth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((ach, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="rounded-2xl card-contrast p-7 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-dark-950 border border-dark-700 flex items-center justify-center text-accent-orange">
                      <ach.icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 text-xs font-mono font-bold uppercase rounded-full orange-badge">
                      {ach.badge}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-white">{ach.title}</h4>
                    <p className="text-xs text-accent-orange font-mono font-bold mt-0.5">{ach.category}</p>
                    <p className="text-zinc-300 text-sm leading-relaxed mt-3">{ach.description}</p>
                  </div>

                  <ul className="space-y-1.5 pt-2">
                    {ach.points.map((pt, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-zinc-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-orange flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
