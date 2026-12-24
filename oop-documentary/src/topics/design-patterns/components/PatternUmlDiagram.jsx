import React from 'react';
import { useApp } from '../../../context/AppContext.jsx';

function anchorPoint(node, target) {
  const cx = node.x + node.w / 2;
  const cy = node.y + node.h / 2;
  const tx = target.x + target.w / 2;
  const ty = target.y + target.h / 2;
  const dx = tx - cx;
  const dy = ty - cy;

  if (Math.abs(dx) * node.h > Math.abs(dy) * node.w) {
    return dx >= 0 ? { x: node.x + node.w, y: cy } : { x: node.x, y: cy };
  }
  return dy >= 0 ? { x: cx, y: node.y + node.h } : { x: cx, y: node.y };
}

export function PatternUmlDiagram({ uml, patternName }) {
  const { lang, t } = useApp();
  const nodeMap = Object.fromEntries(uml.nodes.map((n) => [n.id, n]));

  return (
    <figure className="diagram-frame">
      <div className="uml-scroll">
        <svg
          className="uml-svg"
          viewBox={uml.viewBox}
          role="img"
          aria-label={`${patternName} UML Class Diagram`}
        >
          <defs>
            <marker id="uml-open-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
              <path d="M1,1 L11,6 L1,11 z" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            </marker>
            <marker id="uml-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
            <marker id="uml-diamond" viewBox="0 0 14 10" refX="1" refY="5" markerWidth="11" markerHeight="9" orient="auto">
              <path d="M1,5 L7,1 L13,5 L7,9 z" fill="var(--accent)" stroke="var(--accent)" strokeWidth="1" />
            </marker>
          </defs>

          {/* Relationship Edges */}
          {uml.edges.map((edge, idx) => {
            const fromNode = nodeMap[edge.from];
            const toNode = nodeMap[edge.to];
            if (!fromNode || !toNode) return null;
            const p1 = anchorPoint(fromNode, toNode);
            const p2 = anchorPoint(toNode, fromNode);
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;
            const isDashed = edge.type === 'implements' || edge.type === 'creates';
            const markerEnd =
              edge.type === 'extends' || edge.type === 'implements'
                ? 'url(#uml-open-tri)'
                : 'url(#uml-arrow)';
            const markerStart = edge.type === 'has' ? 'url(#uml-diamond)' : undefined;

            return (
              <g key={idx}>
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  className="uml-edge"
                  strokeDasharray={isDashed ? '6 4' : undefined}
                  markerStart={markerStart}
                  markerEnd={markerEnd}
                />
                {edge.label && (
                  <g>
                    <rect
                      x={mx - edge.label.length * 3.8 - 6}
                      y={my - 10}
                      width={edge.label.length * 7.6 + 12}
                      height={18}
                      rx="4"
                      className="uml-label-bg"
                    />
                    <text x={mx} y={my + 3} textAnchor="middle" className="uml-edge-label">
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* UML Class Nodes */}
          {uml.nodes.map((node) => {
            const hasStereotype = Boolean(node.stereotype);
            const headerH = hasStereotype ? 40 : 28;
            const fieldsH = node.fields.length ? node.fields.length * 16 + 10 : 0;
            const isInterface = hasStereotype && node.stereotype.includes('interface');
            const isAbstract = hasStereotype && node.stereotype.includes('abstract');

            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect
                  width={node.w}
                  height={node.h}
                  rx="6"
                  className={`uml-node-box ${isInterface ? 'is-interface' : ''} ${isAbstract ? 'is-abstract' : ''}`}
                />
                <rect
                  width={node.w}
                  height={headerH}
                  rx="6"
                  className={`uml-node-header ${isInterface ? 'is-interface' : ''}`}
                />
                <line x1="0" y1={headerH} x2={node.w} y2={headerH} className="uml-divider" />
                {hasStereotype && (
                  <text x={node.w / 2} y={14} textAnchor="middle" className="uml-stereotype">
                    {node.stereotype}
                  </text>
                )}
                <text
                  x={node.w / 2}
                  y={hasStereotype ? 31 : 19}
                  textAnchor="middle"
                  className="uml-class-name"
                >
                  {node.title}
                </text>

                {node.fields.map((field, fIdx) => (
                  <text key={fIdx} x={10} y={headerH + 16 + fIdx * 16} className="uml-member">
                    {field}
                  </text>
                ))}

                {fieldsH > 0 && node.methods.length > 0 && (
                  <line
                    x1="0"
                    y1={headerH + fieldsH}
                    x2={node.w}
                    y2={headerH + fieldsH}
                    className="uml-divider"
                  />
                )}

                {node.methods.map((method, mIdx) => (
                  <text
                    key={mIdx}
                    x={10}
                    y={headerH + fieldsH + 16 + mIdx * 16}
                    className="uml-member"
                  >
                    {method}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="diagram-caption">
        <span>{uml.caption[lang]}</span>
        <div className="uml-legend" aria-hidden="true">
          <span>──▷ {t.umlLegendExtends}</span>
          <span>┄┄▷ {t.umlLegendImplements}</span>
          <span>◆──→ {t.umlLegendHas}</span>
          <span>┄┄→ {t.umlLegendCreates}</span>
        </div>
      </figcaption>
    </figure>
  );
}
