import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import SectionHeader from "../SectionHeader";
import uokLogo from "../../assets/university-of-kelaniya-logo.png";
import mhcLogo from "../../assets/manipay-hindu-college-logo.png";

const educationItems = [
  {
    id:1,
    institution: "University of Kelaniya, Sri Lanka",
    program: "B.Sc. (Honours) in Software Engineering",
    status: "Undergraduate",
    period: "March 2026 – March 2030",
    details:
      "Relevant modules: Object-Oriented Programming, Database Management Systems, Data Structures and Algorithms, C Programming.",
    logo: uokLogo,
    highlight: true,
  },
  {
    id:2,
    institution: "J/Manipay Hindu College",
    program: "Secondary Education",
    status: "Alumni",
    period: "January 2015 – January 2024",
    logo: mhcLogo,
    highlight: false,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-10 md:py-14 px-5 sm:px-6 max-w-5xl mx-auto border-t border-slate-100"
    >
      <SectionHeader
        index="05"
        label="Education"
        title="Academic Background"
      />

      <div className="grid md:grid-cols-2 gap-4">
        {educationItems.map((edu, idx) => (
          
          <motion.div
            key={edu.institution}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className={`p-5 rounded-xl border flex flex-col justify-between gap-4 ${
              edu.highlight
                ? "border-accent/30 bg-accent/[0.03]"
                : "border-slate-200/80 bg-surface"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0 p-1.5">
                {edu.logo ? (
                  <img
                    src={edu.logo}
                    alt={`${edu.institution} logo`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <GraduationCap size={26} className="text-accent" />
                )}
              </div>

              <div>
                <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-accent mb-1">
                  {edu.status}
                </span>
                <h3 className="text-base sm:text-lg font-display font-bold text-dark leading-snug">
                  {edu.institution}
                </h3>
                <p className="text-sm text-muted mt-0.5">{edu.program}</p>
                {edu.details && (
                  <p className="text-xs text-muted/90 mt-2 leading-relaxed">
                    {edu.details}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/70 flex items-center gap-2 text-xs font-mono font-medium text-muted">
              <Calendar size={13} className="text-accent" />
              <span>{edu.period}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
