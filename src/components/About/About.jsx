import React from "react";
import { motion } from "framer-motion";
import { Cpu, Target, Layers, ZapIcon, Blocks, GitFork, LayoutGrid } from "lucide-react";
import SectionHeader from "../SectionHeader";

const highlights = [
  {
    icon: Layers,
    title: "Engineering & Architecture",
    desc: "Full-stack web and desktop systems built with Laravel, Livewire, React, C#, and MySQL under clean MVC architecture.",
  },
  {
    icon: Cpu,
    title: "Automation & AI Exploration",
    desc: "Actively exploring Artificial Intelligence, Machine Learning, and workflow automation toward becoming an AI Engineer.",
  },
  {
    icon: Target,
    title: "Continuous Growth",
    desc: "Driven by self-learning, practical problem-solving, project planning, and staying curious about emerging technologies.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-10 md:py-14 px-5 sm:px-6 max-w-5xl mx-auto"
    >
      <SectionHeader
        index="04"
        label="About"
        title="Who I Am"
      />

      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6 md:gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="space-y-4 text-sm sm:text-base text-muted leading-relaxed"
        >
          <p className="text-base sm:text-lg text-dark/90 font-medium leading-relaxed">
            I am a{" "}
            <span className="text-accent font-semibold">
              Software Engineering undergraduate
            </span>{" "}
            at the{" "}
            <span className="text-dark font-semibold">
              University of Kelaniya, Sri Lanka
            </span>
            , with hands-on industry experience as a Software Intern at{" "}
            <span className="text-accent font-semibold">MyDynamica</span>{" "}
            building practical web and desktop software solutions.
          </p>
          <p>
            I enjoy turning complex business requirements into reliable
            software spanning full-stack web development, payroll &amp; loan
            workflows, POS systems, and database engineering. My key areas of
            interest include{" "}
            <span className="text-dark font-medium">
              Web Development, Automation, Backend Systems, and UI/UX Design
            </span>
            .
          </p>
          <p>
            Beyond traditional software development, I am deeply interested in{" "}
            <span className="text-dark font-medium">
              Artificial Intelligence and Machine Learning
            </span>
            . I am actively expanding my knowledge in AI-related technologies
            and working toward my long-term goal of becoming an{" "}
            <span className="text-accent font-semibold">AI Engineer</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="grid gap-3"
        >
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-4 rounded-xl bg-surface border border-slate-200/80 flex gap-3.5 items-start"
            >
              <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="text-sm font-display font-bold text-dark mb-1">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
