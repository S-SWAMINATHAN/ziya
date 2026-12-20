/*
 * ZiyaKart icon set: hand-drawn 24px line icons with a bow / blossom / heart motif.
 * Every icon animates on hover of its nearest `.group` ancestor (see "ZiyaKart icons" in globals.css).
 * `filled` gives the active state; `draw` strokes the icon in when it scrolls into view.
 */
type IconProps = { className?: string; filled?: boolean; draw?: boolean; style?: React.CSSProperties };

const L = 1; // pathLength: lets the draw-on animation use a 0..1 dash on every shape

function Svg({ name, className = 'h-5 w-5', draw, style, children }: { name: string; className?: string; draw?: boolean; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`zi zi-${name}${draw ? ' zi-draw' : ''} ${className}`}
    >
      {children}
    </svg>
  );
}

const soft = (filled?: boolean) => (filled ? { fill: 'currentColor', fillOpacity: 0.18 } : {});
const HEART = 'M12 20.2C7 17 4 13.9 4 10.3 4 7.9 5.9 6 8.2 6c1.6 0 3 .9 3.8 2.2C12.8 6.9 14.2 6 15.8 6 18.1 6 20 7.9 20 10.3c0 3.6-3 6.7-8 9.9Z';

export function IconHome({ className, filled }: IconProps) {
  return (
    <Svg name="home" className={className}>
      <path d="M3.8 11 12 4.4l8.2 6.6" />
      <path d="M6 9.4V19a1.3 1.3 0 0 0 1.3 1.3h9.4A1.3 1.3 0 0 0 18 19V9.4" {...soft(filled)} />
      <path className="zi-beat" d="M12 17.6s-2.3-1.3-2.3-2.9c0-.8.6-1.3 1.3-1.3.5 0 .8.3 1 .7.2-.4.5-.7 1-.7.7 0 1.3.5 1.3 1.3 0 1.6-2.3 2.9-2.3 2.9Z" fill={filled ? 'currentColor' : 'none'} />
    </Svg>
  );
}

export function IconSearch({ className }: IconProps) {
  return (
    <Svg name="search" className={className}>
      <g className="zi-tilt">
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15.2 15.2 4.3 4.3" />
      </g>
      <path d="M8 8.6a3 3 0 0 1 2.3-1.7" />
    </Svg>
  );
}

export function IconHeart({ className, filled }: IconProps) {
  return (
    <Svg name="heart" className={className}>
      <path className="zi-beat" d={HEART} fill={filled ? 'currentColor' : 'none'} />
      {!filled && <path d="M7.2 9.6c.2-1 .9-1.7 1.9-1.8" />}
    </Svg>
  );
}

export function IconBag({ className, filled }: IconProps) {
  return (
    <Svg name="bag" className={className}>
      <path d="M5.6 8.2h12.8l-1 11.1a1.8 1.8 0 0 1-1.8 1.7H8.4a1.8 1.8 0 0 1-1.8-1.7L5.6 8.2Z" {...soft(filled)} />
      <path className="zi-swing" d="M9 10.4V7.2a3 3 0 0 1 6 0v3.2" />
      <g className="zi-wiggle">
        <path d="M12 14.3c-.9-1.4-2.7-1.6-2.8-.5-.1.9 1.6 1 2.8.5Zm0 0c.9-1.4 2.7-1.6 2.8-.5.1.9-1.6 1-2.8.5Z" />
        <path d="m12 14.3-.9 1.9m.9-1.9.9 1.9" />
      </g>
    </Svg>
  );
}

export function IconUser({ className, filled }: IconProps) {
  return (
    <Svg name="user" className={className}>
      <circle cx="12" cy="8.8" r="3.6" {...soft(filled)} />
      <path d="M4.8 20.2c.9-3.5 3.7-5.6 7.2-5.6s6.3 2.1 7.2 5.6" />
      <path className="zi-wiggle" d="m15.7 5.3-1.7-1v2Zm0 0 1.7-1v2Z" fill="currentColor" strokeWidth={1.2} />
    </Svg>
  );
}

