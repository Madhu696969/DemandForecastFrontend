import { BarChart3 } from 'lucide-react'
import FeatureGuide from '../components/FeatureGuide.jsx'
import ForecastSection from '../components/ForecastSection.jsx'
import { formatNumber } from '../utils/format.js'

export default function ForecastPage({
  forecast,
  loading,
  onExport,
  metrics,
  training,
  onTrain,
}) {
  const rows = metrics?.models || []

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span /> DEMAND FORECASTING</div>
          <h1>Forecast demand.</h1>
          <p>Review historical sales and the next forecast horizon for the selected store and item.</p>
        </div>
      </section>
      <FeatureGuide
        what="Projects future daily sales for one store and product from its historical sales."
        how="Select a store and product, choose a 7-, 14-, or 30-day horizon, and use Export to download the forecast. Retrain model reruns chronological model comparisons."
        output="Recent actual sales, predicted daily units, and validation metrics for the selected production model. Forecasts are estimates, not guarantees."
      />
      <ForecastSection
        forecast={forecast}
        loading={loading}
        onExport={onExport}
      />
      <section className="panel model-comparison">
        <div className="section-heading compact-heading">
          <div><div className="section-kicker">TIME-AWARE VALIDATION</div><h2>Model performance</h2></div>
          <button className="outline-button" onClick={onTrain} disabled={training.state === 'running'}>
            <BarChart3 size={15} /> {training.state === 'running' ? 'Training…' : 'Retrain model'}
          </button>
        </div>
        <p className="panel-description">
          {training.state === 'running'
            ? training.message
            : metrics?.validation || 'Metrics from the latest chronological validation.'}
        </p>
        {rows.length ? (
          <div className="table-scroll">
            <table className="inventory-table metrics-table">
              <thead><tr>{Object.keys(rows[0]).map((key) => <th key={key}>{key}</th>)}</tr></thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={`${row.Model || row.model || 'model'}-${index}`}>
                    {Object.entries(row).map(([key, value]) => (
                      <td key={key}>{typeof value === 'number' ? formatNumber.format(value) : value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <div className="inventory-empty">No model-comparison metrics are available yet.</div>}
        <p className="validation-disclaimer">
          {metrics?.selected_model
            ? `Selected API model: ${metrics.selected_model}.`
            : 'No selected model is recorded yet.'} Other notebook experiments are not selectable in production.
        </p>
      </section>
    </>
  )
}
