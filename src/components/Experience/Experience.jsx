import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Monitor, Building2 } from "lucide-react";
import SectionHeader from "../SectionHeader";

const systems = [
  {
    name: "Finance Management System",
    icon: Building2,
    stack: ["Laravel", "Livewire", "PHP", "jQuery", "MySQL", "MVC"],
    groups: [
      {
        heading: "Salary & Payroll Management",
        items: [
          "Implemented daily and late-based salary calculation logic.",
          "Built PDF salary slip generation and Excel export functionalities.",
          "Implemented salary credit confirmation notifications sent directly to employees' mobile phones.",
        ],
      },
      {
        heading: "Loans, Reporting & Workflows",
        items: [
          "Contributed to Disbursed Loan and Bad Debt Loan management modules.",
          "Developed Rejected Loan, Employee-wise Overcontract, and Expense Reports.",
          "Built Leave Management (creation, submission, approval) and Expense Management workflows alongside ongoing system enhancements.",
        ],
      },
    ],
  },
  {
    name: "Supermarket Point of Sale (POS) System",
    icon: Monitor,
    stack: ["C#", "MySQL", "MVC", "Desktop App"],
    groups: [
      {
        heading: "Database & Business Logic",
        items: [
          "Developed and maintained the desktop POS application following the MVC architectural pattern.",
          "Worked with MySQL Stored Procedures, Views, and Triggers to handle database operations and business logic.",
        ],
      },
      {
        heading: "Billing, Printing & Data Export",
        items: [
          "Implemented and maintained POS billing and receipt/bill printing workflows.",
          "Developed Excel export functionality for system data and contributed to core desktop features.",
        ],
      },
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-10 md:py-14 px-5 sm:px-6 max-w-5xl mx-auto border-t border-slate-100"
    >
      <SectionHeader
        index="03"
        label="Experience"
        title="Work Experience"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 md:p-7 shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-dark text-white shrink-0">
              <Briefcase size={20} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-display font-extrabold text-dark">
                Software Intern
              </h3>
              <p className="text-sm font-semibold text-accent">MyDynamica</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-slate-200/80 font-mono font-medium text-dark">
              <Calendar size={13} className="text-accent" />
              Sep 2025 – Feb 2026 (6 mos)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-slate-200/80 font-medium">
              <MapPin size={13} className="text-accent" />
              Jaffna District, Northern Province, Sri Lanka
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {systems.map((sys) => {
            const SysIcon = sys.icon;
            return (
              <div
                key={sys.name}
                className="rounded-xl bg-surface border border-slate-200/80 p-4 sm:p-5 flex flex-col"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
                    <SysIcon size={17} />
                  </div>
                  <h4 className="text-base font-display font-bold text-dark">
                    {sys.name}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {sys.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-mono font-medium text-dark/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-3.5 text-xs sm:text-sm text-muted">
                  {sys.groups.map((group) => (
                    <div key={group.heading}>
                      <p className="text-xs font-display font-bold text-dark uppercase tracking-wide mb-1.5">
                        {group.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {group.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
