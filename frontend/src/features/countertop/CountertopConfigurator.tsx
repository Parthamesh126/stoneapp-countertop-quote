import { useMemo, useState } from 'react';
import {
  calculateQuote,
  type CountertopConfig,
  type CountertopShape,
  type EdgeProfile,
  type Material,
} from './pricing';

export const defaultCountertopConfig: CountertopConfig = {
  shape: 'rectangle', widthIn: 96, depthIn: 25.5, returnWidthIn: 25.5,
  legDepthIn: 18, material: 'Quartz', edge: 'standard', cornerFinish: 'eased', sinkCount: 1, waterfallEnds: 1,
};

const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

function shapePoints(config: CountertopConfig): [number, number][] {
  const { shape, widthIn: w, depthIn: d, returnWidthIn: r, legDepthIn: leg } = config;
  if (shape === 'l-shape') return [[0, 0], [w, 0], [w, leg], [r, leg], [r, d], [0, d]];
  if (shape === 'u-shape') return [[0, 0], [w, 0], [w, d], [w - r, d], [w - r, leg], [r, leg], [r, d], [0, d]];
  return [[0, 0], [w, 0], [w, d], [0, d]];
}

function Drawing({ config }: { config: CountertopConfig }) {
  const points = shapePoints(config);
  const maxX = Math.max(...points.map(([x]) => x));
  const maxY = Math.max(...points.map(([, y]) => y));
  // Keep room around the slab for dimension extension lines and labels.
  const scale = Math.min(500 / maxX, 260 / maxY);
  const offsetX = (720 - maxX * scale) / 2;
  const offsetY = (390 - maxY * scale) / 2 + 14;
  const px = (x: number) => offsetX + x * scale;
  const py = (y: number) => offsetY + y * scale;
  const path = points.map(([x, y], index) => `${index ? 'L' : 'M'} ${px(x)} ${py(y)}`).join(' ') + ' Z';

  // Sink symbols are sized in proportion to the drawing scale, not fixed SVG pixels.
  // This keeps them legible while ensuring multiple sinks remain inside the top run.
  const sinkGapIn = 6;
  const sinkWidthIn = Math.min(30, Math.max(4, (config.widthIn - 4 - (config.sinkCount - 1) * sinkGapIn) / Math.max(config.sinkCount, 1)));
  const sinkBandDepth = config.shape === 'rectangle' ? config.depthIn : config.legDepthIn;
  const sinkDepthIn = Math.min(18, Math.max(4, sinkBandDepth - 4));
  const sinkCenterY = sinkBandDepth / 2;
  const sinkCenters = Array.from({ length: config.sinkCount }, (_, index) =>
    config.widthIn / 2 + (index - (config.sinkCount - 1) / 2) * (sinkWidthIn + sinkGapIn));

  const widthDimY = Math.max(26, offsetY - 24);
  const depthDimX = Math.max(28, offsetX - 28);
  const returnDimY = Math.min(378, py(config.depthIn) + 18);
  const legDimX = px(config.returnWidthIn / 2);

  return (
    <svg className="countertop-svg" viewBox="0 0 720 440" role="img" aria-label={`${config.shape} countertop drawing with dimensions`}>
      <defs>
        <pattern id="stone-grain" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#e9e5dc" />
          <path d="M-3 8 Q5 3 12 10 T27 8 M2 22 Q10 15 18 20" fill="none" stroke="#d5cfc3" strokeWidth="1" opacity=".7" />
          <circle cx="5" cy="5" r="1" fill="#c7c0b3" opacity=".55" />
        </pattern>
        <marker id="dimension-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse">
          <path d="M0 0 L6 3 L0 6 Z" fill="#68766e" />
        </marker>
      </defs>
      <path d={path} fill="url(#stone-grain)" stroke="#8b8172" strokeWidth="3" strokeLinejoin="round" />
      {sinkCenters.map((center, index) => {
        const sinkX = px(center);
        const sinkY = py(sinkCenterY);
        const sinkWidth = sinkWidthIn * scale;
        const sinkDepth = sinkDepthIn * scale;
        return (
          <g key={index} transform={`translate(${sinkX},${sinkY})`}>
            <rect x={-sinkWidth / 2} y={-sinkDepth / 2} width={sinkWidth} height={sinkDepth} rx={Math.min(9, sinkDepth / 4)} fill="#b8c4c9" stroke="#64747b" strokeWidth="2" />
            <rect x={-sinkWidth / 2 + 5} y={-sinkDepth / 2 + 5} width={Math.max(2, sinkWidth - 10)} height={Math.max(2, sinkDepth - 10)} rx="5" fill="none" stroke="#eef3f4" strokeWidth="1.2" />
            <circle cx="0" cy={sinkDepth * .22} r={Math.max(2, Math.min(3, sinkDepth * .12))} fill="#64747b" />
            <text y={sinkDepth / 2 + 13} textAnchor="middle" fontSize="10" fill="#4b5960">Sink {index + 1}</text>
          </g>
        );
      })}

      {/* Overall width and depth dimensions */}
      <g className="svg-dimension">
        <path d={`M ${px(0)} ${py(0) - 5} V ${widthDimY + 5} M ${px(config.widthIn)} ${py(0) - 5} V ${widthDimY + 5}`} />
        <line x1={px(0)} y1={widthDimY} x2={px(config.widthIn)} y2={widthDimY} markerStart="url(#dimension-arrow)" markerEnd="url(#dimension-arrow)" />
        <text x={px(config.widthIn / 2)} y={widthDimY - 7} textAnchor="middle">{`${config.widthIn}" overall width`}</text>
        <path d={`M ${px(0) - 5} ${py(0)} H ${depthDimX + 5} M ${px(0) - 5} ${py(config.depthIn)} H ${depthDimX + 5}`} />
        <line x1={depthDimX} y1={py(0)} x2={depthDimX} y2={py(config.depthIn)} markerStart="url(#dimension-arrow)" markerEnd="url(#dimension-arrow)" />
        <text x={depthDimX - 8} y={py(config.depthIn / 2)} textAnchor="middle" transform={`rotate(-90 ${depthDimX - 8} ${py(config.depthIn / 2)})`}>{`${config.depthIn}" overall depth`}</text>
      </g>

      {config.shape !== 'rectangle' && (
        <g className="svg-dimension svg-dimension-secondary">
          <line x1={px(0)} y1={returnDimY} x2={px(config.returnWidthIn)} y2={returnDimY} markerStart="url(#dimension-arrow)" markerEnd="url(#dimension-arrow)" />
          <path d={`M ${px(0)} ${py(config.depthIn)} V ${returnDimY + 3} M ${px(config.returnWidthIn)} ${py(config.depthIn)} V ${returnDimY + 3}`} />
          <text x={px(config.returnWidthIn / 2)} y={returnDimY + 13} textAnchor="middle">{`${config.returnWidthIn}" return`}</text>
          <line x1={legDimX} y1={py(0)} x2={legDimX} y2={py(config.legDepthIn)} markerStart="url(#dimension-arrow)" markerEnd="url(#dimension-arrow)" />
          <text x={legDimX + 7} y={py(config.legDepthIn / 2)} textAnchor="start">{`${config.legDepthIn}" leg depth`}</text>
        </g>
      )}
      <text x="360" y="426" textAnchor="middle" fontSize="11" fill="#66727f">All dimensions in inches · conceptual top view, not a fabrication drawing</text>
    </svg>
  );
}

