import { useRef } from 'react'
import { ArrowRight, CircleHelp, Download, Upload } from 'lucide-react'
import FeatureGuide from '../components/FeatureGuide.jsx'
import { apiUrl } from '../api.js'
import { formatNumber } from '../utils/format.js'

export default function ImpactPage({
  impact,
  error,
  uploading,
  uploadMessage,
  onNavigate,
  onUploadHistory,
}) {
  const fileInput = useRef(null)
  function handleFileChange(event) {
    const [file] = event.target.files || []
    if (file) onUploadHistory(file)
    event.target.value = ''
  }

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span /> BUSINESS IMPACT</div>
          <h1>Measure, don’t guess.</h1>
          <p>Inventory savings should be reported only after a like-for-like policy simulation.</p>
        </div>
      </section>
      <FeatureGuide
        what="Replays dated demand, stock, receipts, and actual orders against a recommended replenishment policy."
        how="Use the synthetic demo to explore the page, or upload contiguous daily history with uncensored demand and actual costs for your own comparison."
        output="Baseline and simulated policy costs, stockout rates, order counts, and the estimated cost difference for the submitted period."
      />
      <section className="impact-status panel">
        <span className="impact-icon"><CircleHelp size={20} /></span>
        <div>
          <div className="section-kicker">
            {impact?.is_demo ? 'SYNTHETIC DEMO' : 'HISTORICAL SIMULATION'}
          </div>
          <h2>
            {impact?.available
              ? impact.is_demo ? 'Demo simulation results' : 'Simulation results'
              : 'Savings estimate not available'}
          </h2>
          <p>{impact?.message || 'Upload dated inventory and receipt history before comparing policies.'}</p>
        </div>
        <strong className="impact-value">
          {impact?.available && impact.estimated_savings_percent != null
            ? `${formatNumber.format(impact.estimated_savings_percent)}%`
            : impact?.available ? '—' : 'Not measured'}
        </strong>
      </section>
      {impact?.available ? (
        <section className="inventory-summary-grid impact-results">
          <article className="inventory-summary-card"><span>Baseline cost</span><strong>{formatNumber.format(impact.baseline.total_cost)}</strong><small>Holding, stockout and ordering</small></article>
          <article className="inventory-summary-card"><span>Recommended policy cost</span><strong>{formatNumber.format(impact.recommended_policy.total_cost)}</strong><small>Same historical demand period</small></article>
          <article className="inventory-summary-card"><span>Estimated savings</span><strong>{formatNumber.format(impact.estimated_savings)}</strong><small>Positive means lower simulated cost</small></article>
          <article className="inventory-summary-card"><span>Stockout rate</span><strong>{formatNumber.format(impact.baseline.stockout_rate_percent)}% → {formatNumber.format(impact.recommended_policy.stockout_rate_percent)}%</strong><small>{impact.days_simulated} days · {impact.store_item_pairs} pairs</small></article>
        </section>
      ) : null}
      <section className="panel impact-requirements">
        <div className="section-heading compact-heading">
          <div>
            <div className="section-kicker">TRY IT WITH YOUR DATA</div>
            <h2>{impact?.is_demo ? 'Replace the demo with your history' : 'Historical inventory inputs'}</h2>
          </div>
          <button className="outline-button" onClick={() => onNavigate('inventory')}>
            Open inventory <ArrowRight size={14} />
          </button>
        </div>
        <p className="panel-description">
          Use daily uncensored demand, opening stock, receipts, actual orders, and cost inputs.
          A current snapshot alone cannot establish historical savings.
        </p>
        <div className="required-columns">
          {(impact?.required_history_columns || []).map((column) => <code key={column}>{column}</code>)}
        </div>
        <div className="upload-actions history-upload-actions">
          <a className="outline-button" href={apiUrl('/api/inventory/history-template')} download>
            <Download size={15} /> History template
          </a>
          <a className="outline-button" href={apiUrl('/api/inventory/history-demo')} download>
            <Download size={15} /> Demo history
          </a>
          <input
            ref={fileInput}
            className="visually-hidden"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            aria-label="Choose inventory history CSV"
          />
          <button className="primary-button" onClick={() => fileInput.current?.click()} disabled={uploading}>
            <Upload size={15} /> {uploading ? 'Validating…' : 'Upload history'}
          </button>
        </div>
        {uploadMessage && <p className="upload-success">{uploadMessage}</p>}
        {error && <p className="upload-error" role="alert">{error}</p>}
        <div className="impact-note">
          {impact?.is_demo
            ? 'The displayed example uses synthetic data and is not a forecast of your savings. Upload real history to replace it.'
            : 'Results are estimates for the uploaded historical period, not guarantees of future savings.'}
        </div>
      </section>
      <p className="validation-disclaimer">{impact?.methodology || 'Simulation compares recorded baseline stock, receipts and ordering against a recommended-policy replay. Results are estimates from uploaded historical data, not a guarantee of future savings.'}</p>
    </>
  )
}
