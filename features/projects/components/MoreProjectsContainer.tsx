"use client";

import React, { useState } from "react";
import {
  otherProjectsList,
  projectWorkedOnSkills,
} from "../utils/projects-content";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { motion } from "framer-motion";

interface MoreProjectsProps {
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

const MoreProjectsContainer = ({ sectionsRef }: MoreProjectsProps) => {
  const [selectedProject, setSelectedProject] = useState<string>("All");

  return (
    <motion.section
      id="other-projects"
      ref={(el) => {
        if (sectionsRef.current) sectionsRef.current[0] = el;
      }}
      className="min-h-screen py-20 sm:py-32"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer}
    >
      <div className="space-y-12 sm:space-y-16">
        <motion.div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4" variants={fadeInUp}>
          <h2 className="text-3xl sm:text-4xl font-light">Other Projects</h2>
          <div className="text-sm text-muted-foreground font-mono">
            <Select onValueChange={(value) => setSelectedProject(value)}>
              <SelectTrigger defaultValue={selectedProject}>
                <span className="text-sm text-muted-foreground font-mono">
                  {selectedProject}
                </span>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Frontend">Frontend</SelectItem>
                <SelectItem value="Fullstack">Full-stack</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        <motion.div className="space-y-8 sm:space-y-2" variants={fadeInUp}>
          {otherProjectsList
            .filter(
              ({ tag }) => tag === selectedProject || selectedProject === "All"
            )
            .map((project, index) => (
              <motion.div
                key={index}
                className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-6 border-b border-border/50 hover:border-border transition-colors duration-500"
                variants={fadeInUp}
              >
                <div className="flex flex-col lg:col-span-2 gap-2">
                  <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                    {project.tag}
                  </div>

                  <div className="flex items-center text-muted-foreground gap-3">
                    <Link href={project.view_link} target="_blank">
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
                    </Link>

                    <Link href={project.github} target="_blank">
                      <FaGithub className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg sm:text-xl font-medium">
                      {project.title}
                    </h3>
                  </div>
                  <div className="relative group/description">
                    <p className="text-muted-foreground leading-relaxed max-w-lg line-clamp-2 cursor-help">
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
                </div>

                <div className="lg:col-span-4 flex flex-wrap h-max gap-2 lg:justify-end mt-2 lg:mt-0">
                  {project.Stack.map((tech) => {
                    const techName = projectWorkedOnSkills.find(
                      (item) => item.Icon === tech
                    )?.name;
                    if (!techName) return null;

                    return (
                      <span
                        key={techName}
                        className="px-2 py-1 text-xs text-muted-foreground rounded group-hover:border-muted-foreground/50 transition-colors duration-500"
                      >
                        {techName}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MoreProjectsContainer;
