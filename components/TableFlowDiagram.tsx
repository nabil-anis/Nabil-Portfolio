import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/*
 * A live diagram of TableFlow (github.com/nabil-anis/tableflow): one order
 * travelling through the real system, step by step.
 *
 * Phones and tablets never talk to the database. Every screen goes through
 * the Vercel functions in /api, and live updates come from polling
 * GET /api/sync (1.5 s for staff, kitchen and owner, 3 s for guests), fed by
 * Postgres triggers that write to change_log, with Row-Level Security
 * limiting each feed to one restaurant.
 */

type EdgeId = 'guest' | 'db' | 'staff' | 'kitchen' | 'owner';
type Box = { x: number; y: number };

interface Layout {
  w: number;
  h: number;
  guest: Box;
  api: Box;
  db: Box;
  staff: Box;
  kitchen: Box;
  owner: Box;
  caption: Box & { w: number; h: number };
  // Every edge is drawn from the API box outwards.
  edges: Record<EdgeId, string>;
  edgeLabels: { text: string; x: number; y: number; anchor?: 'start' | 'middle' | 'end' }[];
}

const WIDE: Layout = {
  w: 1000,
  h: 625,
  guest: { x: 40, y: 70 },
  api: { x: 400, y: 120 },
  db: { x: 400, y: 340 },
  staff: { x: 750, y: 60 },
  kitchen: { x: 750, y: 240 },
  owner: { x: 750, y: 420 },
  caption: { x: 280, y: 505, w: 440, h: 105 },
  edges: {
    guest: 'M 400 195 L 250 195',
    db: 'M 500 270 L 500 340',
    staff: 'M 600 165 C 680 165, 680 142, 750 142',
    kitchen: 'M 600 195 C 680 195, 680 322, 750 322',
    owner: 'M 600 225 C 680 225, 680 502, 750 502',
  },
  edgeLabels: [
    { text: '/api/sync · 3 s', x: 325, y: 184, anchor: 'middle' },
    { text: '/api/sync · 1.5 s', x: 690, y: 112, anchor: 'middle' },
  ],
};

const TALL: Layout = {
  w: 520,
  h: 965,
  guest: { x: 20, y: 60 },
  db: { x: 295, y: 70 },
  api: { x: 295, y: 300 },
  staff: { x: 20, y: 580 },
  kitchen: { x: 280, y: 580 },
  owner: { x: 20, y: 775 },
  caption: { x: 280, y: 775, w: 220, h: 165 },
  edges: {
    guest: 'M 295 375 L 230 375',
    db: 'M 395 300 L 395 220',
    staff: 'M 330 450 C 330 545, 180 530, 180 580',
    kitchen: 'M 420 450 C 420 520, 390 520, 390 580',
    owner: 'M 300 440 C 255 470, 262 700, 240 857',
  },
  edgeLabels: [{ text: '/api/sync', x: 412, y: 520, anchor: 'start' }],
};

type Packet = { edge: EdgeId; dir: 'in' | 'out'; label: string; delay: number };

interface Step {
  title: string;
  detail: string;
  packets: Packet[];
}

