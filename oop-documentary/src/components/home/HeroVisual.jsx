import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { highlightCode } from '../../utils/syntaxHighlight.jsx';
import { RouteLink } from '../RouteLink.jsx';

const WORKBENCH_FILES = [
  {
    id: 'nestjs',
    filename: 'main.ts',
    language: 'typescript',
    domain: { bn: 'ব্যাকএন্ড ইঞ্জিনিয়ারিং', en: 'Backend Engineering' },
    cta: { bn: 'NestJS গাইড খুলুন', en: 'Read NestJS Guide' },
    target: { partId: 'part-09' },
    code: `import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true }),
  );
  await app.listen(3000);
}

bootstrap();`,
  },
  {
    id: 'architecture',
    filename: 'create-order.use-case.ts',
    language: 'typescript',
    domain: { bn: 'ক্লিন আর্কিটেকচার', en: 'Clean Architecture' },
    cta: { bn: 'Architecture গাইড খুলুন', en: 'Read Architecture Guide' },
    target: { partId: 'part-08', hash: 'arch-part-b' },
    code: `export class CreateOrderUseCase {
  constructor(
    private readonly orders: OrderRepository,
    private readonly payments: PaymentGateway,
  ) {}

  async execute(input: CreateOrderDto) {
    const order = Order.create(input);
    await this.payments.charge(order.total);
    return this.orders.save(order);
  }
}`,
  },
  {
    id: 'patterns',
    filename: 'payment.strategy.js',
    language: 'javascript',
    domain: { bn: 'ডিজাইন প্যাটার্নস', en: 'Design Patterns' },
    cta: { bn: '২২টি Pattern দেখুন', en: 'Browse 22 Patterns' },
    target: { partId: 'part-07', patternSlug: 'strategy' },
    code: `class CheckoutService {
  constructor(strategy) {
    this.strategy = strategy;
  }

  pay(amount) {
    return this.strategy.process(amount);
  }
}

const checkout = new CheckoutService(new CardStrategy());`,
  },
];

export function HeroVisual() {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState('nestjs');

  const activeFile = WORKBENCH_FILES.find((f) => f.id === activeId) || WORKBENCH_FILES[0];
  const highlightedLines = useMemo(
    () => highlightCode(activeFile.code, activeFile.language),
    [activeFile]
  );

  return (
    <div className="hero-editor" aria-label={lang === 'bn' ? 'কোড প্রিভিউ' : 'Engineering code preview'}>
      <div className="hero-editor-tabs" role="tablist" aria-label="Sample source files">
        {WORKBENCH_FILES.map((file) => (
          <button
            key={file.id}
            type="button"
            role="tab"
            aria-selected={activeId === file.id}
            className={`hero-editor-tab ${activeId === file.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(file.id)}
          >
            {file.filename}
          </button>
        ))}
      </div>

      <div className="hero-editor-body">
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

      <div className="hero-editor-footer">
        <span className="hero-editor-domain">{activeFile.domain[lang]}</span>
        <RouteLink target={activeFile.target} className="hero-editor-link">
          <span>{activeFile.cta[lang]}</span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </RouteLink>
      </div>
    </div>
  );
}
