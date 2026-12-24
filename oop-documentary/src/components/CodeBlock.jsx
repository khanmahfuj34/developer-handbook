import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { highlightCode } from '../utils/syntaxHighlight.jsx';
import { useApp } from '../context/AppContext.jsx';

const LANG_LABELS = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  c: 'C',
  php: 'PHP',
  blade: 'Blade',
  bash: 'Bash',
  env: 'Env',
  sql: 'SQL',
  json: 'JSON',
  tree: 'Structure',
  http: 'HTTP',
};

export function CodeBlock({ code, language = 'javascript', title }) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const highlightedLines = useMemo(() => highlightCode(code, language), [code, language]);
  const lineCount = highlightedLines.length;

  const handleCopy = async () => {
    const text = code || '';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-card">
      <div className="code-card-header">
        <div className="code-header-left">
          <span className={`code-lang-pill lang-${language}`}>
            {LANG_LABELS[language] || language}
          </span>
          {title && <span className="code-title">{title}</span>}
        </div>

        <div className="code-header-right">
          <span className="code-lines-meta tabular">
            {lineCount} {t.linesLabel}
          </span>
          <button
            type="button"
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
            aria-label={copied ? t.copiedCode : t.copyCode}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? t.copiedCode : t.copyCode}</span>
          </button>
        </div>
      </div>

      <div className="code-scroll">
        <pre className="code-pre">
          <code>
            {highlightedLines.map((lineNodes, idx) => (
              <div key={idx} className="code-line">
                <span className="line-num" aria-hidden="true">
                  {idx + 1}
                </span>
                <span className="line-content">{lineNodes}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
