"use client";

import { useState, useEffect } from "react";
import HeaderNav from "@/components/HeaderNav";
import HeroSection from "@/components/HeroSection";
import InteractiveSystemsLab from "@/components/InteractiveSystemsLab";
import ProjectShowcase from "@/components/ProjectShowcase";
import SkillMatrix from "@/components/SkillMatrix";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import ContactSection from "@/components/ContactSection";
import ProjectModal from "@/components/ProjectModal";
import CommandPalette from "@/components/CommandPalette";
import { ProjectData } from "@/data/projects";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main>
      <HeaderNav onOpenCommandPalette={() => setPaletteOpen(true)} />

      <HeroSection
        onSelectProject={setSelectedProject}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <div className="section-divider" />
      <InteractiveSystemsLab onSelectProject={setSelectedProject} />

      <div className="section-divider" />
      <ProjectShowcase onSelectProject={setSelectedProject} />

      <div className="section-divider" />
      <SkillMatrix onSelectProject={setSelectedProject} />

      <div className="section-divider" />
      <InteractiveTerminal onSelectProject={setSelectedProject} />

      <div className="section-divider" />
      <ContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
      />
    </main>
  );
}
