"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Code2,
  Database,
  Layers,
  Cpu,
  BarChart3,
  GitBranch,
  Terminal,
  Globe,
  MessageSquareCode,
  TrendingUp,
  Layout,
  Filter,
  PieChart,
  Binary,
  FileCode
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  MessageSquareCode: <MessageSquareCode className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Code2: <Code2 className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  FileCode: <FileCode className="w-5 h-5" />,
  Layout: <Layout className="w-5 h-5" />,
  Binary: <Binary className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  Filter: <Filter className="w-5 h-5" />,
  PieChart: <PieChart className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Globe: <Globe className="w-5 h-5" />,
  GitBranch: <GitBranch className="w-5 h-5" />,
  Terminal: <Terminal className="w-5 h-5" />
};

export function SkillsSection() {
  const { categories } = portfolioConfig.skills;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categoryNames = ["All", ...categories.map((cat) => cat.name)];

  const displayedCategories =
    activeCategory === "All"
      ? categories
      : categories.filter((cat) => cat.name === activeCategory);

  return (
    <section id="skills" className="py-20 relative bg-slate-50/50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider"
          >
            <Cpu className="w-3.5 h-3.5" /> Technical Expertise
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            Skills, Frameworks & <span className="gradient-text">Tools</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-base"
          >
            Comprehensive proficiency in Machine Learning, Natural Language Processing, Data Analytics, and Web Development.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categoryNames.map((catName) => (
            <button
              key={catName}
              onClick={() => setActiveCategory(catName)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === catName
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {catName}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedCategories.map((category, catIdx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 shadow-md border border-slate-200/60 dark:border-slate-800/80"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-200/60 dark:border-slate-800/60">
                <span className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  {category.name === "ML & AI" && <Brain className="w-5 h-5" />}
                  {category.name === "Languages & Core" && <Code2 className="w-5 h-5" />}
                  {category.name === "Data Analytics & BI" && <BarChart3 className="w-5 h-5" />}
                  {category.name === "Tools & Frameworks" && <Layers className="w-5 h-5" />}
                </span>
                {category.name}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-medium">
                      <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                        <span className="text-blue-500">
                          {iconMap[skill.icon] || <Code2 className="w-4 h-4" />}
                        </span>
                        <span>{skill.name}</span>
                      </div>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Animated Meter */}
                    <div className="h-2 w-full bg-slate-200/80 dark:bg-slate-800/80 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
