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
    case 'laravel-mvc':
      return (
        <svg viewBox="0 0 680 232" className="guide-svg" role="img" aria-label="Laravel MVC Request and Response Flow">
          <Box x={20} y={24} w={132} h={52} title="USER" sub="HTTP Request" />
          <ArrowRight x1={152} x2={182} y={50} />
          <Box x={182} y={24} w={152} h={52} title="CONTROLLER" sub="Handles Request" accent />
          <ArrowRight x1={334} x2={364} y={50} />
          <Box x={364} y={24} w={138} h={52} title="MODEL" sub="Eloquent ORM" accent />
          <ArrowRight x1={502} x2={532} y={50} />
          <Box x={532} y={24} w={128} h={52} title="DATABASE" sub="MySQL / PgSQL" />

          <ArrowDown x={596} y1={76} y2={140} />
          <Box x={532} y={140} w={128} h={52} title="RESULT" sub="Rows / Records" />
          <line x1={532} y1={166} x2={502} y2={166} className="gd-line" />
          <polygon points="507,162 507,170 500,166" className="gd-head" />
          <Box x={364} y={140} w={138} h={52} title="MODEL" sub="Hydrated Data" />
          <line x1={364} y1={166} x2={334} y2={166} className="gd-line" />
          <polygon points="339,162 339,170 332,166" className="gd-head" />
          <Box x={182} y={140} w={152} h={52} title="VIEW (BLADE)" sub="Renders HTML" accent />
          <line x1={182} y1={166} x2={152} y2={166} className="gd-line" />
          <polygon points="157,162 157,170 150,166" className="gd-head" />
          <Box x={20} y={140} w={132} h={52} title="BROWSER" sub="Displays UI" />

          <text x={340} y={216} textAnchor="middle" className="gd-sub">
            Controller coordinates data between Model and View; View renders final HTML
          </text>
        </svg>
      );

    case 'laravel-layers':
      return (
        <svg viewBox="0 0 620 296" className="guide-svg" role="img" aria-label="Five-Layer Production Laravel Architecture">
          <Box x={90} y={10} w={440} h={42} title="1. PRESENTATION / HTTP LAYER" sub="Controllers, Middleware, Form Requests, API Resources" />
          <ArrowDown x={310} y1={52} y2={68} />
          <Box x={90} y={68} w={440} h={42} title="2. APPLICATION LAYER" sub="Actions, Services, DTOs, Workflows" accent />
          <ArrowDown x={310} y1={110} y2={126} />
          <Box x={90} y={126} w={440} h={42} title="3. DOMAIN / BUSINESS LAYER" sub="Core Business Rules (Orders, Payments, Inventory)" accent />
          <ArrowDown x={310} y1={168} y2={184} />
          <Box x={90} y={184} w={440} h={42} title="4. DATA ACCESS LAYER" sub="Eloquent Models, Optional Repositories" />
          <ArrowDown x={310} y1={226} y2={242} />
          <Box x={90} y={242} w={440} h={42} title="5. INFRASTRUCTURE LAYER" sub="Payment Gateways, Email/SMS, Cloud Storage, Redis, Queues" />
        </svg>
      );

    case 'laravel-lifecycle':
      return (
        <svg viewBox="0 0 700 286" className="guide-svg" role="img" aria-label="15-Step Laravel HTTP Request Lifecycle">
          {/* Row 1: Left -> Right */}
          <Box x={14} y={18} w={122} h={52} title="1. index.php" sub="Capture Request" />
          <ArrowRight x1={136} x2={152} y={44} />
          <Box x={152} y={18} w={122} h={52} title="2. bootstrap" sub="app.php Config" />
          <ArrowRight x1={274} x2={290} y={44} />
          <Box x={290} y={18} w={122} h={52} title="3. Providers" sub="register / boot" accent />
          <ArrowRight x1={412} x2={428} y={44} />
          <Box x={428} y={18} w={122} h={52} title="4. Middleware" sub="Global Pipeline" accent />
          <ArrowRight x1={550} x2={566} y={44} />
          <Box x={566} y={18} w={120} h={52} title="5. Router" sub="Match Method/URL" />

          <ArrowDown x={626} y1={70} y2={106} />

          {/* Row 2: Right -> Left */}
          <Box x={566} y={106} w={120} h={52} title="6. Route MW" sub="auth:sanctum" accent />
          <line x1={566} y1={132} x2={550} y2={132} className="gd-line" />
          <polygon points="555,128 555,136 548,132" className="gd-head" />
          <Box x={428} y={106} w={122} h={52} title="7. Form Req" sub="Validate Input" accent />
          <line x1={428} y1={132} x2={412} y2={132} className="gd-line" />
          <polygon points="417,128 417,136 410,132" className="gd-head" />
          <Box x={290} y={106} w={122} h={52} title="8. Controller" sub="Coordinate Flow" />
          <line x1={290} y1={132} x2={274} y2={132} className="gd-line" />
          <polygon points="279,128 279,136 272,132" className="gd-head" />
          <Box x={152} y={106} w={122} h={52} title="9. Policy" sub="Authorize User" />
          <line x1={152} y1={132} x2={136} y2={132} className="gd-line" />
          <polygon points="141,128 141,136 134,132" className="gd-head" />
          <Box x={14} y={106} w={122} h={52} title="10. Service" sub="Business Rules" accent />

          <ArrowDown x={75} y1={158} y2={198} />

          {/* Row 3: Left -> Right */}
          <Box x={14} y={198} w={122} h={54} title="11. Model/DB" sub="Eloquent Query" />
          <ArrowRight x1={136} x2={152} y={225} />
          <Box x={152} y={198} w={122} h={54} title="12. Resource" sub="JSON Transform" accent />
          <ArrowRight x1={274} x2={290} y={225} />
          <Box x={290} y={198} w={122} h={54} title="13. Response" sub="HTTP / JSON" />
          <ArrowRight x1={412} x2={428} y={225} />
          <Box x={428} y={198} w={122} h={54} title="14. Out MW" sub="Reverse Order" accent />
          <ArrowRight x1={550} x2={566} y={225} />
          <Box x={566} y={198} w={120} h={54} title="15. Client" sub="Browser / App" />
        </svg>
      );

    case 'laravel-events':
      return (
        <svg viewBox="0 0 640 206" className="guide-svg" role="img" aria-label="Laravel OrderPlaced Event-Driven Flow">
          <Box x={200} y={10} w={240} h={40} title="ORDER CREATED" />
          <ArrowDown x={320} y1={50} y2={68} />
          <Box x={190} y={68} w={260} h={42} title="OrderPlaced EVENT" sub="Dispatched decoupled from core" accent />
          <line x1={320} y1={110} x2={320} y2={128} className="gd-line" />
          <line x1={110} y1={128} x2={530} y2={128} className="gd-line" />
          <ArrowDown x={110} y1={128} y2={146} />
          <ArrowDown x={320} y1={128} y2={146} />
          <ArrowDown x={530} y1={128} y2={146} />
          <Box x={24} y={146} w={172} h={46} title="Send Email" sub="Confirmation mail" />
          <Box x={234} y={146} w={172} h={46} title="Notify Admin" sub="Order alert" />
          <Box x={444} y={146} w={172} h={46} title="Update Analytics" sub="Sales metrics" />
        </svg>
      );

    case 'laravel-rest-flow':
      return (
        <svg viewBox="0 0 680 356" className="guide-svg" role="img" aria-label="POST /api/v1/products Complete Laravel API Flow">
          <Box x={170} y={8} w={340} h={40} title="POST /api/v1/products" sub="Next.js / Mobile -> index.php -> bootstrap -> Router" />
          <ArrowDown x={340} y1={48} y2={64} />
          <Box x={170} y={64} w={340} h={42} title="auth:sanctum Middleware" sub="Verify Bearer Token" />
          <ArrowRight x1={510} x2={536} y={85} />
          <Box x={536} y={64} w={130} h={42} title="401 Unauth" sub="Invalid token" />
          <ArrowDown x={340} y1={106} y2={122} />
          <Box x={170} y={122} w={340} h={42} title="StoreProductRequest" sub="Authorize &amp; Validate payload" accent />
          <ArrowRight x1={510} x2={536} y={143} />
          <Box x={536} y={122} w={130} h={42} title="422 Invalid" sub="Bad input" />
          <ArrowDown x={340} y1={164} y2={180} />
          <Box x={170} y={180} w={340} h={42} title="ProductController + ProductPolicy" sub="Check $this->authorize('create')" accent />
          <ArrowRight x1={510} x2={536} y={201} />
          <Box x={536} y={180} w={130} h={42} title="403 Forbidden" sub="Not admin" />
          <ArrowDown x={340} y1={222} y2={238} />
          <Box x={170} y={238} w={340} h={42} title="ProductService -> Product Model" sub="Business rules &amp; Eloquent create" />
          <ArrowDown x={340} y1={280} y2={296} />
          <Box x={150} y={296} w={380} h={46} title="ProductResource -> 201 Created JSON" sub="Outbound Middleware -> Client" accent />
        </svg>
      );

    case 'laravel-db-flow':
      return (
        <svg viewBox="0 0 640 120" className="guide-svg" role="img" aria-label="Laravel Database Operation Flow">
          <Box x={10} y={34} w={106} h={52} title="Controller" sub="HTTP Layer" />
          <ArrowRight x1={116} x2={134} y={60} />
          <Box x={134} y={34} w={106} h={52} title="Service" sub="Business" accent />
          <ArrowRight x1={240} x2={258} y={60} />
          <Box x={258} y={34} w={122} h={52} title="Model / QB" sub="Eloquent ORM" accent />
          <ArrowRight x1={380} x2={398} y={60} />
          <Box x={398} y={34} w={108} h={52} title="DB Conn" sub="PDO Layer" />
          <ArrowRight x1={506} x2={524} y={60} />
          <Box x={524} y={34} w={106} h={52} title="Database" sub="MySQL/PgSQL" />
        </svg>
      );

    case 'laravel-deployment':
      return (
        <svg viewBox="0 0 680 286" className="guide-svg" role="img" aria-label="Production Laravel Deployment Architecture">
          <Box x={20} y={20} w={104} h={48} title="Client" sub="Web / App" />
          <ArrowRight x1={124} x2={146} y={44} />
          <Box x={146} y={20} w={92} h={48} title="DNS" sub="Routing" />
          <ArrowRight x1={238} x2={260} y={44} />
          <Box x={260} y={20} w={120} h={48} title="CDN / WAF" sub="Optional" />
          <ArrowRight x1={380} x2={402} y={44} />
          <Box x={402} y={20} w={132} h={48} title="Nginx / LB" sub="HTTP Server" accent />
          <ArrowRight x1={534} x2={556} y={44} />
          <Box x={556} y={20} w={104} h={48} title="PHP-FPM" sub="Worker Pool" accent />

          <ArrowDown x={608} y1={68} y2={106} />
          <Box x={190} y={106} w={470} h={44} title="LARAVEL 13 APPLICATION" sub="Bootstrap, Middleware, Routes, Controllers, Services, Scheduler" accent />

          <line x1={340} y1={150} x2={340} y2={176} className="gd-line" />
          <line x1={74} y1={176} x2={606} y2={176} className="gd-line" />
          <ArrowDown x={74} y1={176} y2={198} />
          <ArrowDown x={207} y1={176} y2={198} />
          <ArrowDown x={340} y1={176} y2={198} />
          <ArrowDown x={473} y1={176} y2={198} />
          <ArrowDown x={606} y1={176} y2={198} />

          <Box x={16} y={198} w={116} h={54} title="Database" sub="MySQL / PgSQL" />
          <Box x={149} y={198} w={116} h={54} title="Redis" sub="Cache/Session" />
          <Box x={282} y={198} w={116} h={54} title="Queue Worker" sub="Async Jobs" />
          <Box x={415} y={198} w={116} h={54} title="File Storage" sub="Uploads / S3" />
          <Box x={548} y={198} w={116} h={54} title="External APIs" sub="Mail / Payment" />
        </svg>
      );

    default:
      return null;
  }
}

export function LaravelDiagram({ diagram }) {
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
