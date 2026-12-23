import { useRef } from 'react'
import { Check, Database, Download, FileSpreadsheet, Upload } from 'lucide-react'
import FeatureGuide from '../components/FeatureGuide.jsx'
import { apiUrl } from '../api.js'
import { formatNumber } from '../utils/format.js'

export default function SalesDataPage({
  profile,
  uploading,
  changing,
  message,
  error,
  qualityReport,
  onUpload,
  onSelectDataset,
}) {
  const fileInput = useRef(null)

  function handleFileChange(event) {
    const [file] = event.target.files || []
    if (file) onUpload(file)
    event.target.value = ''
  }

  return (
    <>
      <section className="page-heading">
        <div>
          <div className="eyebrow"><span /> PERSONAL DATA WORKSPACE</div>
          <h1>Your sales, your forecasts.</h1>
          <p>Upload your daily store and item sales to power a private forecasting model.</p>
        </div>
      </section>

      <FeatureGuide
        what="Manage which sales history powers your forecasts and inventory insights."
        how="Upload a CSV with date, store, item, and sales columns. Each store-item pair needs at least 31 consecutive daily records."
        output="Your upload is kept separate from other accounts and automatically becomes your active forecasting dataset."
      />

      <section className="sales-data-grid">
        <article className={`sales-dataset-card panel ${profile?.active_dataset === 'sample' ? 'selected' : ''}`}>
          <div className="sales-dataset-icon"><Database size={18} /></div>
          <div className="sales-dataset-copy">
            <span className="section-kicker">STARTER DATA</span>
            <h2>Sample dataset</h2>
            <p>Explore the forecasting workspace using the included historical retail data.</p>
          </div>
          {profile?.active_dataset === 'sample' ? (
            <span className="dataset-active"><Check size={14} /> Active</span>
          ) : (
            <button className="outline-button" disabled={changing || !profile} onClick={() => onSelectDataset('sample')}>
              Use sample
            </button>
          )}
        </article>

        <article className={`sales-dataset-card panel ${profile?.active_dataset === 'personal' ? 'selected' : ''}`}>
          <div className="sales-dataset-icon personal"><FileSpreadsheet size={18} /></div>
          <div className="sales-dataset-copy">
            <span className="section-kicker">YOUR WORKSPACE</span>
            <h2>Your sales data</h2>
            <p>
              {profile?.has_upload
                ? `${formatNumber.format(profile.upload_row_count)} daily records · ${profile.date_start} to ${profile.date_end}`
                : 'No personal sales file uploaded yet.'}
            </p>
          </div>
          {profile?.active_dataset === 'personal' ? (
            <span className="dataset-active"><Check size={14} /> Active</span>
          ) : (
            <button className="outline-button" disabled={changing || !profile?.has_upload} onClick={() => onSelectDataset('personal')}>
              Use my data
            </button>
          )}
        </article>
      </section>

      <section className="inventory-upload panel sales-data-upload">
        <div className="upload-copy">
          <span className="upload-icon"><Upload size={18} /></span>
          <div>
            <h2>{profile?.has_upload ? 'Replace your sales data' : 'Upload your sales data'}</h2>
            <p>CSV format: date, store, item, sales. One daily row per store-item pair.</p>
            <p className="sales-data-requirement">Dates must be consecutive with at least 31 records per store-item pair. Sales must be zero or greater.</p>
            {message && <span className="upload-success" role="status">{message}</span>}
            {error && <span className="upload-error" role="alert">{error}</span>}
          </div>
        </div>
        <div className="upload-actions">
          <a className="outline-button" href={apiUrl('/api/data/template')} download>
            <Download size={15} /> CSV template
          </a>
          <input
            ref={fileInput}
            className="visually-hidden"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            aria-label="Choose sales CSV"
          />
          <button className="primary-button" onClick={() => fileInput.current?.click()} disabled={uploading || changing}>
            <Upload size={15} /> {uploading ? 'Training your model…' : 'Upload CSV'}
          </button>
        </div>
      </section>
      {qualityReport && (
        <section className="sales-quality-panel panel" aria-live="polite">
          <div className="section-heading compact-heading">
            <div>
              <div className="section-kicker">DATA QUALITY REVIEW</div>
              <h2>
                {qualityReport.invalid_cells_total || qualityReport.series_issues_total
                  ? 'Review needed before forecasting'
                  : 'Sales data checked and cleaned'}
              </h2>
              <p>
                EDA checks dates, missing values, numeric fields, duplicates, coverage, and sales outliers.
              </p>
            </div>
          </div>
          <div className="sales-quality-stats">
            <div><span>Input rows</span><strong>{formatNumber.format(qualityReport.input_rows)}</strong></div>
            <div><span>Rows passing field checks</span><strong>{formatNumber.format(qualityReport.valid_rows)}</strong></div>
            <div><span>Daily records after cleaning</span><strong>{formatNumber.format(qualityReport.cleaned_rows)}</strong></div>
            <div><span>Missing values</span><strong>{formatNumber.format(qualityReport.missing_values)}</strong></div>
            <div><span>Invalid dates</span><strong>{formatNumber.format(qualityReport.invalid_dates)}</strong></div>
            <div><span>Non-numeric values</span><strong>{formatNumber.format(qualityReport.non_numeric_values)}</strong></div>
            <div><span>Duplicates removed</span><strong>{formatNumber.format(qualityReport.exact_duplicates_removed)}</strong></div>
            <div><span>Store-item pairs</span><strong>{formatNumber.format(qualityReport.store_item_pairs)}</strong></div>
            <div><span>Sales outliers retained</span><strong>{formatNumber.format(qualityReport.outlier_rows)}</strong></div>
          </div>
          {qualityReport.date_start && (
            <p className="sales-quality-date-range">
              Cleaned date coverage: {qualityReport.date_start} to {qualityReport.date_end}
            </p>
          )}
          {qualityReport.sales_summary && (
            <p className="sales-quality-date-range">
              Daily sales min / median / mean / max:{' '}
              {[
                qualityReport.sales_summary.minimum,
                qualityReport.sales_summary.median,
                qualityReport.sales_summary.mean,
                qualityReport.sales_summary.maximum,
              ].map((value) => formatNumber.format(value)).join(' / ')}
            </p>
          )}
          <ul className="sales-quality-actions">
            {qualityReport.cleaning_actions.map((action) => <li key={action}>{action}</li>)}
          </ul>
          {qualityReport.invalid_cells?.length > 0 && (
            <>
              <h3 className="sales-quality-subheading">Cells to correct</h3>
              <div className="table-scroll">
                <table className="inventory-table">
                  <thead><tr><th>CSV row</th><th>Column</th><th>Problem</th><th>Value</th></tr></thead>
                  <tbody>
                    {qualityReport.invalid_cells.map((issue, index) => (
                      <tr key={`${issue.row}-${issue.column}-${index}`}>
                        <td>{issue.row}</td>
                        <td>{issue.column}</td>
                        <td>{issue.problem.replaceAll('_', ' ')}</td>
                        <td>{issue.value || '(blank)'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {qualityReport.issues_truncated && (
                <p className="sales-quality-date-range">
                  Showing {qualityReport.invalid_cells.length} of {qualityReport.invalid_cells_total} invalid cells.
                </p>
              )}
            </>
          )}
          {qualityReport.series_issues?.length > 0 && (
            <>
              <h3 className="sales-quality-subheading">History coverage to fix</h3>
              <ul className="sales-quality-actions">
                {qualityReport.series_issues.map((issue, index) => (
                  <li key={`${issue.store}-${issue.item}-${index}`}>
                    Store {issue.store}, item {issue.item}:{' '}
                    {issue.problem === 'date_gaps'
                      ? `${issue.missing_days} missing day(s)`
                      : `${issue.records} records; ${issue.required_records} required`}
                  </li>
                ))}
              </ul>
              {qualityReport.series_issues_total > qualityReport.series_issues.length && (
                <p className="sales-quality-date-range">
                  Showing {qualityReport.series_issues.length} of {qualityReport.series_issues_total} history issues.
                </p>
              )}
            </>
          )}
        </section>
      )}
      <p className="sales-data-privacy">Uploading replaces only your previous sales file. Your original upload stays private to your account.</p>
    </>
  )
}
