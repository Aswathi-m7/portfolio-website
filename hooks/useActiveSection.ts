"use client";

import { useEffect, useState } from "react";

export type Section =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "certifications"
  | "contact";

const sectionIds: Section[] = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "certifications",
  "contact",
];

export default function useActiveSection(): Section {
  const [activeSection, setActiveSection] =
    useState<Section>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let visibleSection = activeSection;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSection = entry.target.id as Section;
          }
        });

        setActiveSection(visibleSection);
      },
      {
        threshold: 0.45,
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [activeSection]);

  return activeSection;
}