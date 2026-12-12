# Profile enhancer tasks

Concrete improvements for this portfolio, based on the current site (hero, projects, skills, experience, about, education, and contact). Items are ordered by how much they change a recruiter’s first impression.

## Done in this pass

- [x] **Mobile hero order.** On small screens the portrait sat under the bio, buttons, and social links. It now appears first, then the name, role, skills, and actions. Desktop stays text on the left and photo on the right.

## High impact

- [ ] **Show the work, not only describe it.** Finance, POS, and Library cards have no screenshot, demo, or repo. Add one image (or a short GIF) per project, and a GitHub or live link wherever you can share the code. The portfolio card is the only one with a link today.
- [ ] **Add one AI or automation project.** The headline says “Aspiring AI Engineer,” but every featured project is traditional software. A small, real project (classifier, chatbot, automation script, or notebook with a clear result) makes that claim believable.
- [ ] **Match navigation to the page.** The page order is Projects → Skills → Experience → About → Education. The nav is About → Skills → Experience → Projects → Education. Pick one order and use it in both places so people are not jumping backward.
- [ ] **Fix broken or conflicting links.**
  - Instagram href is `https://www.instagra  m.com/pranavan_dev/` (a space in the domain), so the link does not open.
  - X is `https://x.com/PranavanT2004` in the hero and `https://x.com/pranavan_dev` (shown as `@pranavan_dev`) in the footer. Use one account everywhere.
- [ ] **Tighten the hero sentence.** “workflow automation-while actively exploring” needs a space or an em dash before “while.” Also “B.Sc. (Honours)  SE” has a double space.
- [ ] **Remove the duplicate skill chip.** Finance Management lists both `MySQL` and `MySql`.

## Content that helps you get hired

- [ ] **Lead with outcomes.** Experience bullets describe features. Add one measurable line per system where you can (users, records, time saved, modules shipped). Example shape: “Salary slips for N employees, including late-based calculation and PDF export.”
- [ ] **Separate what you use daily from what you have touched.** The skills grid lists Java, Python, C, C#, PHP, Laravel, React, ASP.NET, Filament, WordPress, five databases, and more at the same visual weight. Mark a short “primary” set (the stack from MyDynamica plus React) and a “familiar” set.
- [ ] **Move About earlier, or fold a two-line version into the hero.** Recruiters currently meet projects before they meet you. A short “intern at MyDynamica, SE undergrad at Kelaniya” line is already partly in the hero badge; the longer story can stay, but it should not be section 04 if you want people to read it.
- [ ] **Name the degree the same way everywhere.** Hero badge says “B.Sc. (Honours) SE,” education says “B.Sc. (Honours) in Software Engineering,” the role line says “Software Engineering Undergraduate.” Pick one public form.
- [ ] **Page title and share card.** The tab title is only “Pranavan.” Use the full name and role. Add Open Graph title, description, and the portrait so LinkedIn and WhatsApp previews look intentional.
- [ ] **Contact without a form is fine; make the next step obvious.** “Get in Touch” jumps to the footer. A one-line note (“Email is the fastest way”) plus a working mailto is enough. Confirm you want the phone number public on the page.

## Polish

- [ ] **Hero actions on a narrow phone.** Three full buttons (View Projects, Download CV, Get in Touch) wrap into a tall stack. Keep the two primary actions on one row and let “Get in Touch” sit with the social icons, or make the primary button full width and the other two secondary.
- [ ] **Drop unused hero icons.** `Sparkles`, `Command`, `Terminal`, `Code2`, `Cpu`, `Zap`, and `Layers` are imported in `Hero.jsx` and never used.
- [ ] **Section numbers.** About is 04, Education is 05, Contact says 06, while the visible page starts at Projects 01. If you reorder sections, renumber so the sequence matches the scroll.
- [ ] **Accessibility pass.** Portrait alt text is good. Confirm every icon-only control keeps its `aria-label` (nav toggle and copy-email already do). Check color contrast of the muted body text on the grid background.
- [ ] **Favicon and CV filename.** Confirm `favicon.svg` and `/Pranavan_Sanmugananthan_CV.pdf` both exist in the deployed site, and that the PDF opens on mobile (some browsers ignore the `download` attribute for cross-origin or missing files).

## Suggested order of work

1. Fix the Instagram URL, the X handle mismatch, the MySQL duplicate, and the hero punctuation.
2. Add project screenshots and at least one public repo or demo.
3. Add one AI or automation project and mark primary vs familiar skills.
4. Align nav order with section order and refresh the document title plus social preview tags.
