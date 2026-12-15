import { AlertTriangle } from 'lucide-react'
import FeatureGuide from '../components/FeatureGuide.jsx'
import InventoryTable from '../components/InventoryTable.jsx'

export default function RiskPage({ inventory, loading, error }) {
  const items = inventory?.items || []
  const stockoutItems = items.filter((row) => row.stockout_risk !== 'low')
  const excessItems = items.filter((row) => row.excess_risk !== 'low')

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span /> RISK ANALYSIS</div>
          <h1>See risk early.</h1>
          <p>Flag inventory below lead-time protection and stock beyond forecast coverage.</p>
        </div>
      </section>
      <FeatureGuide
        what="Highlights store-product pairs that may run short or hold more stock than the selected horizon requires."
        how="Upload a current inventory snapshot on the Inventory page, then choose a forecast horizon. Risk is recalculated from available stock, incoming orders, lead time, and forecast demand."
        output="Separate stockout and excess-risk lists with rule-based risk levels. No inventory risk can be calculated until a stock snapshot is uploaded."
      />
      {inventory?.is_demo && (
        <p className="demo-notice" role="note">
          Risk results use synthetic demo inventory. Replace it with actual stock data before making decisions.
        </p>
      )}
      {loading ? <div className="panel inventory-empty">Loading risk indicators…</div> : error ? (
        <div className="panel inventory-empty"><AlertTriangle size={17} /><span>{error}</span></div>
      ) : (
        <>
          <section className="panel inventory-panel risk-panel">
            <div className="section-heading compact-heading">
              <div><div className="section-kicker">AVAILABILITY</div><h2>Stockout risk</h2></div>
              <span className="risk-count">{stockoutItems.length} flagged</span>
            </div>
            <InventoryTable rows={stockoutItems} emptyMessage="No stockout risks found in the uploaded inventory." />
          </section>
          <section className="panel inventory-panel risk-panel">
            <div className="section-heading compact-heading">
              <div><div className="section-kicker">WORKING CAPITAL</div><h2>Excess inventory</h2></div>
              <span className="risk-count">{excessItems.length} flagged</span>
            </div>
            <InventoryTable rows={excessItems} emptyMessage="No excess inventory flagged for this forecast horizon." />
          </section>
        </>
      )}
      <p className="validation-disclaimer">Risk classifications use current stock and forecast demand rules; they are not trained probability estimates.</p>
    </>
  )
}
