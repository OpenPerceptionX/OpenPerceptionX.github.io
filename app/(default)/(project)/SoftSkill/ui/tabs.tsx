"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Selection = React.createContext<string | undefined>(undefined);
// Panels stay mounted for crossfades. A hidden video can still intersect the viewport.
const PanelActive = React.createContext(true);

export function usePanelActive() {
  return React.useContext(PanelActive);
}

function Tabs({
  value,
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const [local, setLocal] = React.useState(defaultValue);
  const selected = value ?? local;
  return (
    <Selection.Provider value={selected}>
      <TabsPrimitive.Root
        data-slot="tabs"
        value={selected}
        onValueChange={(next) => {
          if (value === undefined) setLocal(next);
          onValueChange?.(next);
        }}
        className={cn("flex flex-col gap-2", className)}
        {...props}
      >
        {children}
      </TabsPrimitive.Root>
    </Selection.Provider>
  );
}

function TabsList(props: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List data-slot="tabs-list" {...props} />;
}

function TabsTrigger(props: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return <TabsPrimitive.Trigger data-slot="tabs-trigger" {...props} />;
}

// Only the selected panel contributes to layout. Transition the viewport from its
// current visible height, including when another tab interrupts a transition.
function TabsPanels({ children }: { children: React.ReactNode }) {
  const viewport = React.useRef<HTMLDivElement>(null);
  const stack = React.useRef<HTMLDivElement>(null);

  const selected = React.useContext(Selection);
  const previous = React.useRef<HTMLElement | null>(null);
  const animation = React.useRef<Animation | null>(null);

  React.useLayoutEffect(() => {
    const outer = viewport.current!;
    const panel = stack.current!.querySelector<HTMLElement>(':scope > [data-state="active"]');
    const last = previous.current;
    previous.current = panel;
    if (!panel || !last || panel === last) return;

    // The outgoing panel stays measurable even though it is now out of flow.
    const running = animation.current;
    const from = (
      running?.playState === "running" || running?.pending ? outer : last
    ).getBoundingClientRect().height;
    const to = panel.getBoundingClientRect().height;
    running?.cancel();
    if (Math.abs(from - to) > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current = outer.animate([{ height: from + "px" }, { height: to + "px" }], {
        duration: 360,
        easing: "cubic-bezier(.22, .8, .25, 1)",
      });
    }
  }, [selected]);

  return (
    <div className="ss-viewport" ref={viewport}>
      <div className="ss-stack" ref={stack}>
        {children}
      </div>
    </div>
  );
}

function TabsContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  const inactive = React.useContext(Selection) !== props.value;
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      forceMount
      aria-hidden={inactive}
      inert={inactive}
      className={cn("outline-none", className)}
      {...props}
    >
      <PanelActive.Provider value={!inactive}>{children}</PanelActive.Provider>
    </TabsPrimitive.Content>
  );
}

export { Tabs, TabsList, TabsTrigger, TabsPanels, TabsContent };
