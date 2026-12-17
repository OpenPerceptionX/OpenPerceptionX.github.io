import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./hero.css";
import "./surface-carousel.css";
import "./hardware.css";
import "./leaf-bookmarks.css";
import "./architecture.css";
import "./chart/grasping-progress.css";
import "./chart/primitive-comparison.css";

export const metadata: Metadata = {
  title: "SoftSkill | OpenDriveLab",
  description:
    "SoftSkill: Learning reliable manipulation from real-world interaction through a soft robotic hand",
  keywords: [
    "SoftSkill",
    "soft robotics",
    "dexterous manipulation",
    "reinforcement learning",
    "OpenDriveLab",
    "HKU",
  ],
};

export default function SoftSkillLayout({ children }: { children: ReactNode }) {
  return <div className="softskill-root">{children}</div>;
}