function NumberField({ label, value, min = 6, max = 240, onChange }: { label: string; value: number; min?: number; max?: number; onChange: (value: number) => void }) {
  return <label className="config-field">{label}<span className="input-with-unit"><input type="number" min={min} max={max} step="0.5" value={value} onChange={(event) => onChange(Math.max(min, Math.min(max, Number(event.target.value) || min)))} /><span>in</span></span></label>;
}

type CountertopConfiguratorProps = {
  initialMaterial?: string;
  initialConfig?: CountertopConfig;
  onSave?: (config: CountertopConfig) => Promise<void>;
};

export function CountertopConfigurator({ initialMaterial, initialConfig, onSave }: CountertopConfiguratorProps) {
  const [config, setConfig] = useState<CountertopConfig>(() => initialConfig ?? ({ ...defaultCountertopConfig, material: (['Granite', 'Quartz', 'Marble'].includes(initialMaterial ?? '') ? initialMaterial : 'Quartz') as Material }));
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const quote = useMemo(() => calculateQuote(config), [config]);
  const update = <K extends keyof CountertopConfig>(key: K, value: CountertopConfig[K]) => setConfig((current) => {
    const next = { ...current, [key]: value };
    if (key === 'edge' && value === 'waterfall' && !next.waterfallEnds) next.waterfallEnds = 1;
    if (key === 'shape') {
      next.widthIn = Math.max(next.shape === 'u-shape' ? 18 : 12, next.widthIn);
      next.depthIn = Math.max(12, next.depthIn);
    }
    if (key === 'widthIn' || key === 'shape') {
      const maxReturn = next.shape === 'u-shape' ? (next.widthIn - 6) / 2 : next.widthIn - 6;
      next.returnWidthIn = Math.max(6, Math.min(next.returnWidthIn, maxReturn));
    }
    if (key === 'depthIn' || key === 'shape') next.legDepthIn = Math.max(6, Math.min(next.legDepthIn, next.depthIn - 6));
    return next;
  });

  return (
    <div className="builder-layout">
      <aside className="builder-panel">
        <div className="panel-heading"><span className="step-number">01</span><div><h2>Countertop shape</h2><p>Choose a starting layout</p></div></div>
        <div className="shape-options">
          {([
            ['rectangle', 'Rectangle', '▱'], ['l-shape', 'L-shaped', '⌞'], ['u-shape', 'U-shaped', '⊔'],
          ] as [CountertopShape, string, string][]).map(([value, label, glyph]) => (
            <button key={value} type="button" className={`shape-option ${config.shape === value ? 'selected' : ''}`} onClick={() => update('shape', value)}>
              <span className="shape-glyph">{glyph}</span><span>{label}</span>
            </button>
          ))}
        </div>
        <div className="panel-divider" />
        <div className="panel-heading"><span className="step-number">02</span><div><h2>Dimensions</h2><p>Measurements in inches</p></div></div>
        <div className="field-grid">
          <NumberField label="Overall width" value={config.widthIn} min={config.shape === 'u-shape' ? 18 : 12} onChange={(v) => update('widthIn', v)} />
          <NumberField label="Overall depth" value={config.depthIn} min={12} onChange={(v) => update('depthIn', v)} />
          {config.shape !== 'rectangle' && <NumberField label="Return width" value={config.returnWidthIn} min={6} max={Math.max(6, config.shape === 'u-shape' ? (config.widthIn - 6) / 2 : config.widthIn - 6)} onChange={(v) => update('returnWidthIn', v)} />}
          {config.shape !== 'rectangle' && <NumberField label="Leg depth" value={config.legDepthIn} min={6} max={Math.max(6, config.depthIn - 6)} onChange={(v) => update('legDepthIn', v)} />}
        </div>
        <div className="panel-divider" />
        <div className="panel-heading"><span className="step-number">03</span><div><h2>Material & finish</h2><p>Choose the surface and details</p></div></div>
        <label className="config-field">Material<select value={config.material} onChange={(e) => update('material', e.target.value as Material)}><option>Granite</option><option>Quartz</option><option>Marble</option></select></label>
        <label className="config-field">Edge profile<select value={config.edge} onChange={(e) => update('edge', e.target.value as EdgeProfile)}><option value="standard">Standard / eased</option><option value="bullnose">Bullnose</option><option value="beveled">Beveled</option><option value="waterfall">Waterfall end panel</option></select></label>
        {config.edge === 'waterfall' && <label className="config-field">Waterfall end panels<select value={config.waterfallEnds ?? 1} onChange={(e) => update('waterfallEnds', Number(e.target.value))}><option value={1}>1 end</option><option value={2}>2 ends</option></select></label>}
        <label className="config-field">Corner finish<select value={config.cornerFinish} onChange={(e) => update('cornerFinish', e.target.value as CountertopConfig['cornerFinish'])}><option value="eased">Eased</option><option value="rounded">Rounded</option><option value="mitered">Mitered</option></select></label>
        <label className="config-field">Sink cutouts<select value={config.sinkCount} onChange={(e) => update('sinkCount', Number(e.target.value))}><option value={0}>No sink</option><option value={1}>1 sink</option><option value={2}>2 sinks</option></select></label>
        <button type="button" className="reset-button" onClick={() => { setConfig(defaultCountertopConfig); setSaveMessage(''); }}>Reset configuration</button>
      </aside>

      <section className="drawing-column">
        <div className="drawing-header"><div><span className="eyebrow">DESIGN PREVIEW</span><h2>Your countertop</h2></div><span className="live-pill"><i /> Live preview</span></div>
        <div className="drawing-stage"><Drawing config={config} /></div>
        <div className="drawing-legend"><span><i className="legend-stone" /> Countertop surface</span><span><i className="legend-sink" /> Sink cutout</span><span>Top view</span></div>
        <div className="measurement-strip"><div><span>Surface area</span><strong>{quote.areaSqFt.toFixed(2)} <small>sq ft</small></strong></div><div><span>Perimeter</span><strong>{quote.perimeterFt.toFixed(1)} <small>linear ft</small></strong></div><div><span>Inside / outside corners</span><strong>{config.shape === 'rectangle' ? 4 : config.shape === 'l-shape' ? 6 : 8}</strong></div></div>
      </section>

      <aside className="quote-panel">
        <div className="quote-topline"><span className="eyebrow">ESTIMATE</span><span className="estimate-tag">Preliminary</span></div>
        <h2>Quote summary</h2>
        <p className="quote-subtitle">A live estimate based on your selections.</p>
        <div className="quote-lines">
          <div><span>{config.material} installed base · {quote.areaSqFt.toFixed(2)} sq ft</span><strong>{money(quote.baseCountertop)}</strong></div>
          {config.edge === 'waterfall'
            ? <div><span>Waterfall end panels · {config.waterfallEnds ?? 1}</span><strong>{money(quote.waterfall)}</strong></div>
            : <div><span>Edge upgrade · {config.edge} · {quote.perimeterFt.toFixed(1)} LF</span><strong>{money(quote.edgeUpgrade)}</strong></div>}
          <div><span>Corner finishing · {config.cornerFinish} · {config.shape === 'rectangle' ? 4 : config.shape === 'l-shape' ? 6 : 8} corners</span><strong>{money(quote.corners)}</strong></div>
          <div><span>Sink cutouts · {config.sinkCount}{config.sinkCount > 0 ? ' (first standard cutout included)' : ''}</span><strong>{money(quote.sinks)}</strong></div>
        </div>
        <div className="quote-total"><span>Estimated total</span><strong>{money(quote.total)}</strong><small>USD · illustrative installed estimate before tax and site-specific extras</small></div>
        <div className="quote-note"><strong>Pricing assumptions</strong><p>Base rate includes material, standard fabrication, standard eased edge and installation. Upgraded edges are estimated per outline linear foot; waterfall panels are priced per end; each sink cutout and non-standard corner finish is itemized. Actual exposed-edge length, slab yield, seams, templating, plumbing and local rates must be confirmed by the fabricator.</p></div>
        {onSave && <div className="design-save">
          <button type="button" className="button" disabled={saving} onClick={async () => {
            setSaving(true); setSaveMessage('');
            try { await onSave(config); setSaveMessage('Design saved successfully.'); }
            catch (error) { setSaveMessage(error instanceof Error ? error.message : 'Could not save design.'); }
            finally { setSaving(false); }
          }}>{saving ? 'Saving…' : 'Save countertop design'}</button>
          {saveMessage && <p className={saveMessage.includes('successfully') ? 'save-success' : 'errors'} role="status">{saveMessage}</p>}
        </div>}
      </aside>
    </div>
  );
}
