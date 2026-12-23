import React from 'react';
import { useApp } from '../../context/AppContext.jsx';

const HUB_CX = 380;
const HUB_CY = 232;

const RADIAL_CARDS = [
  {
    id: 'architecture',
    x: 265,
    y: 14,
    w: 230,
    h: 64,
    accent: true,
    icon: 'layers',
    title: { en: ['Software', 'Architecture'], bn: ['সফটওয়্যার', 'আর্কিটেকচার'] },
    pin: { x: 380, y: 84 },
    spoke: 'M380,170 L380,89',
  },
  {
    id: 'programming',
    x: 18,
    y: 58,
    w: 206,
    h: 64,
    icon: 'code',
    title: { en: ['Programming'], bn: ['প্রোগ্রামিং'] },
    sub: { en: 'Languages, DSA, OOP', bn: 'ভাষা, DSA, OOP' },
    pin: { x: 232, y: 108 },
    spoke: 'M324,186 Q296,120 237,110',
  },
  {
    id: 'frontend',
    x: 532,
    y: 58,
    w: 214,
    h: 64,
    icon: 'monitor',
    title: { en: ['Frontend Dev'], bn: ['ফ্রন্টএন্ড'] },
    sub: { en: 'Web, UI/UX, Performance', bn: 'ওয়েব, UI/UX, গতি' },
    pin: { x: 524, y: 108 },
    spoke: 'M436,186 Q464,120 519,110',
  },
  {
    id: 'database',
    x: 8,
    y: 164,
    w: 206,
    h: 64,
    icon: 'database',
    title: { en: ['Database'], bn: ['ডাটাবেস'] },
    sub: { en: 'SQL, NoSQL, Design', bn: 'SQL, NoSQL, ডিজাইন' },
    pin: { x: 222, y: 196 },
    spoke: 'M316,216 Q270,196 227,196',
  },
  {
    id: 'backend',
    x: 540,
    y: 164,
    w: 212,
    h: 64,
    icon: 'server',
    title: { en: ['Backend Dev'], bn: ['ব্যাকএন্ড'] },
    sub: { en: 'APIs, Microservices', bn: 'API, সার্ভিসেস, ডিজাইন' },
    pin: { x: 532, y: 196 },
    spoke: 'M444,216 Q490,196 527,196',
  },
  {
    id: 'devops',
    x: 18,
    y: 270,
    w: 206,
    h: 64,
    icon: 'infinity',
    title: { en: ['DevOps'], bn: ['ডেভঅপস'] },
    sub: { en: 'CI/CD, Cloud, Deploy', bn: 'CI/CD, ক্লাউড, ডিপ্লয়' },
    pin: { x: 232, y: 292 },
    spoke: 'M318,256 Q274,290 237,292',
  },
  {
    id: 'system-design',
    x: 532,
    y: 270,
    w: 214,
    h: 64,
    icon: 'network',
    title: { en: ['System Design'], bn: ['সিস্টেম ডিজাইন'] },
    sub: { en: 'Scalability, Reliability', bn: 'স্কেলেবিলিটি, নির্ভরতা' },
    pin: { x: 524, y: 292 },
    spoke: 'M442,256 Q486,290 519,292',
  },
  {
    id: 'cybersecurity',
    x: 78,
    y: 378,
    w: 248,
    h: 64,
    icon: 'shield',
    title: { en: ['Cybersecurity'], bn: ['সাইবার সিকিউরিটি'] },
    sub: { en: 'Security, OWASP, Safety', bn: 'নিরাপত্তা, OWASP, সুরক্ষা' },
    pin: { x: 270, y: 370 },
    spoke: 'M340,290 Q306,336 274,366',
  },
  {
    id: 'ai',
    x: 428,
    y: 378,
    w: 254,
    h: 64,
    icon: 'cpu',
    title: { en: ['AI & Machine Learning'], bn: ['এআই ও মেশিন লার্নিং'] },
    sub: { en: 'Fundamentals, Tools', bn: 'মূল ধারণা, টুলস, ব্যবহার' },
    pin: { x: 486, y: 370 },
    spoke: 'M420,290 Q454,336 482,366',
  },
];

