import React from 'react';

const JS_KEYWORDS = new Set([
  'class', 'extends', 'constructor', 'new', 'function', 'return', 'const', 'let', 'var',
  'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'throw',
  'try', 'catch', 'finally', 'true', 'false', 'null', 'undefined', 'this', 'super',
  'typeof', 'instanceof', 'import', 'export', 'default', 'async', 'await', 'static', 'get', 'set',
]);

const C_KEYWORDS = new Set([
  'struct', 'typedef', 'const', 'static', 'extern', 'void', 'int', 'double', 'float',
  'char', 'bool', 'size_t', 'long', 'short', 'unsigned', 'signed', 'if', 'else',
  'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'return', 'sizeof',
  'NULL', 'true', 'false', 'enum', 'union', 'include', 'define',
]);

const PHP_KEYWORDS = new Set([
  'class', 'interface', 'abstract', 'trait', 'extends', 'implements', 'final', 'readonly',
  'public', 'private', 'protected', 'static', 'function', 'fn', 'return', 'new', 'throw',
  'try', 'catch', 'finally', 'if', 'else', 'elseif', 'foreach', 'for', 'while', 'switch',
  'case', 'match', 'break', 'continue', 'true', 'false', 'null', 'void', 'int', 'float',
  'string', 'bool', 'array', 'object', 'mixed', 'self', 'parent', 'namespace', 'use',
  'echo', 'enum', 'declare', 'strict_types', 'InvalidArgumentException', 'RuntimeException',
]);

const TOKEN_PATTERNS = {
  javascript:
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?]+)/g,
  c:
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#\s*[a-z]+(?:[^\n]*)?|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?f?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?]+)/gm,
  php:
    /(<\?php|\?>|\/\/[^\n]*|\/\*[\s\S]*?\*\/|#(?!\[)[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?@\\]+)/g,
};

function classifyToken(token, language) {
  if (!token) return null;

  if (language === 'php' && (token === '<?php' || token === '?>')) {
    return 'tok-tag';
  }
  if (token.startsWith('//') || token.startsWith('/*')) {
    return 'tok-cm';
  }
  if (language === 'c' && /^\s*#\s*[a-z]+/.test(token)) {
    return 'tok-preproc';
  }
  if (language === 'php' && token.startsWith('#') && !token.startsWith('#[')) {
    return 'tok-cm';
  }
  if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
    return 'tok-str';
  }
  if (language === 'php' && token.startsWith('$')) {
    return 'tok-var';
  }
  if (language === 'javascript' && /^#[A-Za-z_]\w*$/.test(token)) {
    return 'tok-priv';
  }
  if (/^\d+(?:\.\d+)?f?$/.test(token)) {
    return 'tok-num';
  }

  const kwSet =
    language === 'c' ? C_KEYWORDS : language === 'php' ? PHP_KEYWORDS : JS_KEYWORDS;

  if (kwSet.has(token)) {
    return 'tok-kw';
  }
  if (/^[A-Z][A-Za-z0-9_]*$/.test(token) && token.length > 1) {
    return 'tok-type';
  }
  if (/^[{}()[\].,;:+\-*/%=<>!&|?@\\]+$/.test(token)) {
    return 'tok-op';
  }
  return null;
}

export function highlightLine(line, language, lineIdx) {
  const regex = new RegExp(TOKEN_PATTERNS[language]?.source || TOKEN_PATTERNS.javascript.source, 'g');
  const nodes = [];
  let lastIndex = 0;
  let match;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = classifyToken(token, language);

    // Highlight function/method call names cleanly when not already a keyword or type
    if (!cls && /^[A-Za-z_]\w*$/.test(token)) {
      const rest = line.slice(regex.lastIndex);
      if (/^\s*\(/.test(rest)) {
        cls = 'tok-fn';
      }
    }

    if (cls) {
      nodes.push(
        <span key={`${lineIdx}-${tokenIdx++}`} className={cls}>
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes.length > 0 ? nodes : ' ';
}

export function highlightCode(code, language = 'javascript') {
  const safeCode = (code || '').replace(/\r\n/g, '\n');
  const lines = safeCode.split('\n');
  return lines.map((line, idx) => highlightLine(line, language, idx));
}
