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
    stack: ["Laravel", "Livewire", "PHP", "jQuery", "MySQL", "MVC"],
    preview: "finance",
  },
  {
    title: "Supermarket Point of Sale (POS)",
    category: "Desktop Application · MyDynamica",
    icon: Monitor,
    description:
      "Retail checkout and billing desktop application following MVC architecture, powered by MySQL Stored Procedures, Views, and Triggers with receipt printing and Excel data export.",
    stack: ["C#", "MySQL", "MVC", "Stored Procedures"],
    preview: "pos",
  },
  {
    title: "Library Management System",
    category: "Desktop Application · Academic Project",
    icon: BookOpen,
    description:
      "Desktop application with dashboard navigation and dedicated interfaces for book, member, and borrowing management using interactive tables and event-driven MVC architecture.",
    stack: ["Java", "Java Swing", "MVC", "Git", "GitHub"],
    preview: "library",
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
    preview: "portfolio",
  },
];

const previewContent = {
  finance: { title: "PAYROLL OVERVIEW", metric: "Monthly payroll", value: "Salary slips · PDF", bars: [42, 68, 52, 86, 63, 92] },
  pos: { title: "CHECKOUT · REGISTER 01", metric: "Current sale", value: "Receipt · Inventory", bars: [70, 45, 80, 55, 90, 62] },
  library: { title: "LIBRARY DASHBOARD", metric: "Borrowing records", value: "Books · Members · Loans", bars: [56, 76, 48, 84, 66, 95] },
  portfolio: { title: "DEVELOPER PORTFOLIO", metric: "Featured work", value: "Projects · Skills · Experience", bars: [82, 61, 94, 58, 77, 69] },
};

function ProjectPreview({ type, title }) {
  const visual = previewContent[type];
  return (
    <div role="img" aria-label={`${title} interface preview illustration`} className="h-36 rounded-lg border border-slate-200 bg-slate-50 p-3 overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="text-[9px] font-mono font-bold tracking-widest text-accent">{visual.title}</span>
        <span className="flex gap-1"><i className="w-1.5 h-1.5 rounded-full bg-emerald-400"/><i className="w-1.5 h-1.5 rounded-full bg-slate-300"/></span>
      </div>
      <div className="flex gap-2 mt-2 h-[82px]">
        <div className="flex-1 rounded bg-white border border-slate-100 p-2">
          <p className="text-[9px] text-muted">{visual.metric}</p><p className="text-[10px] font-semibold text-dark mt-1">{visual.value}</p>
          <div className="flex items-end gap-1 h-7 mt-1">{visual.bars.map((height, i) => <span key={i} className="flex-1 rounded-t-sm bg-accent/70" style={{ height: `${height}%` }}/>)}</div>
        </div>
        <div className="w-1/3 rounded bg-white border border-slate-100 p-2 space-y-2"><div className="h-1.5 w-3/4 rounded bg-slate-200"/><div className="h-1.5 w-full rounded bg-accent/20"/><div className="h-1.5 w-2/3 rounded bg-slate-200"/><div className="h-4 rounded bg-accent/10"/></div>
      </div>
    </div>
  );
}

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
                <div className="mb-4"><ProjectPreview type={project.preview} title={project.title} /></div>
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
