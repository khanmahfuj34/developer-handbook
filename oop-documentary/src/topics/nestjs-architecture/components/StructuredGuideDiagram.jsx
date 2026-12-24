import React from 'react';
import { useApp } from '../../../context/AppContext.jsx';

function ArrowDown({ x, y1, y2 }) {
  return (
    <g className="gd-arrow">
      <line x1={x} y1={y1} x2={x} y2={y2 - 5} className="gd-line" />
      <polygon points={`${x - 4},${y2 - 7} ${x + 4},${y2 - 7} ${x},${y2}`} className="gd-head" />
    </g>
  );
}

function ArrowRight({ x1, x2, y }) {
  return (
    <g className="gd-arrow">
      <line x1={x1} y1={y} x2={x2 - 5} y2={y} className="gd-line" />
      <polygon points={`${x2 - 7},${y - 4} ${x2 - 7},${y + 4} ${x2},${y}`} className="gd-head" />
    </g>
  );
}

function Box({ x, y, w, h, title, sub, accent = false }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="8"
        className={accent ? 'gd-box gd-box-accent' : 'gd-box'}
      />
      <text
        x={cx}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle"
        className={accent ? 'gd-title gd-title-accent' : 'gd-title'}
      >
        {title}
      </text>
      {sub && (
        <text x={cx} y={y + h / 2 + 12} textAnchor="middle" className="gd-sub">
          {sub}
        </text>
      )}
    </g>
  );
}

