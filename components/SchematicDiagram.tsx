"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const nodes = [
  { id: "api", x: 60, y: 60, label: "API" },
  { id: "data", x: 220, y: 40, label: "DATA" },
  { id: "cloud", x: 340, y: 140, label: "CLOUD" },
  { id: "ai", x: 180, y: 220, label: "AI" },
  { id: "core", x: 60, y: 200, label: "CORE" },
] as const;

type NodeId = (typeof nodes)[number]["id"];

const edges: [NodeId, NodeId][] = [
  ["core", "api"],
  ["api", "data"],
  ["data", "cloud"],
  ["cloud", "ai"],
  ["ai", "core"],
  ["core", "data"],
];

function findNode(id: NodeId) {
  return nodes.find((n) => n.id === id)!;
}

/** One spring-backed offset per node — the physical "give" that lets it drift from the pointer. */
function useNodeMotion() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 12, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 140, damping: 12, mass: 0.7 });
  return { x, y, sx, sy };
}

type NodeMotion = ReturnType<typeof useNodeMotion>;

function Edge({
  a,
  b,
  motionA,
  motionB,
  delay,
}: {
  a: { x: number; y: number };
  b: { x: number; y: number };
  motionA: NodeMotion;
  motionB: NodeMotion;
  delay: number;
}) {
  const x1 = useTransform(motionA.sx, (v) => a.x + v);
  const y1 = useTransform(motionA.sy, (v) => a.y + v);
  const x2 = useTransform(motionB.sx, (v) => b.x + v);
  const y2 = useTransform(motionB.sy, (v) => b.y + v);

  return (
    <motion.line
      x1={x1 as unknown as number}
      y1={y1 as unknown as number}
      x2={x2 as unknown as number}
      y2={y2 as unknown as number}
      stroke="#22D3EE"
      strokeWidth={1.25}
      strokeDasharray="4 4"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.5 }}
      transition={{ duration: 1, delay: 0.4 + delay * 0.15, ease: "easeInOut" }}
    />
  );
}

function Node({
  n,
  index,
  nm,
}: {
  n: (typeof nodes)[number];
  index: number;
  nm: NodeMotion;
}) {
  return (
    <motion.g style={{ x: nm.sx, y: nm.sy }}>
      <motion.circle
        cx={n.x}
        cy={n.y}
        r={12}
        fill="none"
        stroke="#22D3EE"
        strokeWidth={1}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.35 }}
        transition={{ duration: 0.5, delay: 0.25 + index * 0.15 }}
      />
      <motion.circle
        cx={n.x}
        cy={n.y}
        r={5}
        fill="#F5F7FA"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 + index * 0.15 }}
      />
      <motion.text
        x={n.x}
        y={n.y - 20}
        textAnchor="middle"
        className="fill-ink"
        fontFamily="var(--font-mono)"
        fontSize="9"
        letterSpacing="0.08em"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 0.4, delay: 0.5 + index * 0.15 }}
      >
        {n.label}
      </motion.text>
    </motion.g>
  );
}

const RADIUS = 105;
const MAX_PUSH = 24;

export default function SchematicDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);

  // Fixed number of hook calls — one motion pair per known node id.
  const motions: Record<NodeId, NodeMotion> = {
    api: useNodeMotion(),
    data: useNodeMotion(),
    cloud: useNodeMotion(),
    ai: useNodeMotion(),
    core: useNodeMotion(),
  };

  const handleMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 400;
    const my = ((e.clientY - rect.top) / rect.height) * 280;

    for (const n of nodes) {
      const dx = n.x - mx;
      const dy = n.y - my;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < RADIUS) {
        const force = (1 - dist / RADIUS) * MAX_PUSH;
        motions[n.id].x.set((dx / dist) * force);
        motions[n.id].y.set((dy / dist) * force);
      } else {
        motions[n.id].x.set(0);
        motions[n.id].y.set(0);
      }
    }
  };

  const handleLeave = () => {
    for (const n of nodes) {
      motions[n.id].x.set(0);
      motions[n.id].y.set(0);
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 280"
      className="w-full h-full touch-none"
      aria-hidden="true"
      role="presentation"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {edges.map(([from, to], i) => (
        <Edge
          key={`${from}-${to}`}
          a={findNode(from)}
          b={findNode(to)}
          motionA={motions[from]}
          motionB={motions[to]}
          delay={i}
        />
      ))}
      {nodes.map((n, i) => (
        <Node key={n.id} n={n} index={i} nm={motions[n.id]} />
      ))}
    </svg>
  );
}
