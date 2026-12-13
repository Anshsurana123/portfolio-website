"use client";

import { useState, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SKILL_GROUPS, ProjectData } from "@/data/projects";
import styles from "./SkillMatrix.module.css";

interface SkillMatrixProps {
  onSelectProject: (project: ProjectData) => void;
}

export default function SkillMatrix({ onSelectProject }: SkillMatrixProps) {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    detail: string;
    projectIds: string[];
  }>(SKILL_GROUPS[0].skills[0]);

  const linkedProjects = useMemo(
    () =>
      selectedSkill.projectIds
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter((p): p is ProjectData => Boolean(p)),
    [selectedSkill]
  );

  return (
    <section id="stack" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Capability Matrix</span>
        <h2 className="section-title">Proof over buzzwords.</h2>
        <p className="section-subtitle">
          Select any technology below to trace the exact production systems and
          repositories where it runs.
        </p>
      </div>

      <div className={styles.layout}>
        {/* Left: Interactive Skill Groups */}
        <div className={styles.groupsCol}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className={styles.groupCard}>
              <div className={styles.groupTop}>
                <h3>{group.label}</h3>
                <span>{group.description}</span>
              </div>

              <div className={styles.skillGrid}>
                {group.skills.map((skill) => {
                  const active = selectedSkill.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`${styles.skillPill} ${
                        active ? styles.skillActive : ""
                      }`}
                      onMouseEnter={() => setSelectedSkill(skill)}
                      onClick={() => setSelectedSkill(skill)}
                    >
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={`${styles.skillCount} mono-num`}>
                        {skill.projectIds.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Sticky Live Cross-Reference Inspector */}
        <aside className={styles.inspector}>
          <div className={styles.inspectorHeader}>
            <span className={styles.inspectorTag}>TRACEABILITY INSPECTOR</span>
            <h3 className={styles.inspectorTitle}>{selectedSkill.name}</h3>
            <p className={styles.inspectorDetail}>{selectedSkill.detail}</p>
          </div>

          <div className={styles.inspectorListLabel}>
            DEPLOYED IN {linkedProjects.length} REPOSITOR
            {linkedProjects.length === 1 ? "Y" : "IES"}
          </div>

          <div className={styles.linkedList}>
            {linkedProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                className={styles.linkedCard}
                onClick={() => onSelectProject(proj)}
              >
                <div className={styles.linkedTop}>
                  <span
                    className={styles.dot}
                    style={{ background: proj.langColor }}
                  />
                  <strong>{proj.title}</strong>
                  <ArrowUpRight size={14} className={styles.linkedArrow} />
                </div>
                <p>{proj.tagline}</p>
                <div className={`${styles.linkedMetric} mono-num`}>
                  {proj.metrics[0].value} · {proj.metrics[0].label}
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
