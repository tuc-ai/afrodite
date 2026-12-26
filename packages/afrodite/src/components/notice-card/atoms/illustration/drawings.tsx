import type { FC, ReactNode } from 'react'

/**
 * Os desenhos do `NoticeCard` — mesmo quadro (128×100), mesmo traço e uma linha de chão, para lerem
 * como um conjunto. Cores pelos tokens `--illustration-*` (`tokens/semantic.ts`): papel, traço, chão e
 * brilhos trocam no escuro, o glifo do selo (`GLYPH`) fica claro, a marca segue a label. Decorativos: o aviso se descreve em texto.
 */
export const INK = 'var(--illustration-ink)'
const GROUND = 'var(--illustration-ground)'
export const PAPER = 'var(--illustration-paper)'
export const GLYPH = 'var(--illustration-glyph)'
export const PAPER_SHADE = 'var(--illustration-paper-shade)'
export const MUTED = 'var(--illustration-muted)'
export const BRAND = 'var(--illustration-brand)'
const BRAND_STRONG = 'var(--illustration-brand-strong)'
const BRAND_SOFT = 'var(--illustration-brand-soft)'
export const AMBER = 'var(--illustration-amber)'
const RED = 'var(--illustration-red)'
const ZINC = 'var(--illustration-zinc)'

const Sparkle: FC<{ x: number; y: number; r: number; fill?: string }> = ({ x, y, r, fill = GROUND }) => {
  const k = r * 0.25
  return (
    <path
      d={`M${x} ${y - r} L${x + k} ${y - k} L${x + r} ${y} L${x + k} ${y + k} L${x} ${y + r} L${x - k} ${y + k} L${x - r} ${y} L${x - k} ${y - k} Z`}
      fill={fill}
    />
  )
}

const Ground: FC = () => <line x1="12" y1="93" x2="116" y2="93" stroke={GROUND} strokeWidth="2" />

/** Folha com canto dobrado e `lines` linhas de texto. */
const Doc: FC<{ x: number; y: number; w: number; h: number; lines?: number; children?: ReactNode }> = ({
  x,
  y,
  w,
  h,
  lines = 4,
  children,
}) => {
  const fold = 12
  return (
    <g>
      <path
        d={`M${x} ${y + 4} a4 4 0 0 1 4 -4 H${x + w - fold} L${x + w} ${y + fold} V${y + h - 4} a4 4 0 0 1 -4 4 H${x + 4} a4 4 0 0 1 -4 -4 Z`}
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d={`M${x + w - fold} ${y} V${y + fold - 4} a4 4 0 0 0 4 4 H${x + w}`}
        fill={PAPER_SHADE}
        stroke={INK}
        strokeWidth="2"
      />
      {Array.from({ length: lines }, (_, index) => (
        <rect
          key={String(index)}
          x={x + 8}
          y={y + 18 + index * 9}
          width={index % 2 === 0 ? w - 22 : (w - 22) * 0.6}
          height="3.5"
          rx="1.75"
          fill={MUTED}
        />
      ))}
      {children}
    </g>
  )
}

const Seal: FC<{ cx: number; cy: number; r?: number; fill: string; children: ReactNode }> = ({
  cx,
  cy,
  r = 15,
  fill,
  children,
}) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="2" />
    {children}
  </g>
)

const Magnifier: FC<{ cx: number; cy: number; children?: ReactNode }> = ({ cx, cy, children }) => (
  <g>
    <line x1={cx + 12} y1={cy + 12} x2={cx + 25} y2={cy + 26} stroke={INK} strokeWidth="7" />
    <line x1={cx + 13} y1={cy + 13} x2={cx + 24} y2={cy + 25} stroke={BRAND_STRONG} strokeWidth="3.5" />
    <circle cx={cx} cy={cy} r="16" fill={PAPER} fillOpacity="0.88" stroke={INK} strokeWidth="3" />
    {children}
  </g>
)

/** Bandeja vazia — nada para mostrar. */
const Empty: FC = () => (
  <>
    <Sparkle x={64} y={20} r={7} />
    <Sparkle x={48} y={10} r={3.5} />
    <Sparkle x={86} y={14} r={4.5} fill={BRAND_STRONG} />
    <Ground />
    <path d="M38 44 H90 L104 66 H24 Z" fill={PAPER_SHADE} stroke={INK} strokeWidth="2" />
    <path
      d="M24 66 H46 Q64 80 82 66 H104 V87 a4 4 0 0 1 -4 4 H28 a4 4 0 0 1 -4 -4 Z"
      fill={BRAND_SOFT}
      stroke={INK}
      strokeWidth="2"
    />
  </>
)

/** Tomada desconectada com faísca — a leitura falhou. */
const Connection: FC = () => (
  <>
    <Sparkle x={20} y={20} r={5} />
    <Sparkle x={108} y={18} r={4} />
    <Ground />
    <path d="M10 82 C26 82 26 58 40 58" stroke={INK} strokeWidth="3" />
    <rect x="40" y="48" width="20" height="20" rx="4" fill={BRAND} stroke={INK} strokeWidth="2" />
    <rect x="60" y="52" width="8" height="3.5" rx="1" fill={INK} />
    <rect x="60" y="60" width="8" height="3.5" rx="1" fill={INK} />
    <rect x="80" y="46" width="22" height="24" rx="4" fill={PAPER} stroke={INK} strokeWidth="2" />
    <rect x="84" y="52" width="6" height="3.5" rx="1" fill={INK} />
    <rect x="84" y="60" width="6" height="3.5" rx="1" fill={INK} />
    <path d="M102 58 C114 58 112 82 122 82" stroke={INK} strokeWidth="3" />
    <path d="M74 36 L70 46 L76 46 L72 56" stroke={AMBER} strokeWidth="2.4" />
    <Sparkle x={78} y={30} r={3} fill={AMBER} />
  </>
)

