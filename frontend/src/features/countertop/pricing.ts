export type CountertopShape = 'rectangle' | 'l-shape' | 'u-shape';
export type Material = 'Granite' | 'Quartz' | 'Marble';
export type EdgeProfile = 'standard' | 'bullnose' | 'beveled' | 'waterfall';
export type CornerFinish = 'eased' | 'rounded' | 'mitered';

export interface CountertopConfig {
  shape: CountertopShape;
  widthIn: number;
  depthIn: number;
  returnWidthIn: number;
  legDepthIn: number;
  material: Material;
  edge: EdgeProfile;
  cornerFinish: CornerFinish;
  sinkCount: number;
  /** Number of waterfall end panels; only used when edge === 'waterfall'. */
  waterfallEnds?: number;
}

// Illustrative USD rates, informed by public US countertop pricing guides.
// Base rates represent an installed countertop with standard fabrication and
// an eased edge. They are NOT supplier quotes and must be replaced with a
// fabricator's local rates before a customer-facing quote is issued.
export const PRICING = {
  installedBasePerSqFt: { Granite: 80, Quartz: 95, Marble: 135 } satisfies Record<Material, number>,
  edgeUpgradePerLinearFt: { standard: 0, bullnose: 15, beveled: 8, waterfall: 0 } satisfies Record<EdgeProfile, number>,
  waterfallPerEnd: 1250,
  cornerFinishPerCorner: { eased: 0, rounded: 8, mitered: 18 } satisfies Record<CountertopConfig['cornerFinish'], number>,
  includedSinkCutouts: 1,
  additionalSinkCutout: 180,
};

const INCHES_PER_SQ_FOOT = 144;
const INCHES_PER_FOOT = 12;

export function getAreaSqFt(config: CountertopConfig): number {
  const { shape, widthIn: w, depthIn: d, returnWidthIn: r, legDepthIn: leg } = config;
  let area = w * d;
  if (shape === 'l-shape') area = w * leg + r * (d - leg);
  if (shape === 'u-shape') area = w * leg + 2 * r * (d - leg);
  return area / INCHES_PER_SQ_FOOT;
}

export function getPerimeterFt(config: CountertopConfig): number {
  const { shape, widthIn: w, depthIn: d, legDepthIn: leg } = config;
  const perimeter = shape === 'u-shape'
    ? 2 * w + 4 * d - 2 * leg
    : 2 * (w + d);
  // For an L, the inward notch adds no net perimeter; a U adds two inner legs.
  return perimeter / INCHES_PER_FOOT;
}

export function getCornerCount(shape: CountertopShape): number {
  return shape === 'rectangle' ? 4 : shape === 'l-shape' ? 6 : 8;
}

export interface QuoteBreakdown {
  areaSqFt: number;
  perimeterFt: number;
  baseCountertop: number;
  edgeUpgrade: number;
  waterfall: number;
  corners: number;
  sinks: number;
  total: number;
}

export function calculateQuote(config: CountertopConfig): QuoteBreakdown {
  const areaSqFt = getAreaSqFt(config);
  const perimeterFt = getPerimeterFt(config);
  const baseCountertop = areaSqFt * PRICING.installedBasePerSqFt[config.material];
  const edgeUpgrade = perimeterFt * PRICING.edgeUpgradePerLinearFt[config.edge];
  const waterfall = config.edge === 'waterfall'
    ? Math.max(0, Math.min(2, config.waterfallEnds ?? 1)) * PRICING.waterfallPerEnd
    : 0;
  const corners = getCornerCount(config.shape) * PRICING.cornerFinishPerCorner[config.cornerFinish];
  const sinks = Math.max(0, config.sinkCount - PRICING.includedSinkCutouts) * PRICING.additionalSinkCutout;
  const total = baseCountertop + edgeUpgrade + waterfall + corners + sinks;
  return { areaSqFt, perimeterFt, baseCountertop, edgeUpgrade, waterfall, corners, sinks, total };
}
