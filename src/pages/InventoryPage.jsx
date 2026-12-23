import { useRef } from 'react'
import { AlertTriangle, Download, Package, Upload } from 'lucide-react'
import FeatureGuide from '../components/FeatureGuide.jsx'
import InventoryTable from '../components/InventoryTable.jsx'
import { apiUrl } from '../api.js'
import { formatNumber } from '../utils/format.js'

export default function InventoryPage({
  inventory,
  loading,
  error,
  uploading,
  uploadMessage,
  onUpload,
}) {
  const fileInput = useRef(null)
  const summary = inventory?.summary
  const items = inventory?.items || []

  function handleFileChange(event) {
    const [file] = event.target.files || []
    if (file) onUpload(file)
    event.target.value = ''
  }

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span /> INVENTORY OPTIMIZATION</div>
          <h1>Stock with purpose.</h1>
          <p>Recommendations use your on-hand stock, incoming orders, supplier lead times and cost inputs.</p>
        </div>
      </section>

      <FeatureGuide
        what="Turns a current store-product stock snapshot into replenishment recommendations."
        how="Download the template or synthetic demo CSV, replace demo quantities with your own on-hand, on-order, lead-time, and cost values, then upload one row per store-product pair."
        output="Reorder point, safety stock, forecast demand, suggested order quantity, stockout/excess risk, and estimated holding-cost exposure."
      />

      <section className="inventory-upload panel">
        <div className="upload-copy">
          <span className="upload-icon"><Package size={18} /></span>
          <div>
            <h2>
              {inventory?.is_demo
                ? 'Synthetic demo inventory is active'
                : inventory ? 'Inventory data connected' : 'Upload current inventory'}
            </h2>
            <p>One row per store and item. The CSV template lists every required column and unit.</p>
            {uploadMessage && <span className="upload-success">{uploadMessage}</span>}
            {error && <span className="upload-error" role="alert">{error}</span>}
          </div>
        </div>
        <div className="upload-actions">
          <a className="outline-button" href={apiUrl('/api/inventory/template')} download>
            <Download size={15} /> CSV template
          </a>
          <a className="outline-button" href={apiUrl('/api/inventory/demo')} download>
            <Download size={15} /> Demo CSV
          </a>
          <input
            ref={fileInput}
            className="visually-hidden"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            aria-label="Choose inventory CSV"
          />
          <button className="primary-button" onClick={() => fileInput.current?.click()} disabled={uploading}>
            <Upload size={15} /> {uploading ? 'Validating…' : 'Upload CSV'}
          </button>
        </div>
      </section>

      {inventory?.is_demo && (
        <p className="demo-notice" role="note">
          Synthetic demo inventory is active. Upload your own snapshot before using these figures for decisions.
        </p>
      )}

      {summary && (
        <section className="inventory-summary-grid">
          <article className="inventory-summary-card"><span>High stockout risk</span><strong>{formatNumber.format(summary.stockout_risk_count)}</strong><small>Based on lead-time demand</small></article>
          <article className="inventory-summary-card"><span>Excess-risk items</span><strong>{formatNumber.format(summary.excess_risk_count)}</strong><small>Compared with the selected horizon</small></article>
          <article className="inventory-summary-card"><span>Suggested order units</span><strong>{formatNumber.format(summary.recommended_order_units)}</strong><small>Reorder point and EOQ applied</small></article>
          <article className="inventory-summary-card"><span>On-hand inventory value</span><strong>{formatNumber.format(summary.inventory_value)}</strong><small>Cost units from uploaded assumptions</small></article>
          <article className="inventory-summary-card"><span>Daily holding cost exposure</span><strong>{formatNumber.format(summary.daily_holding_cost_exposure)}</strong><small>Estimated from excess units</small></article>
        </section>
      )}

      <section className="panel inventory-panel">
        <div className="section-heading compact-heading">
          <div><div className="section-kicker">STORE-ITEM RECOMMENDATIONS</div><h2>Replenishment plan</h2></div>
          {inventory && <span className="subtle-period">{inventory.count} records · {inventory.horizon} days</span>}
        </div>
        {loading ? (
          <div className="inventory-empty">Calculating stock recommendations…</div>
        ) : items.length ? (
          <InventoryTable rows={items} />
        ) : (
          <div className="inventory-empty">
            <AlertTriangle size={17} />
            <span>{error || 'Upload an inventory CSV to calculate recommendations.'}</span>
          </div>
        )}
      </section>
      <p className="validation-disclaimer">Risk tiers are rule-based indicators, not calibrated probabilities. Savings are not inferred from a current stock snapshot.</p>
    </>
  )
}
