import { useState } from 'react'
import { formatNumber } from '../utils/format.js'

const PAGE_SIZE = 25

function RiskBadge({ risk }) {
  return <span className={`risk-badge risk-${risk}`}>{risk}</span>
}

export default function InventoryTable({ rows, emptyMessage }) {
  const [page, setPage] = useState(0)
  if (!rows.length) return <div className="inventory-empty">{emptyMessage}</div>
  const pageCount = Math.ceil(rows.length / PAGE_SIZE)
  const currentPage = Math.min(page, pageCount - 1)
  const visibleRows = rows.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE)

  return (
    <>
      <div className="table-scroll">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Store / item</th>
              <th>Available</th>
              <th>Forecast demand</th>
              <th>Safety stock</th>
              <th>Reorder point</th>
              <th>Order qty</th>
              <th>Stockout</th>
              <th>Excess</th>
              <th>Daily holding</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={`${row.store}-${row.item}`}>
                <td><strong>Store {row.store}</strong><small>Item {row.item}</small></td>
                <td>{formatNumber.format(row.inventory_position)}</td>
                <td>{formatNumber.format(row.forecast_demand)}</td>
                <td>{formatNumber.format(row.safety_stock)}</td>
                <td>{formatNumber.format(row.reorder_point)}</td>
                <td className={row.recommended_order ? 'order-quantity' : ''}>
                  {formatNumber.format(row.recommended_order)}
                </td>
                <td><RiskBadge risk={row.stockout_risk} /></td>
                <td><RiskBadge risk={row.excess_risk} /></td>
                <td>{formatNumber.format(row.daily_holding_cost_exposure)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pageCount > 1 && (
        <div className="table-pagination">
          <span>{currentPage * PAGE_SIZE + 1}–{Math.min((currentPage + 1) * PAGE_SIZE, rows.length)} of {rows.length}</span>
          <div>
            <button onClick={() => setPage(currentPage - 1)} disabled={currentPage === 0}>Previous</button>
            <button onClick={() => setPage(currentPage + 1)} disabled={currentPage + 1 === pageCount}>Next</button>
          </div>
        </div>
      )}
    </>
  )
}
