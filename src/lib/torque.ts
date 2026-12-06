import data from '../data/torque-data.json'

export type SealId = 'tcm' | 'hd' | 'flowring'

export type TorqueInputs = {
  nps: number
  dpShutoffPsi: number
  dpEffPsi: number
  rotationDeg: 60 | 70
  sealId: SealId
  tempF: number
  customerSf: number
}

export type TorqueResult = {
  available: boolean
  shaftIn: string | null
  A: number | null
  B: number | null
  C: number | null
  maxTdInlb: number | null
  maxShutoffDp: number | null
  documentSf: number
  appliedSf: number
  dpShutoffUsed: number | null
  dpEffUsed: number | null
  shutoffCapped: boolean
  effCapped: boolean
  tbInlb: number | null
  tdInlb: number | null
  btoInlb: number | null
  btoFtlb: number | null
  btoNm: number | null
  runInlb: number | null
  runFtlb: number | null
  runNm: number | null
  etcInlb: number | null
  etcFtlb: number | null
  etcNm: number | null
  tdOk: boolean | null
  pressureOk: boolean | null
  expressionText: string
}

export const SIZES = data.sizes as number[]
export const ROTATIONS = data.rotations as number[]
export const DOCUMENT_SF = data.documentSf as number
export const SEAL_OPTIONS = data.sealOptions as {
  id: SealId
  label: string
  bearing: string
}[]

type Coef = (typeof data.coefficients)[number]
const coefByNps = new Map(data.coefficients.map((c) => [c.nps, c as Coef]))

function maxShutoffDpPsi(
  sealId: SealId,
  nps: number,
  tempF: number,
): number | null {
  const seal = data.maxShutoffDp[sealId]
  if (!seal) return null
  const bands = [...seal.byTempF].sort((a, b) => a.maxTempF - b.maxTempF)
  const band =
    bands.find((b) => tempF <= b.maxTempF) ?? bands[bands.length - 1]
  const v = band.byNps[String(nps) as keyof typeof band.byNps]
  return typeof v === 'number' ? v : null
}

function toFtlb(inlb: number): number {
  return inlb / 12
}

function toNm(inlb: number): number {
  return inlb * 0.112984829
}

export function calculateTorque(inputs: TorqueInputs): TorqueResult {
  const {
    nps,
    dpShutoffPsi,
    dpEffPsi,
    rotationDeg,
    sealId,
    tempF,
    customerSf,
  } = inputs

  const coef = coefByNps.get(nps)
  const documentSf = DOCUMENT_SF
  const appliedSf = Math.max(customerSf || 0, documentSf)
  const maxShutoffDp = maxShutoffDpPsi(sealId, nps, tempF)

  if (!coef) {
    return {
      available: false,
      shaftIn: null,
      A: null,
      B: null,
      C: null,
      maxTdInlb: null,
      maxShutoffDp,
      documentSf,
      appliedSf,
      dpShutoffUsed: null,
      dpEffUsed: null,
      shutoffCapped: false,
      effCapped: false,
      tbInlb: null,
      tdInlb: null,
      btoInlb: null,
      btoFtlb: null,
      btoNm: null,
      runInlb: null,
      runFtlb: null,
      runNm: null,
      etcInlb: null,
      etcFtlb: null,
      etcNm: null,
      tdOk: null,
      pressureOk: null,
      expressionText: 'N/A — size not in handbook V-notch table',
    }
  }

  const C = rotationDeg === 60 ? coef.C60 : coef.C70
  const shutoffCap = maxShutoffDp ?? dpShutoffPsi
  const dpShutoffUsed = Math.min(dpShutoffPsi, shutoffCap)
  const shutoffCapped = maxShutoffDp != null && dpShutoffPsi > maxShutoffDp
  const dpEffUsed = Math.min(dpEffPsi, shutoffCap)
  const effCapped = maxShutoffDp != null && dpEffPsi > maxShutoffDp

  const tbInlb = coef.A * dpShutoffUsed + coef.B
  const tdInlb = C * dpEffUsed
  const btoInlb = tbInlb * appliedSf
  const runInlb = tdInlb * appliedSf
  // Composition-seal seating demand uses the same breakout basis as TB
  const etcInlb = btoInlb

  return {
    available: true,
    shaftIn: coef.shaftIn,
    A: coef.A,
    B: coef.B,
    C,
    maxTdInlb: coef.maxTdInlb,
    maxShutoffDp,
    documentSf,
    appliedSf,
    dpShutoffUsed,
    dpEffUsed,
    shutoffCapped,
    effCapped,
    tbInlb,
    tdInlb,
    btoInlb,
    btoFtlb: toFtlb(btoInlb),
    btoNm: toNm(btoInlb),
    runInlb,
    runFtlb: toFtlb(runInlb),
    runNm: toNm(runInlb),
    etcInlb,
    etcFtlb: toFtlb(etcInlb),
    etcNm: toNm(etcInlb),
    tdOk: tdInlb <= coef.maxTdInlb,
    pressureOk: !shutoffCapped && !effCapped,
    expressionText: `TB = ${fmt(coef.A)} × ΔPshutoff + ${fmt(coef.B)}; TD = ${fmt(C)} × ΔPeff`,
  }
}

export function fmt(n: number, digits = 2): string {
  return n.toLocaleString('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: Number.isInteger(n) ? 0 : Math.min(digits, 2),
  })
}

export function fmtInt(n: number): string {
  return Math.round(n).toLocaleString('en-US')
}