/** Documento com selo de cadeado — o dado existe, o acesso é que falta. */
const Forbidden: FC = () => (
  <>
    <Sparkle x={18} y={18} r={5} />
    <Sparkle x={110} y={24} r={4} />
    <Ground />
    <Doc x={30} y={12} w={50} h={78} lines={5} />
    <Seal cx={86} cy={66} fill={ZINC}>
      <path d="M81 64 V60 a5 5 0 0 1 10 0 V64" stroke={GLYPH} strokeWidth="2.4" />
      <rect x="79.5" y="63.5" width="13" height="10" rx="2" fill={GLYPH} />
    </Seal>
  </>
)

/** Documento com lupa e interrogação — não encontrado. */
const NotFound: FC = () => (
  <>
    <Sparkle x={16} y={18} r={5} />
    <Sparkle x={112} y={20} r={4} fill={BRAND_STRONG} />
    <Ground />
    <Doc x={26} y={12} w={50} h={78} lines={5} />
    <Magnifier cx={86} cy={54}>
      <path d="M81.5 49.5 a4.5 4.5 0 1 1 6.5 4 c-1.6 0.9 -2 1.8 -2 3.5" stroke={INK} strokeWidth="2.4" />
      <circle cx="86" cy="62.5" r="1.5" fill={INK} />
    </Magnifier>
  </>
)

/** Documento com gráfico e lupa — em análise. */
const Analysis: FC = () => (
  <>
    <Sparkle x={18} y={18} r={6} />
    <Sparkle x={112} y={20} r={4.5} fill={BRAND_STRONG} />
    <Sparkle x={20} y={76} r={3} />
    <Ground />
    <Doc x={30} y={12} w={52} h={78} lines={2}>
      <rect x="40" y="62" width="8" height="20" fill={BRAND_SOFT} stroke={INK} strokeWidth="1.4" />
      <rect x="52" y="52" width="8" height="30" fill={BRAND} stroke={INK} strokeWidth="1.4" />
      <rect x="64" y="44" width="8" height="38" fill={BRAND_STRONG} stroke={INK} strokeWidth="1.4" />
    </Doc>
    <Magnifier cx={88} cy={56}>
      <path d="M79 62 L85 55 L90 59 L97 50" stroke={BRAND_STRONG} strokeWidth="2.2" />
    </Magnifier>
  </>
)

/** Documento com selo de aprovado e fitas. */
const Approved: FC = () => (
  <>
    <Sparkle x={18} y={16} r={7} />
    <Sparkle x={30} y={6} r={3.5} />
    <Sparkle x={114} y={28} r={5} fill={BRAND_STRONG} />
    <Sparkle x={110} y={46} r={3} />
    <Ground />
    <Doc x={28} y={12} w={50} h={78} lines={5} />
    <path d="M79 74 L75 92 L82 88 L86 94 L89 76 Z" fill={BRAND_STRONG} stroke={INK} strokeWidth="2" />
    <path d="M97 74 L101 92 L94 88 L90 94 L87 76 Z" fill={BRAND_STRONG} stroke={INK} strokeWidth="2" />
    <Seal cx={88} cy={64} r={16} fill={BRAND}>
      <circle cx="88" cy="64" r="11" stroke={BRAND_SOFT} strokeWidth="1.5" />
      <path d="M81.5 64 L86 68.5 L95 59.5" stroke={GLYPH} strokeWidth="3" />
    </Seal>
  </>
)

/** Documento com selo vermelho de "não" — recusado. */
const Rejected: FC = () => (
  <>
    <Sparkle x={18} y={18} r={5} />
    <Sparkle x={110} y={24} r={4} />
    <Ground />
    <Doc x={30} y={12} w={50} h={78} lines={5} />
    <Seal cx={86} cy={66} fill={RED}>
      <path d="M80.5 60.5 L91.5 71.5 M91.5 60.5 L80.5 71.5" stroke={GLYPH} strokeWidth="3.2" />
    </Seal>
  </>
)

/** Documento com selo cinza de bloqueio — cancelado ou removido. */
const Cancelled: FC = () => (
  <>
    <Sparkle x={18} y={18} r={5} />
    <Sparkle x={110} y={24} r={4} />
    <Ground />
    <Doc x={30} y={12} w={50} h={78} lines={5} />
    <Seal cx={86} cy={66} fill={ZINC}>
      <circle cx="86" cy="66" r="7.5" stroke={GLYPH} strokeWidth="2.6" />
      <line x1="80.7" y1="71.3" x2="91.3" y2="60.7" stroke={GLYPH} strokeWidth="2.6" />
    </Seal>
  </>
)

/** Duas folhas e selo âmbar com seta para cima — reenviar documentos. */
const Documents: FC = () => (
  <>
    <Sparkle x={16} y={16} r={6} />
    <Sparkle x={112} y={14} r={4.5} fill={BRAND_STRONG} />
    <Ground />
    <Doc x={40} y={8} w={44} h={66} lines={3} />
    <Doc x={22} y={18} w={48} h={72} lines={5} />
    <Seal cx={88} cy={66} fill={AMBER}>
      <path d="M88 73 V59 M82 65 L88 59 L94 65" stroke={INK} strokeWidth="2.6" />
    </Seal>
  </>
)

export const DRAWINGS = {
  empty: Empty,
  connection: Connection,
  forbidden: Forbidden,
  'not-found': NotFound,
  analysis: Analysis,
  approved: Approved,
  rejected: Rejected,
  cancelled: Cancelled,
  documents: Documents,
} satisfies Record<string, FC>

export type NoticeIllustrationName = keyof typeof DRAWINGS