const STEPS: Step[] = [
  {
    title: 'Scan the table',
    detail: 'Guests scan the QR code on Table 4. The menu opens in the browser with a signed table-session cookie: no app, no account.',
    packets: [
      { edge: 'guest', dir: 'in', label: 'join T4', delay: 0 },
      { edge: 'db', dir: 'out', label: 'session', delay: 1 },
    ],
  },
  {
    title: 'One shared cart',
    detail: 'Everyone at the table adds dishes to the same cart from their own phone. It stays a draft until someone places it.',
    packets: [
      { edge: 'guest', dir: 'in', label: '+ Karahi', delay: 0 },
      { edge: 'guest', dir: 'out', label: 'cart sync', delay: 1.1 },
    ],
  },
  {
    title: 'Place the order',
    detail: 'The server re-prices every line from the menu, saves the order in Postgres, and a trigger records the change in change_log.',
    packets: [
      { edge: 'guest', dir: 'in', label: 'POST order', delay: 0 },
      { edge: 'db', dir: 'out', label: 'INSERT', delay: 1 },
    ],
  },
  {
    title: 'Live on the floor in ~2 s',
    detail: 'Staff tablets poll /api/sync every 1.5 s. Row-Level Security means each restaurant only ever receives its own rows.',
    packets: [
      { edge: 'db', dir: 'in', label: 'change', delay: 0 },
      { edge: 'staff', dir: 'out', label: 'order #128', delay: 1 },
      { edge: 'owner', dir: 'out', label: 'new order', delay: 1 },
    ],
  },
  {
    title: 'Send to kitchen',
    detail: 'One tap fires the order. It is split into tickets for each station: grill, tandoor and bar.',
    packets: [
      { edge: 'staff', dir: 'in', label: 'fire', delay: 0 },
      { edge: 'kitchen', dir: 'out', label: '3 tickets', delay: 1 },
      { edge: 'guest', dir: 'out', label: 'cooking', delay: 1.3 },
    ],
  },
  {
    title: 'Cook, station by station',
    detail: 'Cooks tap each line from cooking to done, with ticket timers and undo. When every line is done the order is ready.',
    packets: [
      { edge: 'kitchen', dir: 'in', label: 'cooking', delay: 0 },
      { edge: 'kitchen', dir: 'in', label: 'done', delay: 1.3 },
    ],
  },
  {
    title: 'Ready and served',
    detail: 'The waiter sees the order is ready, serves it, and the status ring on every phone at the table updates live.',
    packets: [
      { edge: 'staff', dir: 'out', label: 'ready', delay: 0 },
      { edge: 'staff', dir: 'in', label: 'served', delay: 1 },
      { edge: 'guest', dir: 'out', label: 'served', delay: 1.5 },
    ],
  },
  {
    title: 'Split the bill',
    detail: 'The table splits the bill two ways with a 10% tip and picks JazzCash and Cash. Both payments wait as pending.',
    packets: [
      { edge: 'guest', dir: 'in', label: 'split + tip', delay: 0 },
      { edge: 'db', dir: 'out', label: '2 payments', delay: 1 },
      { edge: 'staff', dir: 'out', label: 'pending', delay: 1.5 },
    ],
  },
  {
    title: 'Confirm and close',
    detail: 'Staff confirm each payment only after seeing the money. Receipts go out and the table closes for the next guests.',
    packets: [
      { edge: 'staff', dir: 'in', label: 'confirm', delay: 0 },
      { edge: 'db', dir: 'out', label: 'UPDATE', delay: 1 },
      { edge: 'guest', dir: 'out', label: 'receipt', delay: 1.4 },
    ],
  },
  {
    title: 'The owner sees it all',
    detail: "Sales, orders and the table's rating update live on the owner dashboard, next to the menu, tables, branding and sales export.",
    packets: [
      { edge: 'db', dir: 'in', label: 'rating ★5', delay: 0 },
      { edge: 'owner', dir: 'out', label: '+Rs 2,860', delay: 1 },
    ],
  },
];

const STEP_MS = 3600;

const wrap = (text: string, maxChars: number) => {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > maxChars) {
      lines.push(line.trim());
      line = word;
    } else {
      line += ' ' + word;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
};

// Shared class names
const card = 'fill-white dark:fill-zinc-900';
const cardStroke = 'stroke-black/10 dark:stroke-white/10';
const ink = 'fill-black dark:fill-white';
const muted = 'fill-gray-400 dark:fill-zinc-500';
const blue = 'fill-apple-blue';
const caps = { fontSize: 10, fontWeight: 800, letterSpacing: '0.18em' } as const;

const Fade: React.FC<{ show: boolean; children: React.ReactNode; delay?: number }> = ({ show, children, delay = 0 }) => (
  <AnimatePresence>
    {show && (
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, delay }}>
        {children}
      </motion.g>
    )}
  </AnimatePresence>
);

