import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  ExternalLink,
  MapPin,
  Phone,
  Copy,
  Check,
  Instagram,
  Facebook,
} from "lucide-react";

const links = [
  {
    label: "Email",
    value: "pranavan.dev@gmail.com",
    href: "mailto:pranavan.dev@gmail.com",
    icon: Mail,
    copyable: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/pranavandev",
    href: "https://www.linkedin.com/in/pranavandev/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/pranavan-dev",
    href: "https://github.com/pranavan-dev",
    icon: Github,
  },
  {
    label: "X (Twitter)",
    value: "@pranavan_dev",
    href: "https://x.com/pranavan_dev",
    icon: Twitter,
  },
  {
    label : "Instagram",
    value: "pranavan_dev",
    href:"https://www.instagra  m.com/pranavan_dev/",
    icon: Instagram,
  },
  {
    label : "Facebook",
    value:"pranavandev",
    href:"https://m.facebook.com/pranavandev/",
    icon:Facebook,
  },
];

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("pranavan.dev@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="py-10 md:py-12 px-5 sm:px-6 max-w-5xl mx-auto border-t border-slate-100"
    >
      <div className="rounded-2xl bg-dark text-white p-6 sm:p-8 grid lg:grid-cols-[1fr_1.3fr] gap-6 md:gap-8 items-center">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-accent-bright">
            06 / Contact
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold mt-2 mb-2.5">
            Let&apos;s Connect
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-md">
            Open to software engineering internships, full-stack development
            projects, automation work, and AI/ML collaborations.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-accent-bright" />
              Jaffna District, Northern Province, Sri Lanka
            </span>
            <a
              href="tel:+94762595385"
              className="inline-flex items-center gap-1.5 hover:text-accent-bright transition-colors"
            >
              <Phone size={14} className="text-accent-bright" />
              +94 76 259 5385
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {links.map(({ label, value, href, icon: Icon, copyable }) => (
            <div
              key={label}
              className="rounded-xl bg-white/5 border border-white/10 p-3.5 hover:border-accent-bright/50 transition-colors flex items-center justify-between gap-2"
            >
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  href.startsWith("mailto:") ? undefined : "noopener noreferrer"
                }
                className="min-w-0 flex-1"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-accent-bright mb-0.5">
                  <Icon size={12} />
                  <span>{label}</span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-white truncate flex items-center gap-1">
                  <span className="truncate">{value}</span>
                  <ExternalLink size={12} className="text-slate-400 shrink-0" />
                </div>
              </a>

              {copyable && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 shrink-0 transition-colors"
                >
                  {copied ? (
                    <Check size={14} className="text-accent-bright" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted font-mono">
        <div>© {new Date().getFullYear()} Pranavan Sanmugananthan.</div>
        <div>Software Engineering · Aspiring AI Engineer</div>
      </div>
    </footer>
  );
};

export default Footer;
