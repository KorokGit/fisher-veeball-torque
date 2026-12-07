import topworks from '../data/topworks.json'

type NpsRow = {
  shaftIn: string
  shaftInNum: number
  T: number
  U: number | null
  W: number
  drive: string
  shaftNote?: string
  styleFRef?: string
  rectLengthT?: number
  rectWidthU?: number | null
  boltHoleW?: number
  flangeThkW?: number
  keyCount?: number
  keyedOptionKeyCount?: number | null
  square?: { C: number; D: number; E: number; S: string } | null
}

function fmtIn(n: number | null | undefined): string {
  if (n == null || Number.isNaN(n)) return '—'
  const rounded = Math.round(n * 1000) / 1000
  return `${rounded} in`
}

function DimRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] py-1.5 last:border-0">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="mono text-sm font-medium text-[var(--ink)] whitespace-nowrap">
        {value}
      </dd>
    </div>
  )
}

/** Style F rectangular mounting yoke — Ref A (2-bolt) or Ref B (4-bolt). */
function RectangularYokeDrawing({
  refStyle,
}: {
  refStyle: 'A' | 'B'
}) {
  const cx = 160
  const cy = 150

  if (refStyle === 'A') {
    // Narrow rectangular yoke, T vertical bolt span, W hole Ø
    return (
      <svg viewBox="0 0 320 300" className="h-auto w-full max-w-md" aria-hidden>
        <rect width="320" height="300" fill="#fafbfc" rx="8" />
        <text x="16" y="22" fontSize="11" fill="#5a6a7a" fontFamily="system-ui, sans-serif">
          Plan · Style F Ref A (rectangular)
        </text>
        {/* Outer rectangular flange */}
        <path
          d="M70 55 H250 L270 95 V205 L250 245 H70 L50 205 V95 Z"
          fill="#fff"
          stroke="#1a2a3a"
          strokeWidth="2"
        />
        {/* Inner packing / shaft bore */}
        <circle cx={cx} cy={cy} r={28} fill="#1a2a3a" />
        <circle cx={cx} cy={cy} r={18} fill="#f3f1ea" stroke="#c4a35a" strokeWidth="1.5" />
        {/* 4-hole inner pattern */}
        {[
          [-22, -22],
          [22, -22],
          [-22, 22],
          [22, 22],
        ].map(([dx, dy], i) => (
          <circle
            key={i}
            cx={cx + dx}
            cy={cy + dy}
            r={4}
            fill="#fff"
            stroke="#1a2a3a"
            strokeWidth="1"
          />
        ))}
        {/* Outer 2 bolts on T */}
        <circle cx={cx} cy={70} r={9} fill="#fff" stroke="#1a2a3a" strokeWidth="1.5" />
        <circle cx={cx} cy={230} r={9} fill="#fff" stroke="#1a2a3a" strokeWidth="1.5" />
        {/* T dimension */}
        <line x1={290} y1={70} x2={290} y2={230} stroke="#c4a35a" strokeWidth="1.25" />
        <line x1={284} y1={70} x2={296} y2={70} stroke="#c4a35a" strokeWidth="1" />
        <line x1={284} y1={230} x2={296} y2={230} stroke="#c4a35a" strokeWidth="1" />
        <text
          x={304}
          y={155}
          fontSize="12"
          fill="#8a7340"
          fontFamily="ui-monospace, monospace"
        >
          T
        </text>
        <text
          x={cx + 14}
          y={66}
          fontSize="10"
          fill="#5a6a7a"
          fontFamily="ui-monospace, monospace"
        >
          W Ø
        </text>
        <text
          x={cx}
          y={288}
          textAnchor="middle"
          fontSize="11"
          fill="#1a2a3a"
          fontFamily="ui-monospace, monospace"
        >
          Rectangular yoke
        </text>
      </svg>
    )
  }

  // Ref B — wider rectangular, T × U bolt rectangle
  return (
    <svg viewBox="0 0 320 300" className="h-auto w-full max-w-md" aria-hidden>
      <rect width="320" height="300" fill="#fafbfc" rx="8" />
      <text x="16" y="22" fontSize="11" fill="#5a6a7a" fontFamily="system-ui, sans-serif">
        Plan · Style F Ref B (rectangular)
      </text>
      <path
        d="M55 48 H265 L290 88 V212 L265 252 H55 L30 212 V88 Z"
        fill="#fff"
        stroke="#1a2a3a"
        strokeWidth="2"
      />
      <circle cx={cx} cy={cy} r={32} fill="#1a2a3a" />
      <circle cx={cx} cy={cy} r={20} fill="#f3f1ea" stroke="#c4a35a" strokeWidth="1.5" />
      {[
        [-26, -26],
        [26, -26],
        [-26, 26],
        [26, 26],
      ].map(([dx, dy], i) => (
        <circle
          key={i}
          cx={cx + dx}
          cy={cy + dy}
          r={4}
          fill="#fff"
          stroke="#1a2a3a"
          strokeWidth="1"
        />
      ))}
      {/* 4 outer bolts at T×U corners */}
      {[
        [118, 68],
        [202, 68],
        [118, 232],
        [202, 232],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={9}
          fill="#fff"
          stroke="#1a2a3a"
          strokeWidth="1.5"
        />
      ))}
      {/* T vertical */}
      <line x1={300} y1={68} x2={300} y2={232} stroke="#c4a35a" strokeWidth="1.25" />
      <line x1={294} y1={68} x2={306} y2={68} stroke="#c4a35a" strokeWidth="1" />
      <line x1={294} y1={232} x2={306} y2={232} stroke="#c4a35a" strokeWidth="1" />
      <text x={308} y={155} fontSize="12" fill="#8a7340" fontFamily="ui-monospace, monospace">
        T
      </text>
      {/* U horizontal */}
      <line x1={118} y1={40} x2={202} y2={40} stroke="#c4a35a" strokeWidth="1.25" />
      <line x1={118} y1={34} x2={118} y2={46} stroke="#c4a35a" strokeWidth="1" />
      <line x1={202} y1={34} x2={202} y2={46} stroke="#c4a35a" strokeWidth="1" />
      <text x={155} y={34} fontSize="12" fill="#8a7340" fontFamily="ui-monospace, monospace">
        U
      </text>
      <text
        x={210}
        y={64}
        fontSize="10"
        fill="#5a6a7a"
        fontFamily="ui-monospace, monospace"
      >
        W Ø
      </text>
      <text
        x={cx}
        y={288}
        textAnchor="middle"
        fontSize="11"
        fill="#1a2a3a"
        fontFamily="ui-monospace, monospace"
      >
        Rectangular yoke T × U
      </text>
    </svg>
  )
}