const PacketDot: React.FC<{ d: string; packet: Packet }> = ({ d, packet }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; o: number } | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const controls = animate(0, 1, {
      duration: 1,
      delay: packet.delay,
      ease: 'easeInOut',
      onUpdate: (v) => {
        const t = packet.dir === 'out' ? v : 1 - v;
        const pt = path.getPointAtLength(t * len);
        setPos({ x: pt.x, y: pt.y, o: Math.min(1, v * 8, (1 - v) * 8) });
      },
      onComplete: () => setPos(null),
    });
    return () => controls.stop();
  }, [d, packet]);

  const w = packet.label.length * 6.4 + 16;
  return (
    <g>
      <path ref={pathRef} d={d} fill="none" stroke="none" />
      {pos && (
        <g transform={`translate(${pos.x} ${pos.y})`} opacity={pos.o} style={{ pointerEvents: 'none' }}>
          <circle r={9} className="fill-apple-blue" opacity={0.18} />
          <circle r={5} className="fill-apple-blue" />
          <rect x={-w / 2} y={-32} width={w} height={20} rx={10} className="fill-apple-blue" />
          <text y={-18} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">
            {packet.label}
          </text>
        </g>
      )}
    </g>
  );
};

const NodeFrame: React.FC<{ w: number; h: number; active: boolean; title: string; r?: number }> = ({ w, h, active, title, r = 18 }) => (
  <>
    <rect width={w} height={h} rx={r} className={`${card} transition-all duration-500`} strokeWidth={active ? 2 : 1} stroke={active ? '#0066cc' : undefined} />
    {!active && <rect width={w} height={h} rx={r} fill="none" className={cardStroke} />}
    <text x={16} y={26} className={active ? blue : muted} style={caps}>
      {title}
    </text>
  </>
);

// ---- Nodes -----------------------------------------------------------------

const STATUS = ['Joined', 'Draft', 'Placed', 'Placed', 'Cooking', 'Cooking', 'Served', 'Paying', 'Paid', 'Paid'];
const PROGRESS = [0.05, 0.15, 0.3, 0.3, 0.55, 0.65, 0.8, 0.9, 1, 1];
const CART = [
  { who: 'A', name: 'Chicken Karahi', price: '1,850' },
  { who: 'S', name: 'Garlic Naan ×2', price: '300' },
  { who: 'S', name: 'Mint Margarita', price: '450' },
];

