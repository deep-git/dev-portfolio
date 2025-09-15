"use client";

import React from "react";
import {
  featuredProject,
  projectWorkedOnSkills,
} from "../utils/projects-content";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

interface ProjectsProps {
  sectionsRef: React.RefObject<(HTMLElement | null)[]>;
}

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Projects = ({ sectionsRef }: ProjectsProps) => {
  return (
    <motion.section
      id="projects"
      ref={(el) => {
        if (sectionsRef.current) {
          sectionsRef.current[2] = el;
        }
      }}
      className="min-h-screen py-20 sm:py-32"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
    >
      <div className="space-y-12 sm:space-y-16">
        <motion.div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4" variants={fadeInUp}>
          <h2 className="text-3xl sm:text-4xl font-light">Featured Projects</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground font-mono">
              SELECTED WORK
            </span>
            <Link
              href="/projects"
              className="group flex items-center gap-2 px-4 py-2 text-sm border border-border rounded-lg hover:border-muted-foreground/50 hover:bg-muted/20 transition-all duration-300"
            >
              <svg
                className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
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
              <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                VIEW OTHER WORKS
              </span>
            </Link>
          </div>
        </motion.div>

        <motion.div className="grid gap-8 sm:gap-12 lg:grid-cols-2" variants={fadeInUp}>
          {[...featuredProject]
            .sort((a, b) => {
              if (
                a.status === "In Development" &&
                b.status !== "In Development"
              )
                return -1;
              if (
                a.status !== "In Development" &&
                b.status === "In Development"
              )
                return 1;
              if (a.status === "Live" && b.status !== "Live") return -1;
              if (a.status !== "Live" && b.status === "Live") return 1;
              return 0;
            })
            .map((project, index) => (
              <motion.div
                key={index}
                className="group p-6 sm:p-8 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-500 hover:shadow-lg cursor-pointer"
                variants={fadeInUp}
              >
                <div className="flex flex-col h-full gap-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-medium group-hover:text-muted-foreground transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                        {/* <span>{project.year}</span> */}
                        <span
                          className={`px-2 py-1 rounded-full ${
                            project.status === "Live"
                              ? "bg-green-500/10 text-green-500"
                              : project.status === "In Development"
                              ? "bg-yellow-500/10 text-yellow-500"
                              : "bg-blue-500/10 text-blue-500"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {project.github && (
                      <Link href={project.github} target="_blank">
                        <FaGithub className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                      </Link>
                    )}
                  </div>

                  <div className="relative group/description">
                    <p className="text-muted-foreground leading-relaxed line-clamp-4 cursor-help">
                      {project.description}
                    </p>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-0 right-0 mb-2 px-3 py-2 bg-popover border border-border rounded-lg shadow-lg opacity-0 group-hover/description:opacity-100 transition-all duration-200 z-10 pointer-events-none">
                      <p className="text-sm text-popover-foreground leading-relaxed">
                        {project.description}
                      </p>
                      {/* Tooltip arrow */}
                      <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.Stack.map((tech) => {
                      const techName = projectWorkedOnSkills.find(
                        (skill) => skill.Icon === tech
                      )?.name;
                      if (!techName) return null;
                      return (
                        <span
                          key={techName}
                          className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                        >
                          {techName}
                        </span>
                      );
                    })}
                  </div>

                  {project.view_link && (
                    <Link
                      href={project.view_link}
                      className="flex items-center gap-2 text-sm w-max text-muted-foreground group-hover:text-foreground mt-auto transition-colors duration-300"
                    >
                      <span>View project</span>
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
