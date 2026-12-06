import { useMemo, useState } from 'react'
import korokLogo from './assets/korok-logo.png'
import { TopworksPanel } from './components/TopworksPanel'
import torqueData from './data/torque-data.json'
import {
  DOCUMENT_SF,
  SEAL_OPTIONS,
  SIZES,
  calculateTorque,
  fmt,
  fmtInt,
  type SealId,
} from './lib/torque'

const fieldClass =
  'w-full rounded-md border border-[var(--line)] bg-[var(--input)] px-3 py-2.5 text-[15px] outline-none transition focus:border-[var(--steel)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--steel)_25%,transparent)]'

function StatusPill({
  ok,
  okText,
  failText,
  warnText,
  warn,
}: {
  ok: boolean | null
  okText: string
  failText: string
  warn?: boolean
  warnText?: string
}) {
  if (ok == null) return <span className="text-[var(--muted)]">—</span>
  if (warn) {
    return (
      <span className="inline-flex rounded-full bg-[#fff1d6] px-2.5 py-1 text-sm font-semibold text-[var(--warn)]">
        {warnText}
      </span>
    )
  }
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-sm font-semibold ${
        ok
          ? 'bg-[#e5f6ec] text-[var(--ok)]'
          : 'bg-[#fde8eb] text-[var(--fail)]'
      }`}
    >
      {ok ? okText : failText}
    </span>
  )
}

export default function App() {
  const [nps, setNps] = useState(6)
  const [dpShutoffPsi, setDpShutoffPsi] = useState(150)
  const [dpEffPsi, setDpEffPsi] = useState(50)
  const [rotationDeg, setRotationDeg] = useState<60 | 70>(70)
  const [sealId, setSealId] = useState<SealId>('tcm')
  const [tempF, setTempF] = useState(100)
  const [customerSf, setCustomerSf] = useState(DOCUMENT_SF)

  const result = useMemo(
    () =>
      calculateTorque({
        nps,
        dpShutoffPsi,
        dpEffPsi,
        rotationDeg,
        sealId,
        tempF,
        customerSf,
      }),
    [nps, dpShutoffPsi, dpEffPsi, rotationDeg, sealId, tempF, customerSf],
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8 flex items-start justify-between gap-4 sm:gap-8">
        <div className="min-w-0">
          <p className="mb-2 text-sm font-semibold tracking-[0.14em] text-[var(--gold)] uppercase">
            Fisher Vee-Ball V150 / V200 / V300
          </p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[var(--page-ink)] sm:text-4xl">
            Rotary control valve torque calculator
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--page-muted)]">
            Actuator sizing torque from the Fisher Control Valve Handbook
            (V-notch ball, composition seal factors). Formulas:{' '}
            <span className="mono font-semibold text-[var(--page-ink)]">
              TB = A × ΔPshutoff + B
            </span>
            {' · '}
            <span className="mono font-semibold text-[var(--page-ink)]">
              TD = C × ΔPeff
            </span>{' '}
            (lbf·in)
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-center pt-0.5">
          <img
            src={korokLogo}
            alt="Korok Actuators"
            className="h-16 w-16 object-contain sm:h-[4.75rem] sm:w-[4.75rem]"
          />
          <span className="brand-wordmark mt-2 text-[11px] sm:text-xs">
            KOROK
          </span>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <section className="rounded-xl border border-[var(--line)] bg-white/90 p-5 shadow-[0_10px_30px_rgba(16,32,51,0.06)] backdrop-blur sm:p-6">
          <h2 className="mb-4 text-lg font-semibold text-[var(--steel-deep)]">
            Inputs
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                Valve size (NPS, in)
              </span>
              <select
                className={fieldClass}
                value={nps}
                onChange={(e) => setNps(Number(e.target.value))}
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                Max rotation
              </span>
              <select
                className={fieldClass}
                value={rotationDeg}
                onChange={(e) =>
                  setRotationDeg(Number(e.target.value) as 60 | 70)
                }
              >
                <option value={60}>60°</option>
                <option value={70}>70°</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                Shutoff ΔP (psi)
              </span>
              <input
                className={fieldClass}
                type="number"
                min={0}
                step={1}
                value={dpShutoffPsi}
                onChange={(e) => setDpShutoffPsi(Number(e.target.value))}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                Effective flowing ΔP (psi)
              </span>
              <input
                className={fieldClass}
                type="number"
                min={0}
                step={1}
                value={dpEffPsi}
                onChange={(e) => setDpEffPsi(Number(e.target.value))}
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium">
                Ball seal (max ΔP table)
              </span>
              <select
                className={fieldClass}
                value={sealId}
                onChange={(e) => setSealId(e.target.value as SealId)}
              >
                {SEAL_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                Operating temperature (°F)
              </span>
              <input
                className={fieldClass}
                type="number"
                step={1}
                value={tempF}
                onChange={(e) => setTempF(Number(e.target.value))}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">
                Customer safety factor
              </span>
              <input
                className={fieldClass}
                type="number"
                min={1}
                step={0.01}
                value={customerSf}
                onChange={(e) => setCustomerSf(Number(e.target.value))}
              />
            </label>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
            Power-sizing SF defaults to 1.33 (same practice as the Grove
            calculator). The larger of document SF and your customer SF is
            applied. Max shutoff ΔP comes from Vee-Ball bulletin Table 10 by
            seal, size, and temperature.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--line)] bg-white/90 p-5 shadow-[0_10px_30px_rgba(16,32,51,0.06)] backdrop-blur sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[var(--steel-deep)]">
              Results
            </h2>
            <StatusPill
              ok={result.available}
              okText="Data available"
              failText="Size not in chart"
            />
          </div>

          <div className="mb-5 grid gap-3">
            <p className="text-sm font-semibold tracking-wide text-[var(--steel-deep)] uppercase">
              Main torque requirements (with SF)
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <TorqueHighlight
                code="BTO"
                title="Break to open"
                detail="TB = A×ΔPshutoff + B, then SF"
                inlb={result.btoInlb}
                accent="steel"
              />
              <TorqueHighlight
                code="RUN"
                title="Running / dynamic"
                detail="TD = C×ΔPeff, then SF"
                inlb={result.runInlb}
                accent="slate"
              />
              <TorqueHighlight
                code="ETC"
                title="End to close"
                detail="Seating uses breakout basis"
                inlb={result.etcInlb}
                accent="accent"
              />
            </div>
          </div>

          <dl className="grid gap-3 sm:grid-cols-2">
            <ResultRow
              label="Torque expressions"
              value={result.expressionText}
              wide
            />
            <ResultRow
              label="Shaft diameter"
              value={result.shaftIn == null ? '—' : `${result.shaftIn}"`}
            />
            <ResultRow
              label="Factor A"
              value={result.A == null ? '—' : fmt(result.A, 2)}
            />
            <ResultRow
              label="Factor B"
              value={
                result.B == null ? '—' : `${fmt(result.B)} lbf·in`
              }
            />
            <ResultRow
              label={`Factor C @ ${rotationDeg}°`}
              value={result.C == null ? '—' : fmt(result.C, 2)}
            />
            <ResultRow
              label="ΔPshutoff used"
              value={
                result.dpShutoffUsed == null
                  ? '—'
                  : `${fmtInt(result.dpShutoffUsed)} psi${result.shutoffCapped ? ' (capped)' : ''}`
              }
            />
            <ResultRow
              label="ΔPeff used"
              value={
                result.dpEffUsed == null
                  ? '—'
                  : `${fmtInt(result.dpEffUsed)} psi${result.effCapped ? ' (capped)' : ''}`
              }
            />
            <ResultRow
              label="TB / TD unfactored"
              value={
                result.tbInlb == null || result.tdInlb == null
                  ? '—'
                  : `${fmtInt(result.tbInlb)} / ${fmtInt(result.tdInlb)} lbf·in`
              }
            />
            <ResultRow
              label="Applied safety factor"
              value={`${fmt(result.appliedSf, 2)} (doc ${fmt(result.documentSf, 2)})`}
            />
            <ResultRow
              label="Max shutoff ΔP (trim)"
              value={
                result.maxShutoffDp == null
                  ? '—'
                  : `${fmtInt(result.maxShutoffDp)} psi`
              }
            />
            <ResultRow
              label="Max TD (handbook)"
              value={
                result.maxTdInlb == null
                  ? '—'
                  : `${fmtInt(result.maxTdInlb)} lbf·in`
              }
            />
          </dl>

          <div className="mt-5 flex flex-wrap gap-3">
            <div className="rounded-lg border border-[var(--line)] px-3 py-2">
              <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
                Pressure check
              </p>
              <div className="mt-1">
                <StatusPill
                  ok={result.pressureOk}
                  okText="ΔP ≤ trim limit"
                  failText="ΔP exceeds trim limit"
                  warn={result.shutoffCapped || result.effCapped}
                  warnText="ΔP capped at trim limit"
                />
              </div>
            </div>
            <div className="rounded-lg border border-[var(--line)] px-3 py-2">
              <p className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
                Max TD check
              </p>
              <div className="mt-1">
                <StatusPill
                  ok={result.tdOk}
                  okText="TD ≤ Max TD"
                  failText="TD exceeds Max TD"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="mt-8 rounded-xl border border-[var(--line)] bg-white/70 p-5 text-sm leading-relaxed text-[var(--muted)]">
        <p className="font-semibold text-[var(--ink)]">Source notes</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            A / B / C factors: Fisher Control Valve Handbook §5.13.1 — V-notch
            ball with composition seal (composition bearings).
          </li>
          <li>
            Breakout TB for shutoff; dynamic TD for flowing service at the
            selected max rotation (60° or 70°).
          </li>
          <li>
            Max shutoff ΔP from Vee-Ball bulletin D101363X012 Table 10 (do not
            exceed body class rating either).
          </li>
          <li>
            Confirm special trims, attenuators, and project factors with Emerson
            before release.
          </li>
        </ul>

        <Table10Reference sealId={sealId} />
      </footer>

      <TopworksPanel nps={nps} />
    </div>
  )
}

