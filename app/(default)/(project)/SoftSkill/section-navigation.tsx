"use client";

import { useEffect, useState } from "react";
import { useSidebar } from "@/components/ui/sidebar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const sections = [
  ["highlights", "Overview"],
  ["policy-rollouts", "Experiments"],
  ["soft-hand", "Hardware"],
  ["primitives", "Primitives"],
  ["methodology", "Method"],
  ["generalization-and-robustness", "Generalization"],
] as const;

export function SectionNavigation() {
  const { open, isMobile, openMobile, setOpenMobile } = useSidebar();
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    const update = () => {
      let active = "";
      for (const target of targets) {
        if (target && target.getBoundingClientRect().top <= Math.max(130, window.innerHeight * 0.34)) {
          active = target.id;
        }
      }
      setCurrent(active);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const links = sections.map(([id, label]) => (
    <a
      href={`#${id}`}
      key={id}
      aria-current={current === id ? "location" : undefined}
      onClick={() => setOpenMobile(false)}
    >
      {label}
    </a>
  ));

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          className="overflow-auto bg-white p-7 text-[#111c29]"
          aria-describedby={undefined}
        >
          <SheetTitle className="text-2xl text-[#111c29]">SoftSkill</SheetTitle>
          <nav
            aria-label="SoftSkill sections"
            className="flex flex-col divide-y divide-slate-200 [&_a]:py-4 [&_a[aria-current]]:text-[#194e89]"
          >
            {links}
          </nav>
        </SheetContent>
      </Sheet>
    );
  }

  return open ? (
    <nav className="ss-navigation" aria-label="SoftSkill sections">
      {links}
    </nav>
  ) : null;
}