function NodeIcon({ name, x, y }) {
  return (
    <g transform={`translate(${x}, ${y})`} className="kmap-icon" aria-hidden="true">
      {name === 'layers' && (
        <>
          <polygon points="14,3 25,9 14,15 3,9" className="kmap-icon-stroke" />
          <polyline points="3,15 14,21 25,15" className="kmap-icon-stroke" />
          <polyline points="3,20 14,26 25,20" className="kmap-icon-stroke" />
        </>
      )}
      {name === 'code' && (
        <>
          <polyline points="9,8 3,14 9,20" className="kmap-icon-stroke" />
          <polyline points="19,8 25,14 19,20" className="kmap-icon-stroke" />
          <line x1="16" y1="6" x2="12" y2="22" className="kmap-icon-stroke" />
        </>
      )}
      {name === 'monitor' && (
        <>
          <rect x="3" y="5" width="22" height="14" rx="2.5" className="kmap-icon-stroke" />
          <line x1="14" y1="19" x2="14" y2="23" className="kmap-icon-stroke" />
          <line x1="9" y1="23" x2="19" y2="23" className="kmap-icon-stroke" />
        </>
      )}
      {name === 'database' && (
        <>
          <ellipse cx="14" cy="7" rx="9" ry="3.6" className="kmap-icon-stroke" />
          <path d="M5,7 V14 C5,16 9,17.6 14,17.6 C19,17.6 23,16 23,14 V7" className="kmap-icon-stroke" />
          <path d="M5,14 V21 C5,23 9,24.6 14,24.6 C19,24.6 23,23 23,21 V14" className="kmap-icon-stroke" />
        </>
      )}
      {name === 'server' && (
        <>
          <rect x="4" y="5" width="20" height="8" rx="2" className="kmap-icon-stroke" />
          <rect x="4" y="15" width="20" height="8" rx="2" className="kmap-icon-stroke" />
          <circle cx="9" cy="9" r="1.2" className="kmap-icon-fill" />
          <circle cx="9" cy="19" r="1.2" className="kmap-icon-fill" />
        </>
      )}
      {name === 'infinity' && (
        <path
          d="M9,18 C5.5,18 3,16 3,14 C3,12 5.5,10 9,10 C12.5,10 15.5,18 19,18 C22.5,18 25,16 25,14 C25,12 22.5,10 19,10 C15.5,10 12.5,18 9,18 Z"
          className="kmap-icon-stroke"
        />
      )}
      {name === 'network' && (
        <>
          <circle cx="14" cy="14" r="3" className="kmap-icon-fill" />
          <circle cx="6" cy="7" r="2.2" className="kmap-icon-stroke" />
          <circle cx="22" cy="7" r="2.2" className="kmap-icon-stroke" />
          <circle cx="6" cy="21" r="2.2" className="kmap-icon-stroke" />
          <circle cx="22" cy="21" r="2.2" className="kmap-icon-stroke" />
          <line x1="8" y1="8.5" x2="11.8" y2="12" className="kmap-icon-stroke" />
          <line x1="20" y1="8.5" x2="16.2" y2="12" className="kmap-icon-stroke" />
          <line x1="8" y1="19.5" x2="11.8" y2="16" className="kmap-icon-stroke" />
          <line x1="20" y1="19.5" x2="16.2" y2="16" className="kmap-icon-stroke" />
        </>
      )}
      {name === 'shield' && (
        <>
          <path
            d="M14,3 L23,6.5 V13.5 C23,19.2 19,23.2 14,25 C9,23.2 5,19.2 5,13.5 V6.5 Z"
            className="kmap-icon-stroke"
          />
          <polyline points="10,14 13,17 18.5,11" className="kmap-icon-stroke" />
        </>
      )}
      {name === 'cpu' && (
        <>
          <rect x="8" y="8" width="12" height="12" rx="2" className="kmap-icon-stroke" />
          <rect x="11.5" y="11.5" width="5" height="5" rx="1" className="kmap-icon-fill" />
          <line x1="11" y1="4" x2="11" y2="8" className="kmap-icon-stroke" />
          <line x1="17" y1="4" x2="17" y2="8" className="kmap-icon-stroke" />
          <line x1="11" y1="20" x2="11" y2="24" className="kmap-icon-stroke" />
          <line x1="17" y1="20" x2="17" y2="24" className="kmap-icon-stroke" />
          <line x1="4" y1="11" x2="8" y2="11" className="kmap-icon-stroke" />
          <line x1="4" y1="17" x2="8" y2="17" className="kmap-icon-stroke" />
          <line x1="20" y1="11" x2="24" y2="11" className="kmap-icon-stroke" />
          <line x1="20" y1="17" x2="24" y2="17" className="kmap-icon-stroke" />
        </>
      )}
    </g>
  );
}

