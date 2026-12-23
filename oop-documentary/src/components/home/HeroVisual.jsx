import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';

const CODE_SAMPLES = {
  js: {
    label: 'JavaScript',
    code: `class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}`,
  },
  php: {
    label: 'PHP 8+',
    code: `final class BankAccount {
  private float $balance = 0;

  public function deposit(float $amount): void {
    if ($amount > 0) $this->balance += $amount;
  }

  public function getBalance(): float {
    return $this->balance;
  }
}`,
  },
  c: {
    label: 'C (Struct)',
    code: `typedef struct {
  double balance;
} BankAccount;

void account_deposit(BankAccount *acc, double amount) {
  if (amount > 0) acc->balance += amount;
}

double account_balance(const BankAccount *acc) {
  return acc->balance;
}`,
  },
};

export function HeroVisual() {
  const { lang } = useApp();
  const [activeLang, setActiveLang] = useState('js');

  const diagramLabel =
    lang === 'bn'
      ? 'OOP Core থেকে SOLID, Design Patterns এবং Software Architecture পর্যন্ত ৪ স্তরের শেখার ডায়াগ্রাম'
      : 'Four-layer architecture progression diagram from OOP Core to SOLID Principles, Design Patterns, and Software Architecture';

  return (
    <div className="hero-workbench">
      <div className="hero-diagram-pane">
        <div className="hero-diagram-bar">
          <span className="hero-diagram-caption">
            {lang === 'bn' ? 'আর্কিটেকচার অগ্রগতি' : 'Architecture Progression'}
          </span>
          <span className="hero-diagram-meta tabular">Parts 01 to 08</span>
        </div>

        <svg
          viewBox="0 0 420 184"
          className="hero-stack-svg"
          role="img"
          aria-label={diagramLabel}
        >
          {/* Connection rails */}
          <line x1="210" y1="40" x2="210" y2="148" className="hv-rail" />

          {/* Layer 4: Software Architecture */}
          <rect x="28" y="14" width="364" height="32" rx="6" className="hv-layer hv-layer-accent" />
          <text x="46" y="34" className="hv-text-strong">
            04  Software Architecture
          </text>
          <text x="374" y="34" textAnchor="end" className="hv-text-meta">
            Clean, Hexagonal, DDD
          </text>

          {/* Layer 3: Design Patterns */}
          <rect x="44" y="56" width="332" height="32" rx="6" className="hv-layer" />
          <text x="62" y="76" className="hv-text-main">
            03  Design Patterns
          </text>
          <text x="358" y="76" textAnchor="end" className="hv-text-muted">
            22 Classic Patterns
          </text>

          {/* Layer 2: SOLID Principles */}
          <rect x="60" y="98" width="300" height="32" rx="6" className="hv-layer" />
          <text x="78" y="118" className="hv-text-main">
            02  SOLID Principles
          </text>
          <text x="342" y="118" textAnchor="end" className="hv-text-muted">
            SRP, OCP, LSP, ISP, DIP
          </text>

          {/* Layer 1: OOP Core Concepts */}
          <rect x="76" y="140" width="268" height="32" rx="6" className="hv-layer" />
          <text x="94" y="160" className="hv-text-main">
            01  OOP Core Concepts
          </text>
          <text x="326" y="160" textAnchor="end" className="hv-text-muted">
            4 Pillars &amp; Relations
          </text>
        </svg>
      </div>

      <div className="hero-code-pane">
        <div className="hero-code-tabs" role="tablist" aria-label="Code language preview">
          {Object.entries(CODE_SAMPLES).map(([key, sample]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeLang === key}
              className={`hero-code-tab ${activeLang === key ? 'is-active' : ''}`}
              onClick={() => setActiveLang(key)}
            >
              {sample.label}
            </button>
          ))}
        </div>
        <pre className="hero-code-pre">
          <code>{CODE_SAMPLES[activeLang].code}</code>
        </pre>
      </div>
    </div>
  );
}
