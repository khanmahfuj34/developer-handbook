import React from 'react';
import { useApp } from '../../context/AppContext.jsx';

const NODES = [
  {
    id: 'programming',
    cx: 92,
    cy: 66,
    w: 148,
    h: 54,
    lines: { en: ['Programming'], bn: ['প্রোগ্রামিং'] },
  },
  {
    id: 'frontend',
    cx: 270,
    cy: 66,
    w: 148,
    h: 54,
    lines: { en: ['Frontend'], bn: ['ফ্রন্টএন্ড'] },
  },
  {
    id: 'backend',
    cx: 448,
    cy: 66,
    w: 148,
    h: 54,
    lines: { en: ['Backend'], bn: ['ব্যাকএন্ড'] },
  },
  {
    id: 'database',
    cx: 92,
    cy: 170,
    w: 148,
    h: 54,
    lines: { en: ['Database'], bn: ['ডাটাবেস'] },
  },
  {
    id: 'architecture',
    cx: 270,
    cy: 170,
    w: 166,
    h: 64,
    hub: true,
    lines: { en: ['Software', 'Architecture'], bn: ['সফটওয়্যার', 'আর্কিটেকচার'] },
  },
  {
    id: 'system-design',
    cx: 448,
    cy: 170,
    w: 148,
    h: 54,
    lines: { en: ['System Design'], bn: ['সিস্টেম ডিজাইন'] },
  },
  {
    id: 'devops',
    cx: 92,
    cy: 274,
    w: 148,
    h: 54,
    lines: { en: ['DevOps'], bn: ['ডেভঅপস'] },
  },
  {
    id: 'cybersecurity',
    cx: 270,
    cy: 274,
    w: 148,
    h: 54,
    lines: { en: ['Cybersecurity'], bn: ['সাইবার সিকিউরিটি'] },
  },
  {
    id: 'ai',
    cx: 448,
    cy: 274,
    w: 148,
    h: 54,
    lines: { en: ['AI'], bn: ['এআই'] },
  },
];

const EDGES = [
  // Orthogonal lattice
  ['programming', 'frontend', false],
  ['frontend', 'backend', false],
  ['database', 'architecture', true],
  ['architecture', 'system-design', true],
  ['devops', 'cybersecurity', false],
  ['cybersecurity', 'ai', false],
  ['programming', 'database', false],
  ['database', 'devops', false],
  ['frontend', 'architecture', true],
  ['architecture', 'cybersecurity', true],
  ['backend', 'system-design', false],
  ['system-design', 'ai', false],
  // Diagonal links connecting corners to the central architecture hub
  ['programming', 'architecture', true],
  ['backend', 'architecture', true],
  ['devops', 'architecture', true],
  ['ai', 'architecture', true],
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

export function HeroVisual() {
  const { lang } = useApp();

  const ariaLabel =
    lang === 'bn'
      ? 'সফটওয়্যার ইঞ্জিনিয়ারিং নলেজ ম্যাপ: প্রোগ্রামিং, ফ্রন্টএন্ড, ব্যাকএন্ড, ডাটাবেস, সফটওয়্যার আর্কিটেকচার, সিস্টেম ডিজাইন, ডেভঅপস, সাইবার সিকিউরিটি এবং এআই একে অপরের সাথে যুক্ত।'
      : 'Software Engineering Knowledge Map connecting Programming, Frontend, Backend, Database, Software Architecture, System Design, DevOps, Cybersecurity, and AI.';

  return (
    <figure className="hero-knowledge-map">
      <div className="kmap-header">
        <span className="kmap-title">
          {lang === 'bn'
            ? 'সফটওয়্যার ইঞ্জিনিয়ারিং নলেজ ম্যাপ'
            : 'Software Engineering Knowledge Map'}
        </span>
        <span className="kmap-meta tabular">
          {lang === 'bn' ? '৯টি মূল ক্ষেত্র' : '9 Core Domains'}
        </span>
      </div>

      <svg
        viewBox="0 0 540 340"
        className="kmap-svg"
        role="img"
        aria-label={ariaLabel}
      >
        {/* Interconnecting edges drawn behind nodes */}
        <g aria-hidden="true">
          {EDGES.map(([fromId, toId, isHubEdge]) => {
            const from = NODE_MAP[fromId];
            const to = NODE_MAP[toId];
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.cx}
                y1={from.cy}
                x2={to.cx}
                y2={to.cy}
                className={isHubEdge ? 'kmap-edge kmap-edge-hub' : 'kmap-edge'}
              />
            );
          })}
        </g>

        {/* Minimal domain nodes */}
        {NODES.map((node) => {
          const lines = node.lines[lang] || node.lines.en;
          const x = node.cx - node.w / 2;
          const y = node.cy - node.h / 2;

          return (
            <g key={node.id}>
              <rect
                x={x}
                y={y}
                width={node.w}
                height={node.h}
                rx={node.hub ? 12 : 8}
                className={node.hub ? 'kmap-node kmap-node-hub' : 'kmap-node'}
              />
              {lines.length === 1 ? (
                <text
                  x={node.cx}
                  y={node.cy + 4}
                  textAnchor="middle"
                  className={node.hub ? 'kmap-label kmap-label-hub' : 'kmap-label'}
                >
                  {lines[0]}
                </text>
              ) : (
                <>
                  <text
                    x={node.cx}
                    y={node.cy - 5}
                    textAnchor="middle"
                    className={node.hub ? 'kmap-label kmap-label-hub' : 'kmap-label'}
                  >
                    {lines[0]}
                  </text>
                  <text
                    x={node.cx}
                    y={node.cy + 13}
                    textAnchor="middle"
                    className={node.hub ? 'kmap-label kmap-label-hub' : 'kmap-label'}
                  >
                    {lines[1]}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