export function TopworksPanel({ nps }: { nps: number }) {
  const key = String(nps)
  const altKey = Number.isInteger(nps) ? String(nps) : String(nps)
  const row = (topworks.byNps as Record<string, NpsRow>)[key] ??
    (topworks.byNps as Record<string, NpsRow>)[altKey] ??
    null

  // Handle 1.5 stored as "1.5"
  const resolved =
    row ??
    (topworks.byNps as Record<string, NpsRow>)[
      nps === 1.5 ? '1.5' : key
    ] ??
    null

  const refStyle: 'A' | 'B' =
    resolved?.styleFRef === 'A' || (resolved != null && resolved.shaftInNum <= 0.625)
      ? 'A'
      : 'B'

  const items: { label: string; value: string }[] = []
  if (resolved) {
    items.push(
      { label: 'Drive', value: 'Fisher spline (Style F yoke)' },
      {
        label: 'Number of keys',
        value:
          resolved.keyCount === 0
            ? '0 (splined shaft)'
            : String(resolved.keyCount ?? 0),
      },
      {
        label: 'Shaft Ø S',
        value: resolved.shaftNote
          ? `${resolved.shaftIn} in (${resolved.shaftNote})`
          : `${resolved.shaftIn} in`,
      },
      { label: 'Style F figure', value: `Reference ${refStyle}` },
      {
        label: 'Rectangular bolt span T',
        value: fmtIn(resolved.rectLengthT ?? resolved.T),
      },
    )
    if (resolved.keyedOptionKeyCount != null) {
      items.push({
        label: 'Keyed-shaft option · # of keys',
        value: String(resolved.keyedOptionKeyCount),
      })
    }
    if (refStyle === 'B') {
      items.push({
        label: 'Rectangular bolt span U',
        value: fmtIn(resolved.rectWidthU ?? resolved.U),
      })
    }
    items.push(
      {
        label: 'Mounting bolt hole Ø W',
        value: fmtIn(resolved.boltHoleW ?? resolved.W),
      },
      {
        label: 'Mounting flange thickness W',
        value: fmtIn(resolved.flangeThkW ?? resolved.W),
      },
      {
        label: 'CL to mounting face T',
        value: fmtIn(resolved.T),
      },
    )
    if (resolved.U != null) {
      items.push({
        label: 'Alignment boss / pilot U',
        value: fmtIn(resolved.U),
      })
    }
    if (resolved.square) {
      items.push(
        {
          label: 'Square option C (across flats)',
          value: fmtIn(resolved.square.C),
        },
        { label: 'Square option D', value: fmtIn(resolved.square.D) },
        { label: 'Square option E', value: fmtIn(resolved.square.E) },
      )
    }
  }

  return (
    <section className="mt-8 rounded-xl border border-[var(--line)] bg-white/90 p-5 shadow-[0_10px_30px_rgba(16,32,51,0.06)] sm:p-6">
      <div className="mb-1 flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-lg font-semibold text-[var(--steel-deep)]">
          Topworks / mounting dimensions
        </h2>
        <p className="text-xs text-[var(--muted)]">Style F · inches</p>
      </div>
      <p className="mb-5 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
        Rectangular Style F actuator yoke interface for the selected NPS — not
        a circular ISO mounting flange.
      </p>

      {resolved == null ? (
        <p className="rounded-lg border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-6 text-sm text-[var(--muted)]">
          No Style F mounting row for this size in Table 11.
        </p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <RectangularYokeDrawing refStyle={refStyle} />
          <dl>
            {items.map((it) => (
              <DimRow key={it.label} label={it.label} value={it.value} />
            ))}
          </dl>
        </div>
      )}

      <ul className="mt-5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--muted)]">
        {topworks.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  )
}
