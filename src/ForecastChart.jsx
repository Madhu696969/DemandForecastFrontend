import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const compactNumber = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
})
const formatNumber = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
})

function formatDay(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

function ForecastTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const actual = payload.find((entry) => entry.dataKey === 'actual')?.value
  const prediction = payload.find((entry) => entry.dataKey === 'prediction')?.value
  return (
    <div className="chart-tooltip">
      <span>{formatDay(label)}</span>
      {actual != null && <strong>Actual · {formatNumber.format(actual)}</strong>}
      {prediction != null && (
        <strong className="tooltip-prediction">
          Forecast · {formatNumber.format(prediction)}
        </strong>
      )}
    </div>
  )
}

export default function ForecastChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data} margin={{ top: 10, right: 12, left: -15, bottom: 0 }}>
        <defs>
          <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c5f36b" stopOpacity={0.28} />
            <stop offset="95%" stopColor="#c5f36b" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#edf0eb" strokeDasharray="3 5" />
        <XAxis
          dataKey="date"
          tickFormatter={formatDay}
          tickLine={false}
          axisLine={false}
          minTickGap={34}
          tick={{ fill: '#929994', fontSize: 11 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={48}
          tickFormatter={(value) => compactNumber.format(value)}
          tick={{ fill: '#929994', fontSize: 11 }}
        />
        <Tooltip content={<ForecastTooltip />} />
        <Area
          type="monotone"
          dataKey="actual"
          stroke="none"
          fill="url(#salesFill)"
          connectNulls={false}
        />
        <Line
          type="monotone"
          dataKey="actual"
          stroke="#799b48"
          strokeWidth={2.4}
          dot={false}
          activeDot={{ r: 4, fill: '#799b48', stroke: '#fff', strokeWidth: 2 }}
          connectNulls={false}
        />
        <Line
          type="monotone"
          dataKey="prediction"
          stroke="#547fda"
          strokeWidth={2.5}
          strokeDasharray="6 5"
          dot={false}
          activeDot={{ r: 4, fill: '#547fda', stroke: '#fff', strokeWidth: 2 }}
          connectNulls={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
