"use client";

import { useProjectNavStore } from "@/store/project-nav-store";
import Link from "next/link";
import React from "react";

const ProjectsNavbar = () => {
  const { activeProjectSection } = useProjectNavStore();

  return (
    <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
      <div className="flex flex-col gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className={`w-2 h-8 rounded-full transition-all duration-500 cursor-pointer bg-blue-600`}
            aria-label={`Navigate to Home`}
          />
          <span
            className={`text-xs font-mono tracking-wider transition-all duration-500 text-blue-600 opacity-100"`}
          >
            BACK TO HOME
          </span>
        </Link>
        {[
          { id: "other-projects", label: "Other Projects" },
          { id: "ui-projects", label: "UI Projects" },
        ].map((section) => (
          <div key={section.id} className="flex items-center gap-3 group">
            <button
              onClick={() =>
                document
                  .getElementById(section.id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={`w-2 h-8 rounded-full transition-all duration-500 cursor-pointer ${
                activeProjectSection === section.id
                  ? "bg-foreground"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Navigate to ${section.label}`}
            />
            <span
              className={`text-xs font-mono tracking-wider transition-all duration-500 ${
                activeProjectSection === section.id
                  ? "text-foreground opacity-100"
                  : "text-muted-foreground/60 opacity-0 group-hover:opacity-100"
              }`}
            >
              {section.label.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </nav>
  );
};

export default ProjectsNavbar;
