import { lazy, Suspense, useMemo } from 'react'
import { Download, LoaderCircle } from 'lucide-react'

const ForecastChart = lazy(() => import('../ForecastChart.jsx'))

export default function ForecastSection({
  forecast,
  loading,
  onExport,
  title = 'Sales forecast',
}) {
  const chartData = useMemo(() => {
    if (!forecast) return []
    const rows = new Map()
    forecast.history.forEach((point) => rows.set(point.date, { ...point }))
    forecast.forecast.forEach((point) => {
      rows.set(point.date, { ...rows.get(point.date), ...point })
    })
    return Array.from(rows.values())
  }, [forecast])

  return (
    <section className="chart-card">
      <div className="section-heading chart-heading">
        <div>
          <div className="section-kicker">DEMAND OUTLOOK <span className="live-pill">LIVE</span></div>
          <h2>{title}</h2>
          <p>Historical demand and projected sales for your selection.</p>
        </div>
        <div className="chart-actions">
          <button className="outline-button" onClick={onExport} disabled={!forecast}>
            <Download size={15} /> Export
          </button>
        </div>
      </div>
      <div className="chart-legend">
        <span><i className="legend-actual" /> Actual sales</span>
        <span><i className="legend-forecast" /> Forecast</span>
      </div>
      <div className="forecast-chart">
        {loading ? (
          <div className="chart-loading"><LoaderCircle className="spin" size={22} /> Updating forecast…</div>
        ) : (
          <Suspense fallback={<div className="chart-loading"><LoaderCircle className="spin" size={22} /> Loading chart…</div>}>
            <ForecastChart data={chartData} />
          </Suspense>
        )}
      </div>
      <div className="chart-footnote">
        <span><span className="footnote-dot" /> {forecast?.model || 'Selected model'}</span>
        <span>Daily granularity</span>
      </div>
    </section>
  )
}
