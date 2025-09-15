"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { educationContent } from "@/features/education/utils/education-content";
import Link from "next/link";
import React from "react";
import { FaLocationArrow } from "react-icons/fa";
import { motion } from "framer-motion";

interface IntroductionProps {
  sectionsRef: React.RefObject<(HTMLElement | null)[]>;
}

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Introduction = ({ sectionsRef }: IntroductionProps) => {
  return (
    <motion.header
      id="intro"
      ref={(el) => {
        if (sectionsRef.current) {
          sectionsRef.current[0] = el;
        }
      }}
      className="min-h-screen flex items-center"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
    >
      <div className="space-y-12 sm:space-y-16 w-full">
        {/* Top row: Header content and Education/Focus */}
        <motion.div
          className="grid lg:grid-cols-5 gap-12 sm:gap-16"
          variants={fadeInUp}
        >
          <div className="lg:col-span-3 space-y-6 sm:space-y-8">
            <motion.div className="space-y-3 sm:space-y-2" variants={fadeInUp}>
              <div className="text-sm text-muted-foreground font-mono tracking-wider">
                PORTFOLIO / 2025
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                Deepak
                <br />
                <span className="text-muted-foreground">Thangella</span>
              </h1>
            </motion.div>

            <motion.div className="space-y-6 max-w-md" variants={fadeInUp}>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty">
                <span className="text-blue-600">
                  Entry-level Software Engineer
                </span>{" "}
                specializing in web development, from{" "}
                <span className="text-foreground">frontend</span> interfaces to{" "}
                <span className="text-foreground">full-stack</span> solutions.
              </p>

              <div className="flex flex-col gap-1">
                <p className="flex items-center text-sm gap-2">
                  <FaLocationArrow className="w-3 h-3" /> Based in Ontario,
                  Canada
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Available for work
                  </div>
                  <div>Remote, Hybrid, or Onsite (Canada, US)</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0"
            variants={fadeInUp}
          >
            <motion.div className="space-y-4" variants={fadeInUp}>
              <div className="text-sm text-muted-foreground font-mono">
                EDUCATION
              </div>
              <div className="space-y-2">
                <div className="flex flex-col gap-0">
                  <div className="text-foreground">
                    {educationContent[0].degree}
                  </div>
                  <div className="text-muted-foreground">
                    {educationContent[0].field}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-xs text-muted-foreground">
                    {educationContent[0].university}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {educationContent[0].timeSpan}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="space-y-4" variants={fadeInUp}>
              <div className="text-sm text-muted-foreground font-mono">
                FOCUS
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "React",
                  "TypeScript",
                  "PostgreSQL",
                  "Tailwind CSS",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom section: Technologies and Resume */}
        <motion.div className="space-y-8 w-full" variants={fadeInUp}>
          <motion.div
            className="space-y-4 pt-8 border-t border-border/30"
            variants={fadeInUp}
          >
            <div className="text-xs text-muted-foreground font-mono tracking-wider">
              TECHNOLOGIES
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "React.js",
                "TypeScript",
                "Tailwind CSS",
                "Next.js",
                "Node.js",
                "Express.js",
                "Prisma ORM",
                "MongoDB",
                "PostgreSQL",
                "Figma",
                "GitHub",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 text-xs text-muted-foreground/80 border border-border/50 rounded hover:border-muted-foreground/50 hover:text-muted-foreground transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div className="pt-6" variants={fadeInUp}>
            <div className="flex gap-3">
              <Dialog>
                <DialogTrigger className="cursor-pointer">
                  <div className="group flex items-center gap-2 px-4 py-2 text-sm border border-blue-600/40 bg-blue-600/10 rounded-lg hover:border-muted-foreground/50 hover:bg-muted/20 transition-all duration-300">
                    <svg
                      className="w-4 h-4 text-blue-600 group-hover:text-foreground transition-colors duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="text-blue-600 group-hover:text-foreground transition-colors duration-300">
                      Download Resume
                    </span>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Download Resume</DialogTitle>
                    <DialogDescription>
                      Are you sure you would like to download this resume?
                    </DialogDescription>
                  </DialogHeader>

                  <div className="flex items-center ml-auto mt-5 gap-5">
                    <DialogClose asChild>
                      <span className="px-4 py-2 bg-muted text-muted-foreground hover:bg-muted/90 rounded-sm transition duration-100 cursor-pointer active:scale-95">
                        Close
                      </span>
                    </DialogClose>
                    <a
                      href="/resume.pdf"
                      download
                      className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-600/90 rounded-sm transition duration-100 cursor-pointer active:scale-95"
                    >
                      Download
                    </a>
                  </div>
                </DialogContent>
              </Dialog>

              <Link
                href="https://deep-git.github.io/resume/"
                target="_blank"
                className="group flex items-center gap-2 px-4 py-2 text-sm border border-blue-600/40 bg-blue-600/10 rounded-lg hover:border-muted-foreground/50 hover:bg-muted/20 transition-all duration-300"
              >
                <svg
                  className="w-4 h-4 text-blue-600 group-hover:text-foreground transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span className="text-blue-600 group-hover:text-foreground transition-colors duration-300">
                  View Resume
                </span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Introduction;
