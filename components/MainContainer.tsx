"use client";

import React, { useEffect, useRef, useState } from "react";
import MainNavbar from "./nav/MainNavbar";
import Introduction from "@/features/introduction/components/Introduction";
import { useNavStore } from "@/store/nav-store";
import Education from "@/features/education/components/Education";
import Projects from "@/features/projects/components/Projects";
import Contacts from "@/features/contact/components/Contacts";
import Footer from "./nav/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

const MainContainer = () => {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const { setActiveSection } = useNavStore();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
            setActiveSection(entry.target.id);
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
      <MainNavbar />
      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <Introduction sectionsRef={sectionsRef} />
        <Education sectionsRef={sectionsRef} />
        <Projects sectionsRef={sectionsRef} />
        <Contacts sectionsRef={sectionsRef} />
        <Footer toggleTheme={setTheme} isDark={theme === "dark"} />
      </main>
    </div>
  );
};

export default MainContainer;