function renderDiagram(type) {
  switch (type) {
    case 'nestjs-layers':
      return (
        <svg viewBox="0 0 640 432" className="guide-svg" role="img" aria-label="NestJS High-Level 7-tier Architecture Diagram">
          <Box x={170} y={10} w={300} h={42} title="CLIENT" sub="Browser / Mobile / API Consumer" />
          <ArrowDown x={320} y1={52} y2={68} />
          <Box x={170} y={68} w={300} h={42} title="HTTP ADAPTER" sub="Express / Fastify" />
          <ArrowDown x={320} y1={110} y2={126} />
          <Box x={120} y={126} w={400} h={46} title="REQUEST LAYER" sub="Middleware -> Guards -> Interceptors -> Pipes" accent />
          <ArrowDown x={320} y1={172} y2={188} />
          <Box x={120} y={188} w={400} h={46} title="PRESENTATION LAYER" sub="Controllers, DTOs, Custom Decorators" />
          <ArrowDown x={320} y1={234} y2={250} />
          <Box x={120} y={250} w={400} h={46} title="APPLICATION LAYER" sub="Services, Use Cases, Business Workflow" accent />
          <ArrowDown x={320} y1={296} y2={312} />
          <Box x={120} y={312} w={400} h={46} title="DATA ACCESS LAYER" sub="Repositories, ORM (Prisma / TypeORM)" />
          <ArrowDown x={320} y1={358} y2={374} />
          <Box x={170} y={374} w={300} h={44} title="DATABASE" sub="PostgreSQL / MySQL" />
        </svg>
      );

    case 'nestjs-lifecycle':
      return (
        <svg viewBox="0 0 700 286" className="guide-svg" role="img" aria-label="NestJS Complete Request Lifecycle Diagram">
          {/* Row 1: Left -> Right */}
          <Box x={16} y={20} w={118} h={52} title="1. CLIENT" sub="HTTP Request" />
          <ArrowRight x1={134} x2={152} y={46} />
          <Box x={152} y={20} w={118} h={52} title="2. ADAPTER" sub="Express/Fastify" />
          <ArrowRight x1={270} x2={288} y={46} />
          <Box x={288} y={20} w={118} h={52} title="3. MIDDLEWARE" sub="Logging/Cookies" accent />
          <ArrowRight x1={406} x2={424} y={46} />
          <Box x={424} y={20} w={118} h={52} title="4. GUARDS" sub="Auth & Roles" accent />
          <ArrowRight x1={542} x2={560} y={46} />
          <Box x={560} y={20} w={124} h={52} title="5. INTERCEPTOR" sub="Before Handler" />

          <ArrowDown x={622} y1={72} y2={106} />

          {/* Row 2: Right -> Left */}
          <Box x={560} y={106} w={124} h={52} title="6. PIPES" sub="Validate/Transform" accent />
          <line x1={560} y1={132} x2={542} y2={132} className="gd-line" />
          <polygon points="547,128 547,136 540,132" className="gd-head" />
          <Box x={424} y={106} w={118} h={52} title="7. CONTROLLER" sub="Route Handler" />
          <line x1={424} y1={132} x2={406} y2={132} className="gd-line" />
          <polygon points="411,128 411,136 404,132" className="gd-head" />
          <Box x={288} y={106} w={118} h={52} title="8. SERVICE" sub="Business Logic" accent />
          <line x1={288} y1={132} x2={270} y2={132} className="gd-line" />
          <polygon points="275,128 275,136 268,132" className="gd-head" />
          <Box x={152} y={106} w={118} h={52} title="9. REPOSITORY" sub="DB Queries" />
          <line x1={152} y1={132} x2={134} y2={132} className="gd-line" />
          <polygon points="139,128 139,136 132,132" className="gd-head" />
          <Box x={16} y={106} w={118} h={52} title="10. DATABASE" sub="Read / Write" />

          <ArrowDown x={75} y1={158} y2={198} />

          {/* Row 3: Return path */}
          <Box x={16} y={198} w={196} h={56} title="SERVICE -> CONTROLLER" sub="Return Data Result" />
          <ArrowRight x1={212} x2={252} y={226} />
          <Box x={252} y={198} w={206} h={56} title="11. INTERCEPTOR (AFTER)" sub="Response Mapping / Logs" accent />
          <ArrowRight x1={458} x2={498} y={226} />
          <Box x={498} y={198} w={186} h={56} title="12. HTTP RESPONSE" sub="Back to Client" />
        </svg>
      );

    case 'nestjs-api-flow':
      return (
        <svg viewBox="0 0 680 356" className="guide-svg" role="img" aria-label="POST /api/users Registration Flow Diagram">
          <Box x={180} y={10} w={320} h={42} title="POST /api/users" sub="Client -> NestJS Server -> LoggerMiddleware" />
          <ArrowDown x={340} y1={52} y2={70} />
          <Box x={180} y={70} w={320} h={44} title="AuthGuard (Public Check)" sub="Public signup allowed or token verified" />
          <ArrowDown x={340} y1={114} y2={132} />
          <Box x={180} y={132} w={320} h={44} title="ValidationPipe (CreateUserDto)" sub="Check name, email, password" accent />
          <ArrowRight x1={500} x2={528} y={154} />
          <Box x={528} y={132} w={138} h={44} title="400 Bad Request" sub="Invalid input" />
          <ArrowDown x={340} y1={176} y2={196} />
          <Box x={180} y={196} w={320} h={44} title="UsersController -> UsersService" sub="Check duplicate email & hash password" accent />
          <ArrowRight x1={500} x2={528} y={218} />
          <Box x={528} y={196} w={138} h={44} title="409 Conflict" sub="Email exists" />
          <ArrowDown x={340} y1={240} y2={260} />
          <Box x={180} y={260} w={320} h={42} title="UsersRepository -> Prisma -> DB" sub="INSERT INTO users (...)" />
          <ArrowDown x={340} y1={302} y2={316} />
          <Box x={160} y={316} w={360} h={34} title="Interceptor -> 201 Created Response (No Password)" accent />
        </svg>
      );

    case 'nestjs-ioc':
      return (
        <svg viewBox="0 0 640 280" className="guide-svg" role="img" aria-label="NestJS IoC Container Dependency Graph">
          <rect x={24} y={12} width={592} height={254} rx="12" className="gd-container" />
          <text x={44} y={36} className="gd-kicker">NestJS IoC Container (Resolves &amp; Injects Dependencies)</text>
          <Box x={200} y={54} w={240} h={40} title="UsersController" accent />
          <ArrowDown x={320} y1={94} y2={110} />
          <Box x={200} y={110} w={240} h={40} title="UsersService" />
          <ArrowDown x={320} y1={150} y2={166} />
          <Box x={200} y={166} w={240} h={40} title="UsersRepository" />
          <ArrowDown x={320} y1={206} y2={220} />
          <Box x={200} y={220} w={240} h={36} title="PrismaService" />
        </svg>
      );

    case 'nestjs-exception':
      return (
        <svg viewBox="0 0 660 156" className="guide-svg" role="img" aria-label="NestJS Exception Propagation Flow">
          <Box x={14} y={50} w={116} h={52} title="REQUEST" sub="Controller/Service" />
          <ArrowRight x1={130} x2={152} y={76} />
          <Box x={152} y={50} w={128} h={52} title="EXCEPTION" sub="e.g. NotFound" accent />
          <ArrowRight x1={280} x2={302} y={76} />
          <Box x={302} y={50} w={128} h={52} title="PROPAGATION" sub="Skips normal path" />
          <ArrowRight x1={430} x2={452} y={76} />
          <Box x={452} y={50} w={194} h={52} title="EXCEPTION FILTER" sub="JSON Error Response -> Client" accent />
        </svg>
      );

    case 'nestjs-app-lifecycle':
      return (
        <svg viewBox="0 0 660 320" className="guide-svg" role="img" aria-label="NestJS Application Startup and Shutdown Lifecycle">
          <text x={165} y={24} textAnchor="middle" className="gd-kicker">Startup Flow</text>
          <Box x={40} y={36} w={250} h={36} title="main.ts -> NestFactory.create()" />
          <ArrowDown x={165} y1={72} y2={84} />
          <Box x={40} y={84} w={250} h={36} title="AppModule &amp; Module Init" />
          <ArrowDown x={165} y1={120} y2={132} />
          <Box x={40} y={132} w={250} h={36} title="Dependency Injection" />
          <ArrowDown x={165} y1={168} y2={180} />
          <Box x={40} y={180} w={250} h={36} title="onModuleInit()" accent />
          <ArrowDown x={165} y1={216} y2={228} />
          <Box x={40} y={228} w={250} h={36} title="onApplicationBootstrap()" accent />
          <ArrowDown x={165} y1={264} y2={276} />
          <Box x={40} y={276} w={250} h={34} title="Server Listen (READY)" />

          <text x={495} y={24} textAnchor="middle" className="gd-kicker">Shutdown Flow</text>
          <Box x={370} y={36} w={250} h={42} title="Shutdown Signal (SIGTERM)" />
          <ArrowDown x={495} y1={78} y2={98} />
          <Box x={370} y={98} w={250} h={42} title="onModuleDestroy()" accent />
          <ArrowDown x={495} y1={140} y2={160} />
          <Box x={370} y={160} w={250} h={42} title="beforeApplicationShutdown()" accent />
          <ArrowDown x={495} y1={202} y2={222} />
          <Box x={370} y={222} w={250} h={42} title="onApplicationShutdown()" accent />
          <ArrowDown x={495} y1={264} y2={278} />
          <Box x={370} y={278} w={250} h={32} title="APPLICATION STOP" />
        </svg>
      );

    case 'nestjs-layered':
      return (
        <svg viewBox="0 0 600 226" className="guide-svg" role="img" aria-label="Layered Architecture Stack">
          <Box x={110} y={12} w={380} h={40} title="PRESENTATION LAYER" sub="Controllers, DTOs, Guards, Decorators" />
          <ArrowDown x={300} y1={52} y2={66} />
          <Box x={110} y={66} w={380} h={40} title="APPLICATION LAYER" sub="Use Cases, Services, Commands, Queries" accent />
          <ArrowDown x={300} y1={106} y2={120} />
          <Box x={110} y={120} w={380} h={40} title="DOMAIN LAYER" sub="Entities, Value Objects, Domain Events" accent />
          <ArrowDown x={300} y1={160} y2={174} />
          <Box x={110} y={174} w={380} h={40} title="INFRASTRUCTURE LAYER" sub="Database, Repositories, External APIs" />
        </svg>
      );

    case 'nestjs-clean':
      return (
        <svg viewBox="0 0 640 210" className="guide-svg" role="img" aria-label="Clean Architecture Dependency Direction">
          <Box x={36} y={24} w={176} h={52} title="Presentation" sub="Controller &amp; DTO" />
          <ArrowRight x1={212} x2={236} y={50} />
          <Box x={236} y={24} w={176} h={52} title="Application" sub="Use Cases" />
          <ArrowRight x1={412} x2={436} y={50} />
          <Box x={436} y={24} w={168} h={146} title="Domain Core" sub="Entities &amp; Interfaces" accent />
          <Box x={164} y={118} w={248} h={52} title="Infrastructure" sub="PrismaUserRepository implements interface" />
          <ArrowRight x1={412} x2={436} y={144} />
          <text x={320} y={196} textAnchor="middle" className="gd-sub">
            All outer layers depend inward on Domain abstractions
          </text>
        </svg>
      );

    case 'nestjs-cqrs':
      return (
        <svg viewBox="0 0 640 246" className="guide-svg" role="img" aria-label="CQRS Command and Query Split">
          <Box x={200} y={12} w={240} h={40} title="CLIENT -> CONTROLLER" />
          <line x1={320} y1={52} x2={320} y2={70} className="gd-line" />
          <line x1={170} y1={70} x2={470} y2={70} className="gd-line" />
          <ArrowDown x={170} y1={70} y2={88} />
          <ArrowDown x={470} y1={70} y2={88} />
          <Box x={70} y={88} w={200} h={44} title="COMMAND" sub="Create / Update / Delete" accent />
          <Box x={370} y={88} w={200} h={44} title="QUERY" sub="Get / List / Search" accent />
          <ArrowDown x={170} y1={132} y2={150} />
          <ArrowDown x={470} y1={132} y2={150} />
          <Box x={70} y={150} w={200} h={40} title="Write Logic" />
          <Box x={370} y={150} w={200} h={40} title="Read Logic" />
          <ArrowDown x={170} y1={190} y2={204} />
          <ArrowDown x={470} y1={190} y2={204} />
          <Box x={70} y={204} w={200} h={34} title="Write Database" />
          <Box x={370} y={204} w={200} h={34} title="Read Database / Replica" />
        </svg>
      );

    case 'nestjs-events':
      return (
        <svg viewBox="0 0 640 206" className="guide-svg" role="img" aria-label="Event-Driven Architecture Fan-out">
          <Box x={200} y={10} w={240} h={40} title="USER REGISTERED" />
          <ArrowDown x={320} y1={50} y2={68} />
          <Box x={190} y={68} w={260} h={42} title="USER REGISTERED EVENT" sub="Published asynchronously" accent />
          <line x1={320} y1={110} x2={320} y2={128} className="gd-line" />
          <line x1={110} y1={128} x2={530} y2={128} className="gd-line" />
          <ArrowDown x={110} y1={128} y2={146} />
          <ArrowDown x={320} y1={128} y2={146} />
          <ArrowDown x={530} y1={128} y2={146} />
          <Box x={24} y={146} w={172} h={46} title="Email Service" sub="Welcome email" />
          <Box x={234} y={146} w={172} h={46} title="Profile Service" sub="Default setup" />
          <Box x={444} y={146} w={172} h={46} title="Notification Service" sub="Activity feed" />
        </svg>
      );

    case 'nestjs-microservices':
      return (
        <svg viewBox="0 0 640 236" className="guide-svg" role="img" aria-label="Microservices Architecture with API Gateway">
          <Box x={200} y={12} w={240} h={44} title="API GATEWAY" sub="Single entry point" accent />
          <line x1={320} y1={56} x2={320} y2={76} className="gd-line" />
          <line x1={110} y1={76} x2={530} y2={76} className="gd-line" />
          <ArrowDown x={110} y1={76} y2={94} />
          <ArrowDown x={320} y1={76} y2={94} />
          <ArrowDown x={530} y1={76} y2={94} />
          <Box x={24} y={94} w={172} h={48} title="AUTH SERVICE" sub="TCP / gRPC / Broker" />
          <Box x={234} y={94} w={172} h={48} title="USERS SERVICE" sub="TCP / gRPC / Broker" />
          <Box x={444} y={94} w={172} h={48} title="ORDERS SERVICE" sub="TCP / gRPC / Broker" />
          <ArrowDown x={110} y1={142} y2={166} />
          <ArrowDown x={320} y1={142} y2={166} />
          <ArrowDown x={530} y1={142} y2={166} />
          <Box x={40} y={166} w={140} h={42} title="Auth DB" />
          <Box x={250} y={166} w={140} h={42} title="Users DB" />
          <Box x={460} y={166} w={140} h={42} title="Orders DB" />
        </svg>
      );

    default:
      return null;
  }
}

export function StructuredGuideDiagram({ diagram }) {
  const { lang } = useApp();
  if (!diagram) return null;

  return (
    <figure className="guide-diagram-box">
      <div className="guide-diagram-scroll">{renderDiagram(diagram.type)}</div>
      {diagram.caption && (
        <figcaption className="diagram-caption">
          <span>{diagram.caption[lang]}</span>
        </figcaption>
      )}
    </figure>
  );
}
