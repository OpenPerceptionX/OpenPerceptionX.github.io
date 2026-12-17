"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Tabs } from "./ui/tabs";

// The two 30/30 results in the header open their respective experiment tabs.
const TaskContext = createContext<{ task: string; select: (task: string) => void } | null>(null);

export function TaskSelection({
  children,
  defaultValue,
}: {
  children: ReactNode;
  defaultValue: string;
}) {
  const [task, select] = useState(defaultValue);
  return <TaskContext.Provider value={{ task, select }}>{children}</TaskContext.Provider>;
}

export function TaskLink({ task, children }: { task: string; children: ReactNode }) {
  const selection = useContext(TaskContext);
  return (
    <a href="#policy-rollouts" onClick={() => selection?.select(task)}>
      {children}
    </a>
  );
}

export function TaskTabs({ children }: { children: ReactNode }) {
  const selection = useContext(TaskContext);
  return (
    <Tabs value={selection?.task} onValueChange={selection?.select}>
      {children}
    </Tabs>
  );
}