const GuestPhone: React.FC<{ step: number; active: boolean }> = ({ step, active }) => {
  const C = 2 * Math.PI * 40;
  return (
    <>
      <NodeFrame w={210} h={470} r={32} active={active} title="GUEST · TABLE 4" />
      <rect x={85} y={9} width={40} height={6} rx={3} className="fill-black/10 dark:fill-white/10" />
      {['A', 'S'].map((a, i) => (
        <g key={a} transform={`translate(${168 + i * 18} 22)`}>
          <circle r={9} className={i === 0 ? 'fill-apple-blue' : 'fill-amber-500'} />
          <text y={4} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff">{a}</text>
        </g>
      ))}

      <g transform="translate(105 100)">
        <circle r={40} fill="none" strokeWidth={7} className="stroke-black/[0.06] dark:stroke-white/10" />
        <motion.circle
          r={40}
          fill="none"
          strokeWidth={7}
          strokeLinecap="round"
          stroke="#0066cc"
          transform="rotate(-90)"
          strokeDasharray={C}
          animate={{ strokeDashoffset: C * (1 - PROGRESS[step]) }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <text y={4} textAnchor="middle" fontSize={15} fontWeight={800} className={ink}>{STATUS[step]}</text>
        <text y={20} textAnchor="middle" fontSize={9} className={muted}>Order #128</text>
      </g>

      <text x={16} y={172} className={muted} style={caps}>SHARED CART</text>
      {step === 0 && (
        <Fade show>
          <text x={16} y={198} fontSize={12} className={muted}>Menu open, cart empty.</text>
          <text x={16} y={216} fontSize={12} className={muted}>No app, no sign-up.</text>
        </Fade>
      )}
      {CART.map((line, i) => (
        <Fade key={line.name} show={step >= 1} delay={step === 1 ? i * 0.5 : 0}>
          <g transform={`translate(16 ${196 + i * 24})`}>
            <circle cx={6} cy={-4} r={6} className={line.who === 'A' ? 'fill-apple-blue' : 'fill-amber-500'} />
            <text x={6} y={-1} textAnchor="middle" fontSize={8} fontWeight={800} fill="#fff">{line.who}</text>
            <text x={18} y={0} fontSize={12} className={ink}>{line.name}</text>
            <text x={178} y={0} fontSize={12} textAnchor="end" className={muted}>{line.price}</text>
          </g>
        </Fade>
      ))}
      <Fade show={step >= 1}>
        <line x1={16} x2={194} y1={262} y2={262} className="stroke-black/10 dark:stroke-white/10" />
        <text x={16} y={282} fontSize={12} fontWeight={700} className={ink}>Subtotal</text>
        <text x={194} y={282} fontSize={12} fontWeight={700} textAnchor="end" className={ink}>Rs 2,600</text>
      </Fade>

      <Fade show={step >= 7}>
        <text x={16} y={306} fontSize={12} className={muted}>Tip 10%</text>
        <text x={194} y={306} fontSize={12} textAnchor="end" className={muted}>Rs 260</text>
        <text x={16} y={328} fontSize={13} fontWeight={800} className={ink}>Total</text>
        <text x={194} y={328} fontSize={13} fontWeight={800} textAnchor="end" className={ink}>Rs 2,860</text>
        <text x={16} y={354} className={muted} style={caps}>SPLIT 2 WAYS</text>
        {[
          { who: 'A', method: 'JazzCash' },
          { who: 'S', method: 'Cash' },
        ].map((p, i) => (
          <g key={p.who} transform={`translate(16 ${376 + i * 24})`}>
            <text x={0} y={0} fontSize={12} className={ink}>{p.who} · {p.method}</text>
            <text x={118} y={0} fontSize={12} textAnchor="end" className={muted}>1,430</text>
            <rect x={126} y={-13} width={52} height={18} rx={9} className={step >= 8 ? 'fill-green-500' : 'fill-amber-500/20'} />
            <text x={152} y={0} fontSize={9} fontWeight={800} textAnchor="middle" className={step >= 8 ? 'fill-white' : 'fill-amber-600'}>
              {step >= 8 ? 'PAID' : 'PENDING'}
            </text>
          </g>
        ))}
      </Fade>
      <Fade show={step >= 2 && step < 7}>
        <text x={16} y={312} fontSize={11} className={muted}>Status updates live,</text>
        <text x={16} y={328} fontSize={11} className={muted}>on every phone at the table.</text>
      </Fade>

      <rect x={16} y={428} width={178} height={28} rx={14} className="fill-black/[0.05] dark:fill-white/[0.08]" />
      <text x={105} y={446} fontSize={11} fontWeight={700} textAnchor="middle" className={ink}>
        {step >= 7 ? (step >= 8 ? 'Receipt sent ✓' : 'Bill requested') : 'Call waiter'}
      </text>
    </>
  );
};

const STAFF_ACTION = ['', '', '', 'Send to kitchen', 'In kitchen…', 'In kitchen…', 'Served ✓', 'Confirm both', 'Confirmed ✓', 'Table closed'];
const T4_COLOR = ['fill-apple-blue', 'fill-apple-blue', 'fill-amber-500', 'fill-amber-500', 'fill-orange-500', 'fill-orange-500', 'fill-green-500', 'fill-violet-500', 'fill-green-500', 'fill-black/10 dark:fill-white/10'];

const StaffTablet: React.FC<{ step: number; active: boolean }> = ({ step, active }) => (
  <>
    <NodeFrame w={220} h={165} active={active} title="STAFF · FLOOR" />
    {[1, 2, 3, 4, 5, 6].map((t, i) => {
      const x = 16 + (i % 3) * 32;
      const y = 42 + Math.floor(i / 3) * 30;
      const isT4 = t === 4;
      const other = t === 2 || t === 6 ? 'fill-apple-blue/40' : 'fill-black/[0.07] dark:fill-white/10';
      return (
        <g key={t}>
          <rect x={x} y={y} width={26} height={22} rx={5} className={`${isT4 ? T4_COLOR[step] : other} transition-colors duration-500`} />
          <text x={x + 13} y={y + 15} fontSize={10} fontWeight={800} textAnchor="middle" className={isT4 && step < 9 ? 'fill-white' : muted}>{t}</text>
        </g>
      );
    })}
    <text x={16} y={122} fontSize={9.5} className={muted}>Floor map, live</text>
    <Fade show={step >= 3}>
      <rect x={116} y={40} width={92} height={50} rx={10} className="fill-black/[0.04] dark:fill-white/[0.06]" />
      <text x={124} y={58} fontSize={11} fontWeight={800} className={ink}>#128 · T4</text>
      <text x={124} y={74} fontSize={10} className={muted}>3 items</text>
      <text x={124} y={86} fontSize={10} className={muted}>Rs 2,600</text>
      <motion.rect
        x={116} y={98} width={92} height={26} rx={13}
        className={step === 3 || step === 7 ? 'fill-apple-blue' : 'fill-black/[0.06] dark:fill-white/10'}
        animate={step === 3 || step === 7 ? { opacity: [1, 0.6, 1] } : { opacity: 1 }}
        transition={{ duration: 1.2, repeat: step === 3 || step === 7 ? Infinity : 0 }}
      />
      <text x={162} y={115} fontSize={9.5} fontWeight={800} textAnchor="middle" className={step === 3 || step === 7 ? 'fill-white' : ink}>
        {STAFF_ACTION[step]}
      </text>
    </Fade>
    <text x={16} y={150} fontSize={9.5} className={muted}>PIN login · waiter calls · payments</text>
  </>
);

const TICKETS = [
  { station: 'GRILL', l1: 'Chicken', l2: 'Karahi' },
  { station: 'TANDOOR', l1: 'Garlic', l2: 'Naan ×2' },
  { station: 'BAR', l1: 'Mint', l2: 'Margarita' },
];
const KITCHEN_STATE = (step: number, i: number) => {
  if (step === 4) return { label: 'NEW', cls: 'fill-apple-blue', time: '0:00' };
  if (step === 5) return i === 2 ? { label: 'DONE', cls: 'fill-green-500', time: '2:10' } : { label: 'COOKING', cls: 'fill-orange-500', time: i === 0 ? '9:40' : '4:05' };
  return { label: 'DONE', cls: 'fill-green-500', time: ['14:20', '6:30', '2:10'][i] };
};

const KitchenDisplay: React.FC<{ step: number; active: boolean }> = ({ step, active }) => (
  <>
    <NodeFrame w={220} h={165} active={active} title="KITCHEN · STATIONS" />
    {TICKETS.map((t, i) => {
      const x = 12 + i * 68;
      const s = KITCHEN_STATE(step, i);
      return (
        <g key={t.station}>
          <text x={x + 30} y={48} fontSize={8.5} fontWeight={800} letterSpacing="0.08em" textAnchor="middle" className={muted}>{t.station}</text>
          <Fade show={step >= 4 && step <= 7} delay={step === 4 ? i * 0.25 : 0}>
            <rect x={x} y={56} width={60} height={78} rx={9} className="fill-black/[0.04] dark:fill-white/[0.06]" />
            <text x={x + 30} y={76} fontSize={10.5} fontWeight={700} textAnchor="middle" className={ink}>{t.l1}</text>
            <text x={x + 30} y={90} fontSize={10.5} fontWeight={700} textAnchor="middle" className={ink}>{t.l2}</text>
            <text x={x + 30} y={106} fontSize={9.5} textAnchor="middle" className={muted}>{s.time}</text>
            <rect x={x + 4} y={113} width={52} height={15} rx={7.5} className={`${s.cls} transition-colors duration-500`} />
            <text x={x + 30} y={124} fontSize={7.5} fontWeight={800} textAnchor="middle" fill="#fff">{s.label}</text>
          </Fade>
        </g>
      );
    })}
    {(step < 4 || step > 7) && (
      <text x={110} y={98} fontSize={11} textAnchor="middle" className={muted}>{step < 4 ? 'Waiting for tickets' : 'All clear'}</text>
    )}
    <text x={16} y={152} fontSize={9.5} className={muted}>Tap a line to advance · undo</text>
  </>
);

const BARS = [22, 30, 18, 34, 40, 28, 36];
const OwnerDashboard: React.FC<{ step: number; active: boolean }> = ({ step, active }) => {
  const done = step >= 9;
  return (
    <>
      <NodeFrame w={220} h={165} active={active} title="OWNER · LIVE" />
      <text x={16} y={50} fontSize={10} className={muted}>Sales today</text>
      <text x={16} y={74} fontSize={20} fontWeight={800} className={ink}>{done ? 'Rs 87,060' : 'Rs 84,200'}</text>
      <text x={16} y={94} fontSize={10} className={muted}>
        Orders {step >= 3 ? 48 : 47} · Rating {done ? '4.9' : '4.8'} ★
      </text>
      {BARS.map((h, i) => (
        <rect key={i} x={16 + i * 22} y={150 - h} width={14} height={h} rx={3} className="fill-apple-blue/25" />
      ))}
      <motion.rect
        x={16 + 7 * 22} width={14} rx={3} className="fill-apple-blue"
        animate={{ y: 150 - (done ? 46 : 20), height: done ? 46 : 20 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <text x={204} y={50} fontSize={9.5} textAnchor="end" className={muted}>Menu · QR</text>
      <text x={204} y={64} fontSize={9.5} textAnchor="end" className={muted}>Branding · CSV</text>
    </>
  );
};

const ApiBox: React.FC<{ active: boolean }> = ({ active }) => (
  <>
    <NodeFrame w={200} h={150} active={active} title="VERCEL · /api" />
    <text x={16} y={56} fontSize={12} fontWeight={700} className={ink}>7 serverless functions</text>
    <text x={16} y={80} fontSize={11} className={muted}>Re-prices every order</text>
    <text x={16} y={98} fontSize={11} className={muted}>Staff JWT · guest cookie</text>
    <text x={16} y={116} fontSize={11} className={muted}>Rate-limited logins</text>
    <text x={16} y={136} fontSize={11} className={muted}>Browser holds no secrets</text>
  </>
);

const DbBox: React.FC<{ active: boolean }> = ({ active }) => (
  <>
    <NodeFrame w={200} h={150} active={active} title="POSTGRES" />
    <text x={16} y={56} fontSize={12} fontWeight={700} className={ink}>Row-Level Security</text>
    <text x={16} y={80} fontSize={11} className={muted}>Each restaurant isolated</text>
    <text x={16} y={98} fontSize={11} className={muted}>Triggers → change_log</text>
    <text x={16} y={116} fontSize={11} className={muted}>Whole-rupee money rules</text>
    <text x={16} y={136} fontSize={11} className={muted}>125 API tests</text>
  </>
);

// ---- Diagram ---------------------------------------------------------------

export const TableFlowDiagram: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tall, setTall] = useState(false);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setTall(entry.contentRect.width < 560));
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const id = setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
      setCycle((c) => c + 1);
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [playing, inView, step]);

  const L = tall ? TALL : WIDE;
  const current = STEPS[step];
  const activeEdges = new Set(current.packets.map((p) => p.edge));
  const touches = (edge: EdgeId) => activeEdges.has(edge);
  const apiActive = activeEdges.size > 0;
  const chars = tall ? 30 : 64;
  const dotsY = tall ? L.caption.h - 16 : 19;
  const detail = wrap(current.detail, chars);
  const cap = L.caption;

  const jump = (i: number) => {
    setStep(i);
    setCycle((c) => c + 1);
  };

  return (
    <div ref={wrapRef} className="relative w-full">
      <svg
        viewBox={`0 0 ${L.w} ${L.h}`}
        className="block w-full h-auto select-none"
        role="img"
        aria-label={`TableFlow live system diagram. Step ${step + 1} of ${STEPS.length}: ${current.title}. ${current.detail}`}
      >
        <text x={tall ? 20 : 40} y={36} className={blue} style={caps}>TABLEFLOW · LIVE SYSTEM</text>
        <text x={L.w - (tall ? 20 : 30)} y={36} textAnchor="end" className={muted} style={caps}>ORDER #128 · TABLE 4</text>

        {/* Edges */}
        {(Object.keys(L.edges) as EdgeId[]).map((id) => (
          <path
            key={id}
            d={L.edges[id]}
            fill="none"
            strokeWidth={touches(id) ? 2.5 : 1.5}
            strokeDasharray={id === 'db' ? undefined : '5 6'}
            stroke={touches(id) ? '#0066cc' : undefined}
            className={`${touches(id) ? '' : 'stroke-black/15 dark:stroke-white/15'} transition-all duration-500`}
          />
        ))}
        {L.edgeLabels.map((l) => (
          <text key={l.text} x={l.x} y={l.y} fontSize={10} textAnchor={l.anchor} className={muted}>{l.text}</text>
        ))}

        <g transform={`translate(${L.guest.x} ${L.guest.y})`}><GuestPhone step={step} active={touches('guest')} /></g>
        <g transform={`translate(${L.api.x} ${L.api.y})`}><ApiBox active={apiActive} /></g>
        <g transform={`translate(${L.db.x} ${L.db.y})`}><DbBox active={touches('db')} /></g>
        <g transform={`translate(${L.staff.x} ${L.staff.y})`}><StaffTablet step={step} active={touches('staff')} /></g>
        <g transform={`translate(${L.kitchen.x} ${L.kitchen.y})`}><KitchenDisplay step={step} active={touches('kitchen')} /></g>
        <g transform={`translate(${L.owner.x} ${L.owner.y})`}><OwnerDashboard step={step} active={touches('owner')} /></g>

        {/* Packets travelling between screens and the server */}
        {!reduceMotion && current.packets.map((p, i) => (
          <PacketDot key={`${cycle}-${step}-${i}-${tall}`} d={L.edges[p.edge]} packet={p} />
        ))}

        {/* Caption and controls */}
        <g transform={`translate(${cap.x} ${cap.y})`}>
          <rect width={cap.w} height={cap.h} rx={18} className="fill-black/[0.03] dark:fill-white/[0.05]" />
          <text x={16} y={24} className={muted} style={caps}>
            STEP {String(step + 1).padStart(2, '0')} / {STEPS.length}
          </text>
          <g
            transform={`translate(${cap.w - 16 - STEPS.length * 12 - 22} ${dotsY})`}
            className="cursor-pointer"
            onClick={() => setPlaying((p) => !p)}
            role="button"
            aria-label={playing ? 'Pause diagram' : 'Play diagram'}
          >
            <rect x={-6} y={-9} width={18} height={18} fill="transparent" />
            {playing ? (
              <path d="M 0 -5 L 0 5 M 6 -5 L 6 5" strokeWidth={2.5} strokeLinecap="round" className="stroke-gray-400" />
            ) : (
              <path d="M 0 -6 L 8 0 L 0 6 Z" className="fill-gray-400" />
            )}
          </g>
          {STEPS.map((s, i) => (
            <g key={s.title} transform={`translate(${cap.w - 16 - (STEPS.length - i) * 12 + 6} ${dotsY})`} className="cursor-pointer" onClick={() => jump(i)} role="button" aria-label={`Step ${i + 1}: ${s.title}`}>
              <circle r={7} fill="transparent" />
              <circle r={i === step ? 4 : 3} className={i === step ? 'fill-apple-blue' : 'fill-gray-300 dark:fill-zinc-700'} />
            </g>
          ))}
          <AnimatePresence mode="wait">
            <motion.g key={`${step}-${tall}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <text x={16} y={48} fontSize={tall ? 13 : 15} fontWeight={800} className={ink}>{current.title}</text>
              {detail.map((line, i) => (
                <text key={i} x={16} y={68 + i * 15} fontSize={11.5} className={muted}>{line}</text>
              ))}
            </motion.g>
          </AnimatePresence>
        </g>
      </svg>
    </div>
  );
};
