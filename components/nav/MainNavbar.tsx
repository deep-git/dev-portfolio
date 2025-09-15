"use client";

import { useNavStore } from "@/store/nav-store";
import React from "react";

const MainNavbar = () => {
  const { activeSection } = useNavStore();

  return (
    <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
      <div className="flex flex-col gap-4">
        {[
          { id: "intro", label: "Intro" },
          { id: "education", label: "Education" },
          { id: "projects", label: "Projects" },
          { id: "connect", label: "Connect" },
        ].map((section) => (
          <div key={section.id} className="flex items-center gap-3 group">
            <button
              onClick={() =>
                document
                  .getElementById(section.id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={`w-2 h-8 rounded-full transition-all duration-500 cursor-pointer ${
                activeSection === section.id
                  ? "bg-foreground"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Navigate to ${section.label}`}
            />
            <span
              className={`text-xs font-mono tracking-wider transition-all duration-500 ${
                activeSection === section.id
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

export default MainNavbar;
