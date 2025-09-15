"use client";

import React from "react";
import { certifications, educationContent } from "../utils/education-content";
import { motion } from "framer-motion";

interface EducationProps {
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

const Education = ({ sectionsRef }: EducationProps) => {
  return (
    <motion.section
      id="education"
      ref={(el) => {
        if (sectionsRef.current) {
          sectionsRef.current[1] = el;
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
          <h2 className="text-3xl sm:text-4xl font-light">Education</h2>
          <div className="text-sm text-muted-foreground font-mono">
            {educationContent[0].timeSpan}
          </div>
        </motion.div>

        <motion.div className="space-y-8 sm:space-y-12" variants={fadeInUp}>
          {educationContent.map((edu, index) => (
            <motion.div
              key={index}
              className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
              variants={fadeInUp}
            >
              <div className="lg:col-span-2">
                <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                  {edu.year}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-medium">
                    {edu.degree}
                  </h3>
                  <div className="text-muted-foreground">{edu.field}</div>
                  <div className="text-muted-foreground">{edu.university}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="space-y-8 sm:space-y-12 pt-8 border-t border-border/30" variants={fadeInUp}>
          <motion.div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4" variants={fadeInUp}>
            <h3 className="text-2xl sm:text-3xl font-light">Certifications</h3>
            <div className="text-sm text-muted-foreground font-mono">
              PROFESSIONAL
            </div>
          </motion.div>

          <motion.div className="space-y-6 sm:space-y-8" variants={fadeInUp}>
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-4 sm:py-6 border-b border-border/30 hover:border-border/60 transition-colors duration-500"
                variants={fadeInUp}
              >
                <div className="lg:col-span-2">
                  <div className="text-lg sm:text-xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                    {cert.year}
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <div>
                    <h4 className="text-base sm:text-lg font-medium">
                      {cert.title}
                    </h4>
                    <div className="text-muted-foreground">{cert.issuer}</div>
                  </div>
                </div>

                <div className="lg:col-span-4 flex items-start lg:justify-end">
                  <span className="px-3 py-1 text-xs text-muted-foreground border border-border/50 rounded-full font-mono">
                    {cert.credential}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Education;
