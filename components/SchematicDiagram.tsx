"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "api", x: 60, y: 60, label: "API" },
  { id: "data", x: 220, y: 40, label: "DATA" },
  { id: "cloud", x: 340, y: 140, label: "CLOUD" },
  { id: "ai", x: 180, y: 220, label: "AI" },
  { id: "core", x: 60, y: 200, label: "CORE" },
];

const edges: [string, string][] = [
  ["core", "api"],
  ["api", "data"],
  ["data", "cloud"],
  ["cloud", "ai"],
  ["ai", "core"],
  ["core", "data"],
];

function findNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export default function SchematicDiagram() {
  return (
    <svg
      viewBox="0 0 400 280"
      className="w-full h-full"
      aria-hidden="true"
      role="presentation"
    >
      {edges.map(([from, to], i) => {
        const a = findNode(from);
        const b = findNode(to);
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#22D3EE"
            strokeWidth={1.25}
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.4 + i * 0.15, ease: "easeInOut" }}
          />
        );
      })}
      {nodes.map((n, i) => (
        <g key={n.id}>
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={5}
            fill="#F5F7FA"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
          />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={12}
            fill="none"
            stroke="#22D3EE"
            strokeWidth={1}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.35 }}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.15 }}
          />
          <motion.text
            x={n.x}
            y={n.y - 20}
            textAnchor="middle"
            className="fill-ink"
            fontFamily="var(--font-mono)"
            fontSize="9"
            letterSpacing="0.08em"
            initial={{ opacity: 0, y: n.y - 12 }}
            animate={{ opacity: 0.7, y: n.y - 20 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.15 }}
          >
            {n.label}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}
