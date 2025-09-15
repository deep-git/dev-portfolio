"use client";

import React, { useEffect, useRef, useState } from "react";
import MoreProjectsContainer from "./MoreProjectsContainer";
import UIProjectsContainer from "./UIProjectsContainer";
import Footer from "@/components/nav/Footer";
import { useProjectNavStore } from "@/store/project-nav-store";
import ProjectsNavbar from "@/components/nav/ProjectsNavbar";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

const IndividualProjectsPage = () => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const { setActiveProjectSection } = useProjectNavStore();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
            setActiveProjectSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <Link href="/" className="fixed left-4 top-4 z-10">
        <Image
          src="/logo.png"
          alt="Logo"
          width={100}
          height={100}
          className="size-14"
        />
      </Link>
      <ProjectsNavbar />
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <MoreProjectsContainer sectionsRef={sectionsRef} />
        <UIProjectsContainer sectionsRef={sectionsRef} />
        <Footer toggleTheme={setTheme} isDark={theme === "dark"} />
      </div>
    </div>
  );
};

export default IndividualProjectsPage;