export function IconMenu({ className }: IconProps) {
  return (
    <Svg name="menu" className={className}>
      <path d="M4 7.5h16" /><path className="zi-dash" d="M4 12h10.5" /><path d="M4 16.5h14" />
    </Svg>
  );
}

export function IconClose({ className }: IconProps) {
  return (
    <Svg name="close" className={className}>
      <path className="zi-quarter" d="m6.5 6.5 11 11m0-11-11 11" />
    </Svg>
  );
}

export function IconChevronDown({ className }: IconProps) {
  return (
    <Svg name="chevron" className={className}>
      <path className="zi-nudge-d" d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </Svg>
  );
}

export function IconArrowRight({ className }: IconProps) {
  return (
    <Svg name="arrow" className={className}>
      <path d="M5 12h13.5M13.5 7l5 5-5 5M5 12 3.4 10.4M5 12l-1.6 1.6" />
    </Svg>
  );
}

export function IconArrowLeft({ className = 'h-5 w-5' }: IconProps) {
  return <IconArrowRight className={`-scale-x-100 ${className}`} />;
}

/** Free shipping: a gift-wrapped parcel on its way. */
export function IconParcel({ className, draw }: IconProps) {
  return (
    <Svg name="parcel" className={className} draw={draw}>
      <g className="zi-hop">
        <path pathLength={L} d="M6.5 10.5h13v8.8a1.5 1.5 0 0 1-1.5 1.5H8a1.5 1.5 0 0 1-1.5-1.5v-8.8Z" />
        <rect pathLength={L} x="5.5" y="8" width="15" height="2.5" rx=".6" />
        <path pathLength={L} d="M13 8v12.8" />
        <g className="zi-wiggle">
          <path pathLength={L} d="M13 8c-1.1-2.4-4-3-4.2-1.3C8.6 8.2 11.2 8.2 13 8Z" />
          <path pathLength={L} d="M13 8c1.1-2.4 4-3 4.2-1.3.2 1.5-2.4 1.5-4.2 1.3Z" />
        </g>
      </g>
      <path pathLength={L} d="M1.8 13h2.6M2.6 16h1.8" />
    </Svg>
  );
}

/** Support: a chat bubble with a heart. */
export function IconHeartChat({ className, draw }: IconProps) {
  return (
    <Svg name="heartchat" className={className} draw={draw}>
      <path pathLength={L} d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.5L8 20.6V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <g className="zi-beat"><path pathLength={L} d="M12 14.2s-2.8-1.7-2.8-3.6c0-1 .7-1.6 1.5-1.6.6 0 1.1.4 1.3.9.2-.5.7-.9 1.3-.9.8 0 1.5.6 1.5 1.6 0 1.9-2.8 3.6-2.8 3.6Z" /></g>
    </Svg>
  );
}

/** Secure checkout: a padlock with a heart keyhole. */
export function IconPetalLock({ className, draw }: IconProps) {
  return (
    <Svg name="lock" className={className} draw={draw}>
      <g className="zi-shackle"><path pathLength={L} d="M8.6 10.5V8.2a3.4 3.4 0 0 1 6.8 0v2.3" /></g>
      <rect pathLength={L} x="5" y="10.5" width="14" height="10" rx="2.6" />
      <g className="zi-beat"><path pathLength={L} d="M12 17.6s-1.9-1.1-1.9-2.4c0-.6.5-1.1 1-1.1.4 0 .7.2.9.6.2-.4.5-.6.9-.6.5 0 1 .5 1 1.1 0 1.3-1.9 2.4-1.9 2.4Z" /></g>
    </Svg>
  );
}

