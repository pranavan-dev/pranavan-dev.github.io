import React from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Database, Wrench } from "lucide-react";
import SectionHeader from "../SectionHeader";

const categories = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Java", "Python", "C", "C#", "JavaScript (ES6+)", "PHP", "SQL"],
  },
  {
    title: "Frameworks",
    icon: Layers,
    skills: [
      "Laravel",
      "Livewire",
      "React.js",
      "Java Swing",
      "ASP.NET MVC",
      ".NET Framework",
      "Filament",
      "jQuery",
      "Tailwind CSS",
      "Bootstrap",
      "WordPress",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "MariaDB", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      "Git & GitHub",
      "Docker",
      "Figma",
      "Postman",
      "VS Code",
      "Visual Studio",
      "IntelliJ IDEA",
      "Automation",
      "Project Planning",
    ],
  },
];

const primarySkills = ["Laravel", "Livewire", "PHP", "MySQL", "C#", "React.js"];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-10 md:py-14 px-5 sm:px-6 max-w-5xl mx-auto border-t border-slate-100"
    >
      <SectionHeader
        index="02"
        label="Skills"
        title="Technical Stack"
        subtitle="Core languages, frameworks, databases, and engineering tools used across production web and desktop applications."
      />

      <div className="flex flex-wrap items-center gap-2 mb-4 text-xs">
        <span className="font-semibold text-dark">Primary:</span>
        {primarySkills.map((skill) => (
          <span key={skill} className="px-2.5 py-1 rounded-md bg-accent/10 text-accent font-semibold">{skill}</span>
        ))}
        <span className="text-muted ml-1">Other listed skills are familiar tools and technologies.</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-5 rounded-xl border border-slate-200/80 bg-surface flex flex-col"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <Icon size={17} />
                </div>
                <h3 className="text-sm font-display font-bold text-dark uppercase tracking-wide">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-white border border-slate-200/90 text-xs font-medium text-dark/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
