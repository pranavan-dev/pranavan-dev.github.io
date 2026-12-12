import React from "react";
import { motion } from "framer-motion";
import { Building2, Monitor, BookOpen, Globe, ExternalLink } from "lucide-react";
import SectionHeader from "../SectionHeader";

const projects = [
  {
    title: "Finance Management System",
    category: "Enterprise Web App · MyDynamica",
    icon: Building2,
    description:
      "Full-stack MVC finance platform featuring daily and late-based salary calculation, PDF salary slips, Excel exports, mobile credit alerts, loan management, leave/expense approvals, and analytical reports.",
    stack: ["Laravel", "Livewire", "PHP", "jQuery", "MySQL", "MVC","MySql"],
  },
  {
    title: "Supermarket Point of Sale (POS)",
    category: "Desktop Application · MyDynamica",
    icon: Monitor,
    description:
      "Retail checkout and billing desktop application following MVC architecture, powered by MySQL Stored Procedures, Views, and Triggers with receipt printing and Excel data export.",
    stack: ["C#", "MySQL", "MVC", "Stored Procedures"],
  },
  {
    title: "Library Management System",
    category: "Desktop Application · Academic Project",
    icon: BookOpen,
    description:
      "Desktop application with dashboard navigation and dedicated interfaces for book, member, and borrowing management using interactive tables and event-driven MVC architecture.",
    stack: ["Java", "Java Swing", "MVC", "Git", "GitHub"],
  },
  {
    title: "Personal Developer Portfolio",
    category: "Web Application · Open Source",
    icon: Globe,
    description:
      "Responsive personal portfolio built to present software engineering experience, technical stack, featured systems, and academic background with clean modern typography.",
    stack: ["React.js", "Tailwind CSS", "Framer Motion", "Vite"],
    link: "https://github.com/pranavan-dev/pranavan-dev.github.io",
    linkLabel: "Source Code",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-10 md:py-14 px-5 sm:px-6 max-w-5xl mx-auto border-t border-slate-100"
    >
      <SectionHeader
        index="01"
        label="Projects"
        title="Featured Projects"
        subtitle="Production systems, academic software, and web applications I have engineered."
      />

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((project, idx) => {
          const Icon = project.icon;
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-5 rounded-xl border border-slate-200/80 bg-surface flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0">
                    <Icon size={18} />
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-accent hover:underline"
                    >
                      {project.linkLabel}
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-accent mb-1">
                  {project.category}
                </p>
                <h3 className="text-base font-display font-bold text-dark mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/70">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-mono font-medium text-dark/80"
                  >
                    {tech}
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

export default Projects;
