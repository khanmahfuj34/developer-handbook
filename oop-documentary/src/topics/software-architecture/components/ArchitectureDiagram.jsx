import React from 'react';
import { useApp } from '../../../context/AppContext.jsx';

export function ArchitectureDiagram({ type }) {
  const { lang } = useApp();

  if (type === 'layered') {
    return (
      <figure className="diagram-frame">
        <div className="uml-scroll">
          <svg
            className="uml-svg"
            viewBox="0 0 680 270"
            role="img"
            aria-label="Layered Architecture diagram"
          >
            <defs>
              <marker id="arch-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            {[
              { y: 16, label: 'Presentation / Controller', sub: 'HTTP requests, validation, responses' },
              { y: 80, label: 'Application / Service', sub: 'Use cases & workflow orchestration' },
              { y: 144, label: 'Domain', sub: 'Core business rules & models' },
              { y: 208, label: 'Data Access / Repository', sub: 'Database queries & persistence' },
            ].map((layer, idx) => (
              <g key={layer.label}>
                <rect
                  x="110"
                  y={layer.y}
                  width="460"
                  height="46"
                  rx="8"
                  className={idx === 2 ? 'uml-node-box is-interface' : 'uml-node-box'}
                />
                <text x="340" y={layer.y + 20} textAnchor="middle" className="uml-class-name">
                  {layer.label}
                </text>
                <text x="340" y={layer.y + 36} textAnchor="middle" className="uml-edge-label">
                  {layer.sub}
                </text>
                {idx < 3 && (
                  <line
                    x1="340"
                    y1={layer.y + 46}
                    x2="340"
                    y2={layer.y + 64}
                    className="uml-edge"
                    markerEnd="url(#arch-arr)"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>
        <figcaption className="diagram-caption">
          <span>
            {lang === 'bn'
              ? 'Layered Architecture: request ওপর থেকে নিচের দিকে নির্দিষ্ট responsibility ধরে প্রবাহিত হয়।'
              : 'Layered Architecture: requests flow downward across focused responsibility layers.'}
          </span>
        </figcaption>
      </figure>
    );
  }

  if (type === 'clean') {
    return (
      <figure className="diagram-frame">
        <div className="uml-scroll">
          <svg
            className="uml-svg"
            viewBox="0 0 680 280"
            role="img"
            aria-label="Clean Architecture concentric diagram"
          >
            <defs>
              <marker id="clean-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            <ellipse cx="340" cy="140" rx="280" ry="122" className="uml-node-box" />
            <ellipse cx="340" cy="140" rx="210" ry="92" className="uml-node-box" />
            <ellipse cx="340" cy="140" rx="140" ry="62" className="uml-node-box" />
            <ellipse cx="340" cy="140" rx="74" ry="34" className="uml-node-box is-interface" />

            <text x="340" y="38" textAnchor="middle" className="uml-edge-label">Frameworks &amp; Drivers (DB, Web, UI)</text>
            <text x="340" y="68" textAnchor="middle" className="uml-edge-label">Interface Adapters (Controllers, Repos)</text>
            <text x="340" y="96" textAnchor="middle" className="uml-edge-label">Use Cases</text>
            <text x="340" y="144" textAnchor="middle" className="uml-class-name">Entities</text>

            <line x1="72" y1="140" x2="255" y2="140" className="uml-edge" markerEnd="url(#clean-arr)" />
            <line x1="608" y1="140" x2="425" y2="140" className="uml-edge" markerEnd="url(#clean-arr)" />
            <text x="165" y="130" textAnchor="middle" className="uml-stereotype">dependencies inward</text>
            <text x="515" y="130" textAnchor="middle" className="uml-stereotype">dependencies inward</text>
          </svg>
        </div>
        <figcaption className="diagram-caption">
          <span>
            {lang === 'bn'
              ? 'Clean Architecture: সব dependency বাইরের স্তর থেকে ভেতরের Entities / Domain-এর দিকে নির্দেশ করে।'
              : 'Clean Architecture: all dependencies point inward toward Entities and core business rules.'}
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="diagram-frame">
      <div className="uml-scroll">
        <svg
          className="uml-svg"
          viewBox="0 0 720 240"
          role="img"
          aria-label="Hexagonal Architecture Ports and Adapters diagram"
        >
          <defs>
            <marker id="hex-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          {/* Driving adapters */}
          <rect x="20" y="34" width="150" height="58" rx="8" className="uml-node-box" />
          <text x="95" y="60" textAnchor="middle" className="uml-class-name">HTTP / CLI</text>
          <text x="95" y="76" textAnchor="middle" className="uml-edge-label">Driving Adapter</text>

          <rect x="20" y="138" width="150" height="58" rx="8" className="uml-node-box" />
          <text x="95" y="164" textAnchor="middle" className="uml-class-name">Unit Tests</text>
          <text x="95" y="180" textAnchor="middle" className="uml-edge-label">Driving Adapter</text>

          {/* Center Hexagon */}
          <polygon
            points="270,38 450,38 500,115 450,192 270,192 220,115"
            className="uml-node-box is-interface"
          />
          <text x="360" y="102" textAnchor="middle" className="uml-class-name">Application Core</text>
          <text x="360" y="122" textAnchor="middle" className="uml-stereotype">&lt;&lt;ports / contracts&gt;&gt;</text>
          <text x="360" y="142" textAnchor="middle" className="uml-edge-label">Checkout &amp; Rules</text>

          {/* Driven adapters */}
          <rect x="550" y="34" width="150" height="58" rx="8" className="uml-node-box" />
          <text x="625" y="60" textAnchor="middle" className="uml-class-name">Stripe / Fake</text>
          <text x="625" y="76" textAnchor="middle" className="uml-edge-label">Payment Adapter</text>

          <rect x="550" y="138" width="150" height="58" rx="8" className="uml-node-box" />
          <text x="625" y="164" textAnchor="middle" className="uml-class-name">MySQL / Memory</text>
          <text x="625" y="180" textAnchor="middle" className="uml-edge-label">Order Adapter</text>

          <line x1="170" y1="63" x2="245" y2="95" className="uml-edge" markerEnd="url(#hex-arr)" />
          <line x1="170" y1="167" x2="245" y2="135" className="uml-edge" markerEnd="url(#hex-arr)" />
          <line x1="550" y1="63" x2="475" y2="95" className="uml-edge" markerEnd="url(#hex-arr)" />
          <line x1="550" y1="167" x2="475" y2="135" className="uml-edge" markerEnd="url(#hex-arr)" />
        </svg>
      </div>
      <figcaption className="diagram-caption">
        <span>
          {lang === 'bn'
            ? 'Hexagonal Architecture: Application Core কেন্দ্রে থাকে এবং Port ও Adapter দিয়ে বাইরের সিস্টেমের সাথে যুক্ত হয়।'
            : 'Hexagonal Architecture: the core stays centered, communicating with external systems via ports and adapters.'}
        </span>
      </figcaption>
    </figure>
  );
}
