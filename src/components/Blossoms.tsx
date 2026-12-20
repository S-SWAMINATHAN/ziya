import { useId } from 'react';

/* Decorative cherry-blossom artwork used across the storefront. Pure SVG, aria-hidden. */

const PETAL = 'M0 0C-6.5-3.5-9-12.5-4.6-19.5L0-16.2L4.6-19.5C9-12.5 6.5-3.5 0 0Z';

function Flower({ x, y, s = 1, rot = 0, fill }: { x: number; y: number; s?: number; rot?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={PETAL} transform={`rotate(${a})`} fill={fill} stroke="#fff" strokeOpacity=".5" strokeWidth=".6" />
      ))}
      {[20, 92, 164, 236, 308].map((a) => (
        <line key={a} x1="0" y1="0" x2="0" y2="-7" transform={`rotate(${a})`} stroke="#c9336a" strokeWidth=".8" strokeLinecap="round" />
      ))}
      <circle r="2.4" fill="#e0457b" />
    </g>
  );
}

function Bud({ x, y, rot = 0, fill }: { x: number; y: number; rot?: number; fill: string }) {
  return <ellipse cx={x} cy={y} rx="3.6" ry="5.4" transform={`rotate(${rot} ${x} ${y})`} fill={fill} />;
}

/** A blossoming branch that grows from the top-left corner of its box. Mirror it with CSS (-scale-x-100 etc). */
export function BlossomBranch({ className = '' }: { className?: string }) {
  const id = useId();
  const fill = `url(#${id}-p)`;
  return (
    <svg viewBox="0 0 260 220" className={`blossom-sway ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-p`} cx="50%" cy="80%" r="80%">
          <stop offset="0" stopColor="#fde8ee" />
          <stop offset=".55" stopColor="#f6b3c7" />
          <stop offset="1" stopColor="#ec789c" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#9a6466" strokeLinecap="round">
        <path d="M-8 18C40 30 70 52 104 88S170 150 214 168" strokeWidth="4" />
        <path d="M58 44C66 22 84 10 104 6" strokeWidth="2.4" />
        <path d="M104 88C112 64 130 52 150 50" strokeWidth="2.2" />
        <path d="M150 128C150 150 140 170 126 186" strokeWidth="2" />
        <path d="M18 24C14 48 20 70 34 86" strokeWidth="2" />
      </g>
      <Flower x={104} y={8} s={1.05} rot={8} fill={fill} />
      <Flower x={150} y={50} s={0.95} rot={-20} fill={fill} />
      <Flower x={74} y={58} s={1.2} rot={30} fill={fill} />
      <Flower x={128} y={112} s={1.1} rot={-10} fill={fill} />
      <Flower x={186} y={152} s={0.9} rot={40} fill={fill} />
      <Flower x={126} y={186} s={0.85} rot={12} fill={fill} />
      <Flower x={34} y={88} s={0.9} rot={-30} fill={fill} />
      <Flower x={214} y={170} s={0.7} rot={-14} fill={fill} />
      <Bud x={60} y={30} rot={-30} fill={fill} />
      <Bud x={168} y={138} rot={40} fill={fill} />
      <Bud x={96} y={74} rot={20} fill={fill} />
      <Bud x={238} y={176} rot={60} fill={fill} />
    </svg>
  );
}

/** Loose petals scattered across a section. Positions are percentages of the parent box. */
const PETAL_SPOTS = [
  { top: '12%', left: '27%', r: 30, s: 0.9 },
  { top: '22%', left: '47%', r: -40, s: 0.7 },
  { top: '64%', left: '49%', r: 70, s: 0.8 },
  { top: '8%', left: '94%', r: 10, s: 0.7 },
  { top: '78%', left: '6%', r: -20, s: 0.6 },
  { top: '42%', left: '3%', r: 50, s: 0.75 },
];

export function FallingPetals({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {PETAL_SPOTS.map((p, i) => (
        <svg
          key={i}
          viewBox="-6 -21 12 22"
          className="petal-drift absolute h-4 w-3 text-rose-300"
          style={{ top: p.top, left: p.left, transform: `rotate(${p.r}deg) scale(${p.s})`, animationDuration: `${8 + i * 1.3}s`, animationDelay: `${-i * 1.7}s` }}
        >
          <path d={PETAL} fill="currentColor" opacity=".85" />
        </svg>
      ))}
    </div>
  );
}