export function HeroVisual() {
  const { lang } = useApp();

  const ariaLabel =
    lang === 'bn'
      ? 'সফটওয়্যার ইঞ্জিনিয়ারিং নলেজ ম্যাপ: কেন্দ্রীয় প্ল্যাটফর্মের সাথে প্রোগ্রামিং, ফ্রন্টএন্ড, ব্যাকএন্ড, ডাটাবেস, সফটওয়্যার আর্কিটেকচার, সিস্টেম ডিজাইন, ডেভঅপস, সাইবার সিকিউরিটি এবং এআই যুক্ত।'
      : 'Software Engineering Knowledge Map connecting a central core hub to Programming, Frontend Development, Backend Development, Database, Software Architecture, System Design, DevOps, Cybersecurity, and AI & Machine Learning.';

  return (
    <figure className="hero-knowledge-map">
      <svg
        viewBox="0 0 760 460"
        className="kmap-svg"
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <filter id="kmap-card-shadow" x="-12%" y="-16%" width="124%" height="140%">
            <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* Subtle concentric orbital rings */}
        <circle cx={HUB_CX} cy={HUB_CY} r="96" className="kmap-orbit" aria-hidden="true" />
        <circle cx={HUB_CX} cy={HUB_CY} r="138" className="kmap-orbit" aria-hidden="true" />

        {/* Curved radial spokes + open circular pins */}
        <g aria-hidden="true">
          {RADIAL_CARDS.map((card) => (
            <g key={`spoke-${card.id}`}>
              <path d={card.spoke} className="kmap-spoke" />
              <circle cx={card.pin.x} cy={card.pin.y} r="4.5" className="kmap-pin" />
            </g>
          ))}
        </g>

        {/* Central hexagon hub with stacked layers */}
        <g transform={`translate(${HUB_CX}, ${HUB_CY})`} aria-hidden="true">
          <polygon
            points="0,-54 56,-24 56,34 0,64 -56,34 -56,-24"
            className="kmap-hex-base"
          />
          <polygon
            points="0,-60 56,-30 56,24 0,54 -56,24 -56,-30"
            className="kmap-hex"
          />
          {/* Isometric stacked layers inside the hexagon */}
          <polyline
            points="-26,12 0,25 26,12"
            className="kmap-hex-layer-line"
          />
          <polyline
            points="-26,0 0,13 26,0"
            className="kmap-hex-layer-line"
          />
          <polygon
            points="0,-28 28,-13 0,2 -28,-13"
            className="kmap-hex-layer-top"
          />
        </g>

        {/* 9 Surrounding Domain Cards */}
        {RADIAL_CARDS.map((card) => {
          const titleLines = card.title[lang] || card.title.en;
          const subText = card.sub ? card.sub[lang] || card.sub.en : null;
          const textX = card.x + 56;
          const iconX = card.x + 18;
          const iconY = card.y + (card.h - 28) / 2;

          return (
            <g key={card.id} filter="url(#kmap-card-shadow)">
              <rect
                x={card.x}
                y={card.y}
                width={card.w}
                height={card.h}
                rx="14"
                className={card.accent ? 'kmap-card kmap-card-accent' : 'kmap-card'}
              />
              <NodeIcon name={card.icon} x={iconX} y={iconY} />

              {titleLines.length === 2 ? (
                <>
                  <text x={textX} y={card.y + 27} className="kmap-card-title">
                    {titleLines[0]}
                  </text>
                  <text x={textX} y={card.y + 46} className="kmap-card-title">
                    {titleLines[1]}
                  </text>
                </>
              ) : (
                <>
                  <text x={textX} y={card.y + 28} className="kmap-card-title">
                    {titleLines[0]}
                  </text>
                  {subText && (
                    <text x={textX} y={card.y + 47} className="kmap-card-sub">
                      {subText}
                    </text>
                  )}
                </>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
