import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  Twitter,
  Linkedin,
  Mail,
  ArrowRight,
  MapPin,
  Sparkles,
  Download,
  Command,
  Terminal,
  Code2,
  Cpu,
  Zap,
  Award,
  Layers,
} from "lucide-react";
import profileImg from "../../assets/profile.jpg";

const topSkills = ["Web Development", "Automation", "Project Planning"];

const socials = [
  {
    label: "GitHub",
    icon: Github,
    href: "https://github.com/pranavan-dev",
  },
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/pranavandev/",
  },
  {
    label: "X (Twitter)",
    icon: Twitter,
    href: "https://x.com/PranavanT2004",
  },
  {
    label: "Email",
    icon: Mail,
    href: "mailto:pranavan.dev@gmail.com",
  },
];

const Hero = () => {
  return (
    <section className="relative bg-grid-pattern border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-24 pb-10 md:pt-28 md:pb-14 grid md:grid-cols-[1.45fr_0.95fr] gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="order-2 md:order-1"
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Open to Opportunities
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-muted text-xs font-medium">
              <MapPin size={12} className="text-accent" />
              Jaffna, Sri Lanka
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-display font-extrabold text-dark leading-[1.12] mb-3">
            Pranavan Sanmugananthan
          </h1>

          <p className="text-base sm:text-lg font-display font-semibold text-accent mb-4">
            Software Engineering Undergraduate{" "}
            <span className="text-slate-300 mx-1">|</span> Aspiring AI Engineer
          </p>

          <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed mb-5">
            Building practical full-stack web applications, enterprise finance &amp;
            POS systems, and workflow automation, while actively exploring
            Artificial Intelligence and Machine Learning.
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted/80 mr-1 inline-flex items-center gap-1">
              <Award size={15} className="text-accent" /> Top Skills:
            </span>
            {topSkills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-dark"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <a
              href="#projects"
              className="px-4 py-2.5 rounded-lg bg-dark text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-accent transition-colors"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href="/Pranavan_Sanmugananthan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Pranavan_Sanmugananthan_CV.pdf"
              className="px-4 py-2.5 rounded-lg border border-accent/40 bg-accent/5 text-accent text-sm font-semibold inline-flex items-center gap-2 hover:bg-accent hover:text-white transition-colors"
            >
              <Download size={15} />
              Download CV
            </a>
            <a
              href="#contact"
              className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-dark text-sm font-semibold hover:border-dark transition-colors"
            >
              Get in Touch
            </a>
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                title={label}
                className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-1 md:order-2 flex justify-center md:justify-end"
        >
          <div className="relative flex flex-col items-center">
            <div className="relative">
              <div className="absolute -inset-2 rounded-full bg-accent/15 blur-xl" />
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-full p-1 bg-gradient-to-tr from-accent via-accent-bright to-accent/40 shadow-md">
                <div className="w-full h-full rounded-full p-1 bg-white overflow-hidden">
                  <img
                    src={profileImg}
                    alt="Pranavan Sanmugananthan"
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-sm flex items-center gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold leading-tight">
                  B.Sc. (Honours) SE
                </p>
                <p className="text-xs font-semibold text-dark leading-tight">
                  University of Kelaniya
                </p>
              </div>
              <span className="text-[11px] font-mono font-medium text-muted bg-slate-100 px-2.5 py-0.5 rounded-full">
                2026–2030
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
