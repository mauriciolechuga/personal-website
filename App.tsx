import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  Briefcase,
  Code,
  BarChart,
  Mail,
  MapPin,
  ChevronRight,
  Linkedin,
  Menu,
  X,
  FileText,
  Cloud,
  ClipboardList,
  Download,
  Sun,
  Moon,
  ArrowUp,
  Users,
} from "lucide-react";
// Explicitly import Variants to fix type mismatch errors
import { motion, AnimatePresence, MotionConfig, Variants } from "framer-motion";
import { EXPERIENCE, SKILLS, EDUCATION } from "./constants";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

// Fixed sectionVariants by explicitly typing it as Variants and casting the ease array to a tuple
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Cast to tuple for cubic-bezier
    },
  },
};

// Fixed containerVariants by explicitly typing it as Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Fixed cardVariants by explicitly typing it as Variants and casting the ease array to a tuple
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

const Nav: React.FC<{ theme: string; toggleTheme: () => void }> = ({
  theme,
  toggleTheme,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(NAV_LINKS[0].href);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnScroll = () => setIsOpen(false);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, [isOpen]);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const mostVisible = visible.reduce((a, b) =>
          a.intersectionRatio > b.intersectionRatio ? a : b
        );
        setActiveHref(`#${mostVisible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const links = NAV_LINKS;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-neutral-200/50 dark:border-neutral-800/50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-bold text-lg tracking-tight hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950 dark:text-white"
        >
          Mauricio Lechuga
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              aria-current={activeHref === link.href ? "location" : undefined}
              className={`text-sm font-medium transition-colors rounded-sm border-b-2 pb-1 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950 ${
                activeHref === link.href
                  ? "text-black dark:text-white border-blue-600 dark:border-blue-400"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border-transparent"
              }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="resume.pdf"
            download="Mauricio_Lechuga-Resume.pdf"
            aria-label="Download resume (PDF)"
            className="p-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
          >
            <Download size={20} />
          </a>

          <button
            onClick={toggleTheme}
            className="p-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait">
              {theme === "light" ? (
                <motion.div
                  key="moon"
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <a
            href="mailto:mauriciolechuga@gmail.com"
            className="bg-black dark:bg-white dark:text-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
          >
            Let's Connect
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-2 md:hidden">
          <a
            href="mailto:mauriciolechuga@gmail.com"
            aria-label="Email Mauricio"
            className="p-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
          >
            <Mail size={20} />
          </a>
          <a
            href="resume.pdf"
            download="Mauricio_Lechuga-Resume.pdf"
            aria-label="Download resume (PDF)"
            className="p-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
          >
            <Download size={20} />
          </a>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            className="p-2.5 -m-2.5 dark:text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-6 py-8 flex flex-col space-y-4 overflow-hidden"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-neutral-800 dark:text-neutral-200 rounded-sm py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                {link.name}
              </a>
            ))}
            <a
              href="mailto:mauriciolechuga@gmail.com"
              onClick={() => setIsOpen(false)}
              className="bg-black dark:bg-white dark:text-black text-white px-4 py-3 rounded-full text-base font-medium text-center hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
            >
              Let's Connect
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="about" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-semibold mb-6 border border-blue-100 dark:border-blue-800/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span>
              Employed in Waterloo, ON — open to digital product &amp;
              e-commerce&nbsp;roles
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1] dark:text-white">
            A digital product specialist who{" "}
            <span className="text-blue-600 dark:text-blue-400">
              reads your codebase
            </span>
          </h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-10 leading-relaxed">
            I'm Mauricio — 15+ years shaping digital products and e-commerce
            experiences, from QA automation and checkout A/B tests to cross-team
            Agile delivery, backed by a Computer Programming diploma that lets
            me{" "}
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              work directly with engineers instead of translating through them
            </span>
            . I turn stakeholder requirements and storefront data into shipped,
            measurable outcomes using tools like Cypress, Jira, and hands-on
            fluency in JavaScript, Python, and SQL.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#experience"
              className="bg-black dark:bg-white dark:text-black text-white px-8 py-4 rounded-xl font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
            >
              <span>View Experience</span>
              <ChevronRight size={18} />
            </a>
            <a
              href="resume.pdf"
              download="Mauricio_Lechuga-Resume.pdf"
              className="inline-flex items-center space-x-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-6 py-3.5 rounded-xl font-medium text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-600 transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
            >
              <Download
                size={20}
                className="text-blue-600 dark:text-blue-400"
              />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SkillCard: React.FC<{ category: string; skills: string[] }> = ({
  category,
  skills,
}) => {
  const isDifferentiator = category === "Technical Foundation";
  return (
    <motion.div
      variants={cardVariants}
      className={`p-8 rounded-3xl bg-white dark:bg-neutral-900 shadow-sm hover:shadow-md transition-all group ${
        isDifferentiator
          ? "border-2 border-blue-100 dark:border-blue-900/50"
          : "border border-neutral-100 dark:border-neutral-800"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 mb-6">
        <div className="flex items-center space-x-3 min-w-0">
          <div className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform origin-center shrink-0">
            {category === "Project & Workflow" && <Briefcase size={24} />}
            {category === "Data & Analytics" && <BarChart size={24} />}
            {category === "Technical Foundation" && <Code size={24} />}
            {category === "Business Analysis" && <ClipboardList size={24} />}
            {category === "Cloud & Collaboration" && <Cloud size={24} />}
            {category === "Customer Success" && <Users size={24} />}
          </div>
          <h3 className="text-lg font-bold dark:text-white min-w-0">{category}</h3>
        </div>
        {isDifferentiator && (
          <span className="shrink-0 self-start whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full border border-blue-100 dark:border-blue-800/50">
            Core Strength
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-sm rounded-lg border border-neutral-100 dark:border-neutral-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const EXPERIENCE_COLLAPSE_THRESHOLD = 3;
// Earlier, off-positioning social-strategist roles collapse tighter by default —
// same card/toggle device as every other entry, just less initial depth to skim past.
const LEGACY_ROLE_COLLAPSE_THRESHOLD = 2;
const LEGACY_ROLE_IDS = new Set(["huffpost", "blm-pm", "iwpr-consultant"]);

const ExperienceItem: React.FC<{
  item: (typeof EXPERIENCE)[0];
  defaultExpanded?: boolean;
  collapseThreshold?: number;
}> = ({ item, defaultExpanded = false, collapseThreshold = EXPERIENCE_COLLAPSE_THRESHOLD }) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isLong = item.achievements.length > collapseThreshold;
  const visibleAchievements =
    expanded || !isLong
      ? item.achievements
      : item.achievements.slice(0, collapseThreshold);
  const isCoreFit = item.id === "ecommerce-assistant";
  const isPivot = item.id === "career-break";
  const isHighlighted = isCoreFit || isPivot;

  return (
    <div className="relative pl-8 md:pl-0">
      {/* Timeline vertical bar */}
      <div className="hidden md:block absolute left-1/2 -ml-px w-0.5 h-full bg-neutral-200 dark:bg-neutral-800"></div>

      <div
        className={`flex flex-col md:flex-row md:items-start mb-12 group last:mb-0`}
      >
        {/* Date component */}
        <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
          <span className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {item.period}
          </span>
        </div>

        {/* dot */}
        <div className="absolute left-0 md:left-1/2 md:-ml-2 w-4 h-4 rounded-full bg-white dark:bg-neutral-950 border-4 border-blue-600 dark:border-blue-500 z-10"></div>

        {/* Content component */}
        <div className="md:w-1/2 md:pl-12">
          <div
            className={`p-8 bg-white dark:bg-neutral-900 rounded-3xl shadow-sm group-hover:shadow-md transition-all ${
              isHighlighted
                ? "border-2 border-blue-100 dark:border-blue-900/50"
                : "border border-neutral-100 dark:border-neutral-800"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 mb-1">
              <h3 className="text-xl font-bold dark:text-white min-w-0 flex-1">{item.role}</h3>
              {isHighlighted && (
                <span className="shrink-0 self-start whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full border border-blue-100 dark:border-blue-800/50">
                  {isCoreFit ? "Current Role" : "Career Pivot"}
                </span>
              )}
            </div>
            <div className="text-blue-600 dark:text-blue-400 font-medium mb-3">
              {item.company}
            </div>
            <span
              className={`inline-block text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full border mb-4 ${
                isHighlighted
                  ? "text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 border-blue-100 dark:border-blue-800/50"
                  : "text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/60 border-neutral-100 dark:border-neutral-800"
              }`}
            >
              {item.focusArea}
            </span>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-6 leading-relaxed">
              {item.description}
            </p>
            <ul className="space-y-3">
              {visibleAchievements.map((achievement, idx) => (
                <li
                  key={idx}
                  className="flex items-start text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 mr-3 mt-2 flex-shrink-0"></span>
                  {achievement}
                </li>
              ))}
            </ul>
            {isLong && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
                className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                {expanded
                  ? "Show less"
                  : `Show ${item.achievements.length - collapseThreshold} more`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 p-4 rounded-full bg-blue-600 dark:bg-blue-500 text-white shadow-2xl hover:bg-blue-700 dark:hover:bg-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
          aria-label="Back to top"
        >
          <ArrowUp size={24} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved as "light" | "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
        <Nav theme={theme} toggleTheme={toggleTheme} />

        <main>
          <Hero />

          {/* Experience Section */}
          <section
            id="experience"
            className="py-20 md:py-28 px-6 overflow-hidden"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={sectionVariants}
              className="max-w-6xl mx-auto"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h2 className="text-4xl font-bold mb-4 tracking-tight dark:text-white">
                    Experience
                  </h2>
                  <p className="text-neutral-500 dark:text-neutral-400 max-w-lg">
                    A track record of managing cross-functional teams and
                    complex digital transformations.
                  </p>
                </div>
              </div>

              <div className="relative mt-20">
                {EXPERIENCE.map((exp) => (
                  <ExperienceItem
                    key={exp.id}
                    item={exp}
                    collapseThreshold={
                      LEGACY_ROLE_IDS.has(exp.id)
                        ? LEGACY_ROLE_COLLAPSE_THRESHOLD
                        : EXPERIENCE_COLLAPSE_THRESHOLD
                    }
                  />
                ))}
              </div>
            </motion.div>
          </section>

          {/* Skills Section */}
          <section
            id="skills"
            className="py-20 md:py-28 px-6 bg-white dark:bg-neutral-900/50 overflow-hidden transition-colors duration-300"
          >
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-120px" }}
                variants={sectionVariants}
              >
                <h2 className="text-4xl font-bold mb-16 tracking-tight text-center dark:text-white">
                  Skills
                </h2>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={containerVariants}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {SKILLS.map((skillGroup) => (
                  <SkillCard key={skillGroup.category} {...skillGroup} />
                ))}
              </motion.div>
            </div>
          </section>

          {/* Education Section */}
          <section
            id="education"
            className="pt-20 md:pt-28 pb-12 px-6 bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={sectionVariants}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-bold mb-12 tracking-tight dark:text-white">
                Education
              </h2>
              <div className="space-y-6">
                {EDUCATION.map((edu, index) => (
                  <div
                    key={index}
                    className="p-8 md:p-12 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-[2.5rem] shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center group transition-colors duration-300"
                  >
                    <div>
                      <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 mb-2">
                        <FileText size={20} />
                        <span className="font-semibold">{edu.school}</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2 dark:text-white">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center text-neutral-500 dark:text-neutral-400 text-sm space-x-4">
                        <span className="flex items-center">
                          <MapPin size={14} className="mr-1" /> {edu.location}
                        </span>
                        <span className="w-1 h-1 bg-neutral-300 dark:bg-neutral-700 rounded-full"></span>
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Contact Section */}
          <section
            id="contact"
            className="pt-8 pb-32 md:pt-12 md:pb-40 px-6 bg-white dark:bg-neutral-900/30 transition-colors duration-300"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-120px" }}
              variants={sectionVariants}
              className="max-w-6xl mx-auto"
            >
              <div className="bg-blue-600 dark:bg-blue-700 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
                {/* Background abstract element */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-700 dark:bg-blue-800 rounded-full blur-3xl opacity-50"></div>

                <div className="relative z-10">
                  <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
                    Contact
                  </h2>
                  <p className="text-white dark:text-blue-200 text-lg mb-12 max-w-xl mx-auto">
                    I'm based in Waterloo, ON and always open to conversations
                    about digital products, e-commerce, or digital strategy.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <a
                      href="mailto:mauriciolechuga@gmail.com"
                      className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-neutral-100 transition-all flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 dark:focus:ring-offset-blue-700"
                    >
                      <Mail size={20} />
                      <span>Get in Touch</span>
                    </a>
                    <a
                      href="https://linkedin.com/in/mlechuga"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-blue-400 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-500 transition-all flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 dark:focus:ring-offset-blue-700"
                    >
                      <Linkedin size={20} />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        <BackToTop />

        <footer className="py-12 md:py-16 border-t border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-950 transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-12 md:mb-16">
              <p className="text-lg font-semibold text-neutral-900 dark:text-white mb-1">
                Mauricio Lechuga
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">
                Digital Product Specialist — Waterloo, ON
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 md:mb-16 border-b border-neutral-200 dark:border-neutral-800 pb-12 md:pb-16"
            >
              <a
                href="#about"
                className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                About
              </a>
              <a
                href="#experience"
                className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                Experience
              </a>
              <a
                href="#skills"
                className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                Skills
              </a>
              <a
                href="#education"
                className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                Education
              </a>
              <a
                href="#contact"
                className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
              >
                Contact
              </a>
            </nav>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-neutral-500 dark:text-neutral-400 text-sm">
                © {new Date().getFullYear()} Mauricio Lechuga. All rights
                reserved.
              </div>
              <div className="flex items-center space-x-6">
                <a
                  href="https://linkedin.com/in/mlechuga"
                  aria-label="LinkedIn Profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full text-neutral-500 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:mauriciolechuga@gmail.com"
                  aria-label="Email Contact"
                  className="p-3 rounded-full text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:ring-offset-neutral-950"
                >
                  <Mail size={20} />
                </a>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-600 dark:text-neutral-300">
                  <MapPin size={12} />
                  <span>Waterloo, Canada</span>
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
      <SpeedInsights />
    </MotionConfig>
  );
};

export default App;
