"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, type MotionStyle } from "framer-motion";

const ActiveMilestone = createContext<string | null>(null);

export function HistoryTimeline({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 65%"] });

  useEffect(() => {
    const timeline = ref.current;
    if (!timeline) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = timeline.getBoundingClientRect();
      const focus = window.innerHeight * 0.5;
      let nearest: string | null = null;
      let distance = Infinity;
      if (bounds.top < window.innerHeight && bounds.bottom > 80) {
        for (const child of Array.from(timeline.children)) {
          if (!(child instanceof HTMLElement)) continue;
          // Layout offsets stay stable while the reveal animation moves each card.
          const top = bounds.top + child.offsetTop;
          const bottom = top + child.offsetHeight;
          if (bottom < 80 || top > window.innerHeight) continue;
          const nextDistance = Math.abs((top + bottom) / 2 - focus);
          if (nextDistance < distance) {
            distance = nextDistance;
            nearest = child.id;
          }
        }
      }
      setActiveId((previous) => previous === nearest ? previous : nearest);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(timeline);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ActiveMilestone.Provider value={activeId}>
    <motion.ol
      ref={ref}
      className={className}
      style={{ "--timeline-progress": reducedMotion ? 1 : scrollYProgress } as MotionStyle}
    >
      {children}
    </motion.ol>
    </ActiveMilestone.Provider>
  );
}

export function HistoryMilestone({ children, className, id }: {
  children: ReactNode;
  className: string;
  id: string;
}) {
  const reducedMotion = useReducedMotion();
  const activeId = useContext(ActiveMilestone);
  const active = activeId === id;

  return (
    <motion.li
      id={id}
      className={className}
      data-active={active ? "true" : undefined}
      aria-current={active ? "step" : undefined}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.li>
  );
}
