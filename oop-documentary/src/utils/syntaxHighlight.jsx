import React from 'react';

const JS_KEYWORDS = new Set([
  'class', 'extends', 'constructor', 'new', 'function', 'return', 'const', 'let', 'var',
  'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'throw',
  'try', 'catch', 'finally', 'true', 'false', 'null', 'undefined', 'this', 'super',
  'typeof', 'instanceof', 'import', 'export', 'default', 'async', 'await', 'static', 'get', 'set',
]);

const TS_KEYWORDS = new Set([
  ...JS_KEYWORDS,
  'interface', 'type', 'implements', 'readonly', 'private', 'public', 'protected',
  'abstract', 'enum', 'namespace', 'as', 'from', 'void', 'string', 'number', 'boolean',
  'any', 'unknown', 'never', 'declare', 'module', 'override', 'keyof',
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

const SQL_KEYWORDS = new Set([
  'SELECT', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'DELETE', 'FROM', 'WHERE', 'AND', 'OR',
  'ORDER', 'BY', 'LIMIT', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'ON', 'AS', 'CREATE', 'TABLE',
  'NULL', 'NOT', 'TRUE', 'FALSE', 'SET', 'GROUP', 'HAVING', 'DISTINCT', 'ASC', 'DESC',
]);

const HTTP_METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);

const TOKEN_PATTERNS = {
  javascript:
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?]+)/g,
  typescript:
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?]+)/g,
  c:
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#\s*[a-z]+(?:[^\n]*)?|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?f?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?]+)/gm,
  php:
    /(<\?php|\?>|\/\/[^\n]*|\/\*[\s\S]*?\*\/|#(?!\[)[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\$[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b|[{}()[\].,;:+\-*/%=<>!&|?@\\]+)/g,
  sql:
    /(--[^\n]*|'(?:''|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[().,;=<>!+\-*/]+)/g,
  json:
    /("(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?\b|[{}\[\]:,]+)/g,
};

function classifyToken(token, language, rest) {
  if (!token) return null;

  if (language === 'json') {
    if (token.startsWith('"')) {
      return /^\s*:/.test(rest) ? 'tok-var' : 'tok-str';
    }
    if (token === 'true' || token === 'false' || token === 'null') {
      return 'tok-kw';
    }
    if (/^-?\d/.test(token)) {
      return 'tok-num';
    }
    return 'tok-op';
  }

  if (language === 'sql') {
    if (token.startsWith('--')) return 'tok-cm';
    if (token.startsWith("'")) return 'tok-str';
    if (/^\d+(?:\.\d+)?$/.test(token)) return 'tok-num';
    if (SQL_KEYWORDS.has(token.toUpperCase())) return 'tok-kw';
    if (/^[().,;=<>!+\-*/]+$/.test(token)) return 'tok-op';
    return null;
  }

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
  if (language === 'typescript' && /^@[A-Za-z_]\w*$/.test(token)) {
    return 'tok-preproc';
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
    language === 'c'
      ? C_KEYWORDS
      : language === 'php'
      ? PHP_KEYWORDS
      : language === 'typescript'
      ? TS_KEYWORDS
      : JS_KEYWORDS;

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

function highlightTreeLine(line, lineIdx) {
  const regex = /([│├└─]+|#[^\n]*|[A-Za-z0-9._-]+\/)/g;
  const nodes = [];
  let lastIndex = 0;
  let match;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = 'tok-type';
    if (/^[│├└─]+$/.test(token)) cls = 'tok-cm';
    else if (token.startsWith('#')) cls = 'tok-cm';
    nodes.push(
      <span key={`${lineIdx}-${tokenIdx++}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes.length > 0 ? nodes : ' ';
}

function highlightHttpLine(line, lineIdx) {
  const trimmed = line.trim();
  const match = /^([A-Z]+)(\s+)(\S+)(.*)$/.exec(trimmed);
  if (match && HTTP_METHODS.has(match[1])) {
    return [
      <span key={`${lineIdx}-m`} className="tok-kw">
        {match[1]}
      </span>,
      match[2],
      <span key={`${lineIdx}-u`} className="tok-str">
        {match[3]}
      </span>,
      match[4],
    ];
  }
  const headerMatch = /^([A-Za-z-]+)(:\s*)(.*)$/.exec(line);
  if (headerMatch) {
    return [
      <span key={`${lineIdx}-hk`} className="tok-var">
        {headerMatch[1]}
      </span>,
      <span key={`${lineIdx}-hc`} className="tok-op">
        {headerMatch[2]}
      </span>,
      headerMatch[3],
    ];
  }
  return line || ' ';
}

function highlightBladeLine(line, lineIdx) {
  const regex = /(@[A-Za-z_]+|\{\{|\}\}|<\/?[A-Za-z0-9-]+|>|\$[A-Za-z_]\w*)/g;
  const nodes = [];
  let lastIndex = 0;
  let match;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = 'tok-tag';
    if (token.startsWith('@')) cls = 'tok-kw';
    else if (token === '{{' || token === '}}') cls = 'tok-op';
    else if (token.startsWith('$')) cls = 'tok-var';
    nodes.push(
      <span key={`${lineIdx}-${tokenIdx++}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes.length > 0 ? nodes : ' ';
}

function highlightBashLine(line, lineIdx) {
  const trimmed = line.trim();
  if (trimmed.startsWith('#')) {
    return [
      <span key={`${lineIdx}-cm`} className="tok-cm">
        {line}
      </span>,
    ];
  }
  const regex = /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|--?[A-Za-z0-9_-]+|\b(?:php|artisan|composer|npm|cd|sudo)\b)/g;
  const nodes = [];
  let lastIndex = 0;
  let match;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = 'tok-kw';
    if (token.startsWith('#')) cls = 'tok-cm';
    else if (token.startsWith('"') || token.startsWith("'")) cls = 'tok-str';
    else if (token.startsWith('-')) cls = 'tok-op';
    nodes.push(
      <span key={`${lineIdx}-${tokenIdx++}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes.length > 0 ? nodes : ' ';
}

function highlightEnvLine(line, lineIdx) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) {
    return trimmed.startsWith('#') ? (
      <span key={`${lineIdx}-cm`} className="tok-cm">
        {line}
      </span>
    ) : (
      ' '
    );
  }
  const match = /^([A-Za-z_][A-Za-z0-9_]*)(=)(.*)$/.exec(line);
  if (!match) return line;
  const val = match[3];
  let valCls = 'tok-str';
  if (/^(true|false|null)$/i.test(val.trim())) valCls = 'tok-kw';
  else if (/^-?\d+(?:\.\d+)?$/.test(val.trim())) valCls = 'tok-num';
  return [
    <span key={`${lineIdx}-k`} className="tok-var">
      {match[1]}
    </span>,
    <span key={`${lineIdx}-eq`} className="tok-op">
      {match[2]}
    </span>,
    <span key={`${lineIdx}-v`} className={valCls}>
      {val}
    </span>,
  ];
}

export function highlightLine(line, language, lineIdx) {
  if (language === 'tree') {
    return highlightTreeLine(line, lineIdx);
  }
  if (language === 'http') {
    return highlightHttpLine(line, lineIdx);
  }
  if (language === 'blade') {
    return highlightBladeLine(line, lineIdx);
  }
  if (language === 'bash') {
    return highlightBashLine(line, lineIdx);
  }
  if (language === 'env') {
    return highlightEnvLine(line, lineIdx);
  }

  const pattern = TOKEN_PATTERNS[language] || TOKEN_PATTERNS.javascript;
  const regex = new RegExp(pattern.source, 'g');
  const nodes = [];
  let lastIndex = 0;
  let match;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    const rest = line.slice(regex.lastIndex);
    let cls = classifyToken(token, language, rest);

    if (!cls && language !== 'json' && language !== 'sql' && /^[A-Za-z_]\w*$/.test(token)) {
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
