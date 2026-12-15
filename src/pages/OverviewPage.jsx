import { Activity, Package, Store, TrendingUp } from 'lucide-react'
import FeatureGuide from '../components/FeatureGuide.jsx'
import MetricCard from '../components/MetricCard.jsx'
import { compactNumber, formatNumber } from '../utils/format.js'

export default function OverviewPage({ dashboard, inventory, onNavigate }) {
  const summary = dashboard?.summary
  const inventorySummary = inventory?.summary

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span /> DEMAND ANALYTICS</div>
          <h1>Know what’s next.</h1>
          <p>Understand your sales patterns and plan inventory with confidence.</p>
        </div>
        <div className="heading-date"><Activity size={15} /><span>Data through {summary?.date_end || '—'}</span></div>
      </section>

      <FeatureGuide
        what="A quick view of historical sales, demand patterns, and inventory coverage across the business."
        how="Choose a store and product in the filters, then use Refresh after sales data changes. Select Set up inventory to add stock inputs."
        output="Sales totals, average daily demand, store and product counts, and the current inventory-planning status."
      />

      <section className="metrics-grid" aria-label="Sales summary">
        <MetricCard label="Total sales" value={summary ? compactNumber.format(summary.total_sales) : '—'} note="Historical units sold" icon={TrendingUp} tone="mint" />
        <MetricCard label="Average daily demand" value={summary ? formatNumber.format(summary.daily_average) : '—'} note="Units per day" icon={Activity} tone="lavender" index={1} />
        <MetricCard label="Active stores" value={summary ? formatNumber.format(summary.stores) : '—'} note="Across all locations" icon={Store} tone="peach" index={2} />
        <MetricCard label="Products tracked" value={summary ? formatNumber.format(summary.items) : '—'} note="Unique items" icon={Package} tone="blue" index={3} />
      </section>

      <section className="overview-callout">
        <div>
          <div className="section-kicker">INVENTORY PLANNING</div>
          <h2>
            {inventorySummary
              ? inventory.is_demo
                ? 'Synthetic demo inventory is active'
                : `${inventorySummary.stockout_risk_count} products need attention`
              : 'Connect your inventory data'}
          </h2>
          <p>{inventorySummary
            ? inventory.is_demo
              ? 'These sample stock and cost inputs are for testing only. Upload your own snapshot for operational recommendations.'
              : 'Recommendations use your uploaded stock, lead-time and cost inputs.'
            : 'Upload a store-item inventory CSV to calculate reorder points, safety stock and risk.'}</p>
        </div>
        {inventorySummary && (
          <div className="overview-inventory-value">
            <span>On-hand inventory value</span>
            <strong>{formatNumber.format(inventorySummary.inventory_value)}</strong>
            <small>Cost units from uploaded snapshot</small>
          </div>
        )}
        <button className="primary-button" onClick={() => onNavigate('inventory')}>
          {inventorySummary ? 'Review inventory' : 'Set up inventory'}
        </button>
      </section>

      <section className="overview-note">
        <span className="note-mark">i</span>
        <span>
          {inventorySummary
            ? inventory.is_demo
              ? 'Inventory metrics above use synthetic demo values. Upload your own stock and supplier inputs before making operational decisions.'
              : 'Inventory metrics use the most recently uploaded stock and supplier inputs.'
            : 'Forecasts use historical sales. Inventory metrics need a current stock snapshot and supplier inputs.'}
        </span>
      </section>
    </>
  )
}