function Table10Reference({ sealId }: { sealId: SealId }) {
  const sealMeta = SEAL_OPTIONS.find((s) => s.id === sealId)
  const sealTable = torqueData.maxShutoffDp[sealId]
  const bands = sealTable?.byTempF ?? []
  const npsCols = SIZES

  const tempLabel = (maxTempF: number, index: number) => {
    if (sealId === 'tcm') {
      const lows = [-50, 100, 200, 300, 400]
      const low = lows[index] ?? ''
      return `${low} to ${maxTempF} °F`
    }
    if (sealId === 'hd') return `−50 to ${maxTempF} °F`
    return `Up to ${maxTempF} °F (flow ring row)`
  }

  return (
    <div className="mt-6 border-t border-[var(--line)] pt-5">
      <p className="font-semibold text-[var(--ink)]">
        Table 10 reference — max allowable shutoff ΔP (psi)
      </p>
      <p className="mt-1 text-sm text-[var(--muted)]">
        D101363X012, PEEK/PTFE bearings
        {sealMeta ? ` · ${sealMeta.label}` : ''}. Values shown for the seal
        selected above. Do not exceed body / flange class ratings.
      </p>
      {sealTable?.note ? (
        <p className="mt-1 text-xs text-[var(--muted)]">{sealTable.note}</p>
      ) : null}

      <div className="mt-3 overflow-x-auto rounded-lg border border-[var(--line)]">
        <table className="min-w-full border-collapse text-left text-xs sm:text-sm">
          <thead className="bg-[var(--panel)]">
            <tr>
              <th className="border-b border-[var(--line)] px-2 py-2 font-semibold text-[var(--ink)] whitespace-nowrap">
                Temp range
              </th>
              {npsCols.map((n) => (
                <th
                  key={n}
                  className="border-b border-[var(--line)] px-2 py-2 font-semibold text-[var(--ink)] mono whitespace-nowrap"
                >
                  {n}&quot;
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bands.map((band, i) => (
              <tr key={band.maxTempF} className="odd:bg-white even:bg-[#fafbfc]">
                <td className="border-b border-[var(--line)] px-2 py-2 text-[var(--ink)] whitespace-nowrap">
                  {tempLabel(band.maxTempF, i)}
                </td>
                {npsCols.map((n) => {
                  const key = String(n) as keyof typeof band.byNps
                  const val = band.byNps[key]
                  return (
                    <td
                      key={n}
                      className="mono border-b border-[var(--line)] px-2 py-2 text-[var(--ink)]"
                    >
                      {typeof val === 'number' ? fmtInt(val) : '—'}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ResultRow({
  label,
  value,
  wide,
}: {
  label: string
  value: string
  wide?: boolean
}) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <dt className="text-xs font-medium tracking-wide text-[var(--muted)] uppercase">
        {label}
      </dt>
      <dd className="mono mt-1 text-[15px] font-medium text-[var(--ink)] break-words">
        {value}
      </dd>
    </div>
  )
}

function TorqueHighlight({
  code,
  title,
  detail,
  inlb,
  accent,
}: {
  code: 'BTO' | 'RUN' | 'ETC'
  title: string
  detail: string
  inlb: number | null
  accent: 'steel' | 'slate' | 'accent'
}) {
  const styles =
    accent === 'steel'
      ? {
          wrap: 'border-[var(--steel)]/35 bg-[color-mix(in_srgb,var(--steel)_8%,white)]',
          code: 'bg-[var(--steel)] text-white',
        }
      : accent === 'accent'
        ? {
            wrap: 'border-[var(--accent)]/40 bg-[color-mix(in_srgb,var(--accent)_9%,white)]',
            code: 'bg-[var(--accent)] text-white',
          }
        : {
            wrap: 'border-[var(--line)] bg-[var(--panel)]',
            code: 'bg-[var(--steel-deep)] text-white',
          }

  return (
    <div
      className={`rounded-xl border-2 p-4 shadow-[0_8px_20px_rgba(16,32,51,0.05)] ${styles.wrap}`}
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`mono rounded-md px-2 py-0.5 text-sm font-bold tracking-wide ${styles.code}`}
        >
          {code}
        </span>
        <span className="text-sm font-semibold text-[var(--ink)]">{title}</span>
      </div>
      <p className="mono text-2xl font-semibold tracking-tight text-[var(--steel-deep)]">
        {inlb == null ? '—' : `${fmtInt(inlb)} in-lb`}
      </p>
      <p className="mono mt-1 text-sm text-[var(--muted)]">
        {inlb == null
          ? ''
          : `${fmt(inlb / 12, 1)} ft-lb · ${fmt(inlb * 0.112984829, 1)} N·m`}
      </p>
      <p className="mt-2 text-xs leading-snug text-[var(--muted)]">{detail}</p>
    </div>
  )
}
