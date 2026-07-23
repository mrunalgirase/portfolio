"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, MapPin, BookOpen, Target, Sparkles, CheckCircle2 } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

export function AboutSection() {
  const { personal, education } = portfolioConfig;

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" /> About Me
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Engineering <span className="gradient-text">Intelligent AI Solutions</span> & Data Pipelines
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed"
          >
            {personal.summary}
          </motion.p>
        </div>

        {/* Grid Layout: Main Info & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Quick Achievements & Core Strengths */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 shadow-md border border-slate-200/60 dark:border-slate-800/80">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" />
                Professional Summary & Focus Areas
              </h3>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                {personal.bio}
              </p>

              {/* Key Competency Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "Machine Learning & Predictive Modeling",
                  "NLP & Conversational AI Chatbots",
                  "Data Cleaning & Feature Engineering",
                  "Full-Stack Web App Development",
                  "Interactive BI Dashboarding",
                  "SQL & PL/SQL Database Design"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Location Badge */}
              <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>{personal.location}</span>
                </div>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Open to Onsite & Remote Opportunities
                </span>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {personal.stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-card p-4 rounded-2xl text-center space-y-1 hover:border-blue-500/50 transition-colors"
                >
                  <span className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                    {stat.value}
                  </span>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 shadow-md border border-slate-200/60 dark:border-slate-800/80 relative overflow-hidden">
              {/* Background Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Education
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {education.period}
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-blue-600 text-white shadow-md shadow-blue-500/20">
                  CGPA {education.cgpa}
                </span>
              </div>

              <div>
                <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                  {education.degree}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {education.institution}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  {education.location}
                </p>
              </div>

              {/* Coursework Pills */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Key Coursework
                </h5>

                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Academic Distinction Badge */}
              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs flex items-center gap-2.5">
                <Award className="w-5 h-5 flex-shrink-0 text-amber-500" />
                <span>
                  Consistently maintained academic excellence with a <strong>9.3 CGPA</strong> in B.E. AI & Data Science.
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