/** Trending: a climbing line whose stitches run upward; it draws in on view and climbs on hover. */
export function IconTrend({ className, draw, style }: IconProps) {
  const line = 'M3.5 17.5 9 12l3.6 3.2L20 7.8';
  return (
    <Svg name="trend" className={className} draw={draw} style={style}>
      <g className="zi-climb">
        <path pathLength={L} d={line} opacity=".3" />
        <path className="zi-stitch" d={line} strokeDasharray="2.2 2.2" />
        <path pathLength={L} d="M15 7.8h5v5" />
      </g>
      <circle className="zi-pulse" cx="3.5" cy="17.5" r="1.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconMail({ className, draw }: IconProps) {
  return (
    <Svg name="mail" className={className} draw={draw}>
      <rect pathLength={L} x="3.5" y="6" width="17" height="12.5" rx="2" />
      <path pathLength={L} d="m4 7 8 6 8-6" />
      <path className="zi-beat" d="M12 16.6s-1.6-1-1.6-2c0-.5.4-.9.8-.9.4 0 .6.2.8.5.2-.3.4-.5.8-.5.4 0 .8.4.8.9 0 1-1.6 2-1.6 2Z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconPhone({ className, draw }: IconProps) {
  return (
    <Svg name="phone" className={className} draw={draw}>
      <g className="zi-ring"><path pathLength={L} d="M7.4 4.5h2.2l1.2 3.6-1.6 1.2a10 10 0 0 0 5.5 5.5l1.2-1.6 3.6 1.2v2.2a2 2 0 0 1-2.1 2A14.5 14.5 0 0 1 5.4 6.6a2 2 0 0 1 2-2.1Z" /></g>
      <path pathLength={L} d="M15 4.6a5 5 0 0 1 4.4 4.4M15 7.4a2.4 2.4 0 0 1 1.6 1.6" />
    </Svg>
  );
}

export function IconTag({ className }: IconProps) {
  return (
    <Svg name="tag" className={className}>
      <g className="zi-swing">
        <path d="M3.5 12.2V5.5a2 2 0 0 1 2-2h6.7l8.3 8.3a1.8 1.8 0 0 1 0 2.5l-6.2 6.2a1.8 1.8 0 0 1-2.5 0Z" />
        <circle cx="8" cy="8" r="1.4" />
      </g>
    </Svg>
  );
}

export function IconTrash({ className }: IconProps) {
  return (
    <Svg name="trash" className={className}>
      <path className="zi-lid" d="M4.5 6.5h15M9.5 6.5V5A1.5 1.5 0 0 1 11 3.5h2A1.5 1.5 0 0 1 14.5 5v1.5" />
      <path d="m6.5 6.5.9 12.4a1.8 1.8 0 0 0 1.8 1.6h5.6a1.8 1.8 0 0 0 1.8-1.6l.9-12.4M10 10.5v6m4-6v6" />
    </Svg>
  );
}

export function IconMinus({ className }: IconProps) {
  return <Svg name="minus" className={className}><path className="zi-squeeze" d="M6 12h12" /></Svg>;
}

export function IconPlus({ className }: IconProps) {
  return <Svg name="plus" className={className}><path className="zi-quarter" d="M12 6v12M6 12h12" /></Svg>;
}

export function IconCheck({ className }: IconProps) {
  return <Svg name="check" className={className}><path className="zi-tick" pathLength={L} d="m5 12.5 4.2 4.2L19 7" /></Svg>;
}

/** Buy now: a bag in a hurry. */
export function IconBagFast({ className }: IconProps) {
  return (
    <Svg name="bagfast" className={className}>
      <g className="zi-dash">
        <path d="M8 8.5h11.5l-.9 10.4a1.7 1.7 0 0 1-1.7 1.6h-6.3a1.7 1.7 0 0 1-1.7-1.6L8 8.5Z" />
        <path d="M11 10.5V7.6a2.8 2.8 0 0 1 5.6 0v2.9" />
      </g>
      <path d="M2.5 11H6m-2.5 3h3m-4 3H6" />
    </Svg>
  );
}

/** Explore / dresses: a clothes hanger that swings. */
export function IconHanger({ className, draw }: IconProps) {
  return (
    <Svg name="hanger" className={className} draw={draw}>
      <g className="zi-pendulum">
        <path pathLength={L} d="M10.2 6.4A1.8 1.8 0 1 1 12 8.2v1.4" />
        <path pathLength={L} d="M12 9.6 3.6 15.6a1 1 0 0 0 .6 1.8h15.6a1 1 0 0 0 .6-1.8L12 9.6Z" />
      </g>
    </Svg>
  );
}

/** Accessories: a hair bow. */
export function IconBow({ className, draw }: IconProps) {
  return (
    <Svg name="bow" className={className} draw={draw}>
      <g className="zi-wiggle">
        <path pathLength={L} d="M12 11c-2.2-3.4-7-4.6-7.4-2-.4 2.6 3.7 3.4 7.4 2Z" />
        <path pathLength={L} d="M12 11c2.2-3.4 7-4.6 7.4-2 .4 2.6-3.7 3.4-7.4 2Z" />
        <circle pathLength={L} cx="12" cy="11" r="1.3" />
      </g>
      <path pathLength={L} d="M11.2 12.2 9 17.5m3.8-5.3 2.2 5.3" />
    </Svg>
  );
}

/** Stationery: a ring-bound notebook with a heart on the cover. */
export function IconNotebook({ className, draw }: IconProps) {
  return (
    <Svg name="notebook" className={className} draw={draw}>
      <g className="zi-hop">
        <rect pathLength={L} x="6" y="3.5" width="12.5" height="17" rx="1.8" />
        <path pathLength={L} d="M4.5 7.5h3m-3 4.5h3m-3 4.5h3" />
        <g className="zi-beat"><path pathLength={L} d="M12.3 14s-2-1.2-2-2.6c0-.7.5-1.2 1.1-1.2.4 0 .7.2.9.6.2-.4.5-.6.9-.6.6 0 1.1.5 1.1 1.2 0 1.4-2 2.6-2 2.6Z" /></g>
      </g>
    </Svg>
  );
}

export function IconStar({ className, filled }: IconProps) {
  return (
    <Svg name="star" className={className}>
      <path className="zi-star" d="m12 4.2 2.3 4.7 5.2.8-3.8 3.6.9 5.1L12 16l-4.6 2.4.9-5.1-3.8-3.6 5.2-.8Z" fill={filled ? 'currentColor' : 'none'} />
    </Svg>
  );
}

export function IconFilter({ className }: IconProps) {
  return (
    <Svg name="filter" className={className}>
      <path d="M4 7h9m4 0h3M4 12h3m4 0h9M4 17h11m4 0h1" />
      <g className="zi-dash">
        <circle cx="15" cy="7" r="2" />
        <circle cx="9" cy="12" r="2" />
        <circle cx="17" cy="17" r="2" />
      </g>
    </Svg>
  );
}

export function IconGrid({ className }: IconProps) {
  return (
    <Svg name="grid" className={className}>
      <g className="zi-quarter">
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
      </g>
    </Svg>
  );
}

export function IconList({ className }: IconProps) {
  return (
    <Svg name="list" className={className}>
      <g className="zi-dash"><path d="M9 6.5h11M9 12h11M9 17.5h11" /></g>
      <path d="M5 6.5h.01M5 12h.01M5 17.5h.01" strokeWidth={2.6} />
    </Svg>
  );
}

export function IconLogout({ className }: IconProps) {
  return (
    <Svg name="logout" className={className}>
      <path d="M14 4.5H7A1.5 1.5 0 0 0 5.5 6v12A1.5 1.5 0 0 0 7 19.5h7" />
      <g className="zi-dash"><path d="M11 12h9.5M17 8.5l3.5 3.5-3.5 3.5" /></g>
    </Svg>
  );
}

export function IconSettings({ className }: IconProps) {
  return (
    <Svg name="settings" className={className}>
      <path d="M7 4v16M12 4v16M17 4v16" />
      <g className="zi-hop">
        <circle cx="7" cy="9" r="2" fill="currentColor" fillOpacity=".2" />
        <circle cx="12" cy="15" r="2" fill="currentColor" fillOpacity=".2" />
        <circle cx="17" cy="7.5" r="2" fill="currentColor" fillOpacity=".2" />
      </g>
    </Svg>
  );
}

export function IconCheckCircle({ className, filled, draw, style }: IconProps) {
  return (
    <Svg name="checkcircle" className={className} draw={draw} style={style}>
      <circle pathLength={L} cx="12" cy="12" r="8.5" fill={filled ? 'currentColor' : 'none'} />
      <path className="zi-tick" pathLength={L} d="m8.2 12.3 2.6 2.6 5-5.2" stroke={filled ? '#fff' : 'currentColor'} />
    </Svg>
  );
}

export function IconCloseCircle({ className, filled, style }: IconProps) {
  return (
    <Svg name="closecircle" className={className} style={style}>
      <circle cx="12" cy="12" r="8.5" fill={filled ? 'currentColor' : 'none'} />
      <path className="zi-quarter" d="m9.3 9.3 5.4 5.4m0-5.4-5.4 5.4" stroke={filled ? '#fff' : 'currentColor'} />
    </Svg>
  );
}

/** Clock whose hands sweep on hover. */
export function IconClock({ className, filled, draw, style }: IconProps) {
  return (
    <Svg name="clock" className={className} draw={draw} style={style}>
      <circle pathLength={L} cx="12" cy="12" r="8.5" fill={filled ? 'currentColor' : 'none'} />
      <g className="zi-sweep"><path pathLength={L} d="M12 7.5V12l3 2" stroke={filled ? '#fff' : 'currentColor'} /></g>
    </Svg>
  );
}

/** Location pin with a heart. */
export function IconPin({ className, draw, style }: IconProps) {
  return (
    <Svg name="pin" className={className} draw={draw} style={style}>
      <g className="zi-hop">
        <path pathLength={L} d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
        <path pathLength={L} d="M12 12.6s-2.1-1.3-2.1-2.8c0-.7.5-1.2 1.1-1.2.4 0 .8.2 1 .6.2-.4.6-.6 1-.6.6 0 1.1.5 1.1 1.2 0 1.5-2.1 2.8-2.1 2.8Z" />
      </g>
    </Svg>
  );
}

export function IconAlert({ className, draw, style }: IconProps) {
  return (
    <Svg name="alert" className={className} draw={draw} style={style}>
      <path pathLength={L} d="M10.3 4.6a2 2 0 0 1 3.4 0l7 12.2a2 2 0 0 1-1.7 3H5a2 2 0 0 1-1.7-3Z" />
      <g className="zi-wiggle"><path pathLength={L} d="M12 9.5v4" /><path d="M12 16.6h.01" strokeWidth={2.4} /></g>
    </Svg>
  );
}

export function IconInfo({ className, style }: IconProps) {
  return (
    <Svg name="info" className={className} style={style}>
      <circle cx="12" cy="12" r="8.5" />
      <g className="zi-hop"><path d="M12 11v5" /><path d="M12 7.8h.01" strokeWidth={2.4} /></g>
    </Svg>
  );
}

export function IconHelp({ className, draw, style }: IconProps) {
  return (
    <Svg name="help" className={className} draw={draw} style={style}>
      <path pathLength={L} d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.5L8 20.6V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <g className="zi-wiggle"><path pathLength={L} d="M10.2 9.4a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.3" /><path d="M12 14.6h.01" strokeWidth={2.4} /></g>
    </Svg>
  );
}

/** Payment card with a heart on the chip. */
export function IconCard({ className, filled, draw, style }: IconProps) {
  return (
    <Svg name="card" className={className} draw={draw} style={style}>
      <g className="zi-hop">
        <rect pathLength={L} x="3" y="5.5" width="18" height="13" rx="2.4" {...soft(filled)} />
        <path pathLength={L} d="M3 9.5h18M6.5 15h3" />
        <path d="M16.2 15.6s-1.5-.9-1.5-1.9c0-.5.4-.8.8-.8.3 0 .5.2.7.4.1-.2.4-.4.7-.4.4 0 .8.3.8.8 0 1-1.5 1.9-1.5 1.9Z" fill="currentColor" stroke="none" />
      </g>
    </Svg>
  );
}

export function IconRupee({ className, draw, style }: IconProps) {
  return (
    <Svg name="rupee" className={className} draw={draw} style={style}>
      <rect pathLength={L} x="2.5" y="5.5" width="19" height="13" rx="2.4" />
      <g className="zi-hop"><path pathLength={L} d="M9.5 9h5M9.5 11h5M10.6 9c1.6 0 2.4.9 2.4 2s-.8 2-2.4 2h-1l3.3 3" /></g>
    </Svg>
  );
}

export function IconPencil({ className, style }: IconProps) {
  return (
    <Svg name="pencil" className={className} style={style}>
      <g className="zi-wiggle">
        <path d="M15.6 4.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L9 18.8 4.5 19.5l.7-4.5Z" />
        <path d="m14 6.2 3.8 3.8" />
      </g>
    </Svg>
  );
}

/** Eye with lashes, for show-password. */
export function IconEye({ className, style }: IconProps) {
  return (
    <Svg name="eye" className={className} style={style}>
      <path d="M2.8 12.5S6 7 12 7s9.2 5.5 9.2 5.5S18 18 12 18s-9.2-5.5-9.2-5.5Z" />
      <circle className="zi-hop" cx="12" cy="12.5" r="2.6" />
      <path d="M7 7.6 6 5.8M12 6.2V4.4M17 7.6l1-1.8" />
    </Svg>
  );
}

export function IconEyeOff({ className, style }: IconProps) {
  return (
    <Svg name="eyeoff" className={className} style={style}>
      <path d="M3 11c2 2.6 5 4.4 9 4.4s7-1.8 9-4.4" />
      <path className="zi-wiggle" d="M7.2 14.1 6 16m5.9-.6v2.2m4.9-3.5L18 16" />
    </Svg>
  );
}

export function IconChevronRight({ className, style }: IconProps) {
  return <Svg name="chevron" className={className} style={style}><path className="zi-dash" d="m9.5 6.5 5.5 5.5-5.5 5.5" /></Svg>;
}

export function IconChevronLeft({ className, style }: IconProps) {
  return <Svg name="chevron" className={className} style={style}><path className="zi-dash-l" d="M14.5 6.5 9 12l5.5 5.5" /></Svg>;
}

export function IconChevronUp({ className, style }: IconProps) {
  return <Svg name="chevron" className={className} style={style}><path className="zi-hop" d="m6.5 14.5 5.5-5.5 5.5 5.5" /></Svg>;
}

export function IconChevronUpDown({ className, style }: IconProps) {
  return <Svg name="chevron" className={className} style={style}><path className="zi-hop" d="m8 9.5 4-4 4 4" /><path className="zi-nudge-d" d="m8 14.5 4 4 4-4" /></Svg>;
}

export function IconExternal({ className, style }: IconProps) {
  return (
    <Svg name="external" className={className} style={style}>
      <path d="M11 5.5H7A2.5 2.5 0 0 0 4.5 8v9A2.5 2.5 0 0 0 7 19.5h9a2.5 2.5 0 0 0 2.5-2.5v-4" />
      <g className="zi-dash"><path d="M14 4.5h5.5V10M19.5 4.5 11 13" /></g>
    </Svg>
  );
}

export function IconRefresh({ className, draw, style }: IconProps) {
  return (
    <Svg name="refresh" className={className} draw={draw} style={style}>
      <g className="zi-turn">
        <path pathLength={L} d="M19.5 12A7.5 7.5 0 0 1 6.3 16.9M4.5 12a7.5 7.5 0 0 1 13.2-4.9" />
        <path pathLength={L} d="M18 3.8v3.5h-3.5M6 20.2v-3.5h3.5" />
      </g>
    </Svg>
  );
}

export function IconDownload({ className, style }: IconProps) {
  return (
    <Svg name="download" className={className} style={style}>
      <path d="M4.5 15.5v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2" />
      <g className="zi-hop"><path d="M12 4.5v10M8 10.5l4 4 4-4" /></g>
    </Svg>
  );
}

export function IconCamera({ className, style }: IconProps) {
  return (
    <Svg name="camera" className={className} style={style}>
      <path d="M4.5 8.5h3l1.5-2.5h6l1.5 2.5h3a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-8a1.5 1.5 0 0 1 1.5-1.5Z" />
      <circle className="zi-hop" cx="12" cy="13.5" r="3.3" />
    </Svg>
  );
}

/** Notification bell tied with a bow. */
export function IconBell({ className, draw, style }: IconProps) {
  return (
    <Svg name="bell" className={className} draw={draw} style={style}>
      <g className="zi-ring">
        <path pathLength={L} d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5Z" />
        <path pathLength={L} d="m12 5.4-1.6-1v2Zm0 0 1.6-1v2Z" />
      </g>
      <path pathLength={L} d="M10 20.2a2.2 2.2 0 0 0 4 0" />
    </Svg>
  );
}

export function IconMoon({ className, style }: IconProps) {
  return (
    <Svg name="moon" className={className} style={style}>
      <path className="zi-wiggle" d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />
    </Svg>
  );
}

export function IconGlobe({ className, style }: IconProps) {
  return (
    <Svg name="globe" className={className} style={style}>
      <circle cx="12" cy="12" r="8.5" />
      <g className="zi-turn"><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5Z" /></g>
    </Svg>
  );
}

/** Drop earring on a hook; swings from the hook on hover. */
export function IconEarring({ className, draw }: IconProps) {
  return (
    <Svg name="earring" className={className} draw={draw}>
      <path pathLength={L} d="M12 3.5a2.4 2.4 0 0 1 2.4 2.4c0 1.3-1 1.8-2.4 2.6" />
      <g className="zi-pendulum">
        <path pathLength={L} d="M12 8.5v2.2" />
        <path pathLength={L} d="M12 10.7c2.4 2.4 3.8 4.4 3.8 6.1a3.8 3.8 0 0 1-7.6 0c0-1.7 1.4-3.7 3.8-6.1Z" />
        <circle cx="12" cy="16.9" r="1.1" fill="currentColor" stroke="none" />
      </g>
    </Svg>
  );
}

/** Beaded bracelet; turns on hover. */
export function IconBracelet({ className, draw }: IconProps) {
  return (
    <Svg name="bracelet" className={className} draw={draw}>
      <g className="zi-turn">
        <circle pathLength={L} cx="12" cy="12" r="6.5" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx={12 + 6.5 * Math.cos((a * Math.PI) / 180)} cy={12 + 6.5 * Math.sin((a * Math.PI) / 180)} r="1.6" fill="#fff" />
        ))}
      </g>
      <path d="M12 3.6c-.9 0-1.4.6-1.4 1.3" />
    </Svg>
  );
}

/** Interlocked chain links; slide on hover. */
export function IconChain({ className, draw }: IconProps) {
  return (
    <Svg name="chain" className={className} draw={draw}>
      <g className="zi-dash">
        <rect pathLength={L} x="2.5" y="9" width="8" height="6" rx="3" transform="rotate(-30 6.5 12)" />
        <rect pathLength={L} x="8" y="9" width="8" height="6" rx="3" transform="rotate(30 12 12)" />
        <rect pathLength={L} x="13.5" y="9" width="8" height="6" rx="3" transform="rotate(-30 17.5 12)" />
      </g>
    </Svg>
  );
}

/** Solitaire ring with a heart-cut stone; the stone lifts on hover. */
export function IconRing({ className, draw }: IconProps) {
  return (
    <Svg name="ring" className={className} draw={draw}>
      <circle pathLength={L} cx="12" cy="15" r="5.8" />
      <g className="zi-hop">
        <path pathLength={L} d="m9.2 6.4 1.3-2.2h3l1.3 2.2L12 9.4Z" />
        <path d="M9.2 6.4h5.6" />
      </g>
    </Svg>
  );
}
