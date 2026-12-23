import { useCallback, useEffect, useState } from 'react'
import { Bell, CalendarDays, LogOut, Menu, RefreshCw } from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import ForecastPage from './pages/ForecastPage.jsx'
import InventoryPage from './pages/InventoryPage.jsx'
import RiskPage from './pages/RiskPage.jsx'
import ImpactPage from './pages/ImpactPage.jsx'
import SalesDataPage from './pages/SalesDataPage.jsx'
import PublicPages from './pages/PublicPages.jsx'
import { apiUrl } from './api.js'
import './App.css'
import './pages/pages.css'

const pageTitles = {
  overview: 'Overview',
  forecast: 'Forecasting',
  inventory: 'Inventory',
  risk: 'Risk analysis',
  impact: 'Business impact',
  data: 'My sales data',
}

async function request(path, options) {
  const response = await fetch(apiUrl(path), { ...options, credentials: 'include' })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const detail = Array.isArray(result.detail)
      ? result.detail.map((issue) => issue.msg).join('. ')
      : result.detail
    const error = new Error(result.error || detail || `Request failed (${response.status})`)
    error.dataQuality = result.data_quality
    throw error
  }
  return result
}

const publicPaths = new Set(['/', '/about', '/login', '/signup', '/verify-email', '/app'])

function routeFromLocation() {
  const path = window.location.pathname
  return publicPaths.has(path) ? path : '/'
}

function App() {
  const [route, setRoute] = useState(routeFromLocation)
  const [authStatus, setAuthStatus] = useState('loading')
  const [user, setUser] = useState(null)
  const [authEmail, setAuthEmail] = useState('')
  const [authError, setAuthError] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [logoutBusy, setLogoutBusy] = useState(false)
  const [page, setPage] = useState('overview')
  const [options, setOptions] = useState({ stores: [], items: [] })
  const [salesProfile, setSalesProfile] = useState(null)
  const [salesDataUploading, setSalesDataUploading] = useState(false)
  const [salesDataChanging, setSalesDataChanging] = useState(false)
  const [salesDataMessage, setSalesDataMessage] = useState('')
  const [salesDataError, setSalesDataError] = useState('')
  const [salesDataQuality, setSalesDataQuality] = useState(null)
  const [store, setStore] = useState('')
  const [item, setItem] = useState('')
  const [horizon, setHorizon] = useState('30')
  const [dashboard, setDashboard] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [inventory, setInventory] = useState(null)
  const [inventoryError, setInventoryError] = useState('')
  const [inventoryLoading, setInventoryLoading] = useState(false)
  const [inventoryUploading, setInventoryUploading] = useState(false)
  const [uploadMessage, setUploadMessage] = useState('')
  const [impact, setImpact] = useState(null)
  const [impactError, setImpactError] = useState('')
  const [historyUploading, setHistoryUploading] = useState(false)
  const [historyUploadMessage, setHistoryUploadMessage] = useState('')
  const [modelMetrics, setModelMetrics] = useState(null)
  const [training, setTraining] = useState({ state: 'idle', message: '', metrics: null })
  const [forecastLoading, setForecastLoading] = useState(true)
  const [error, setError] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [refreshVersion, setRefreshVersion] = useState(0)

  const navigate = useCallback((nextPage) => {
    setPage(nextPage)
    setMobileNavOpen(false)
    setError('')
  }, [])

  const navigateRoute = useCallback((nextRoute) => {
    window.history.pushState(null, '', nextRoute)
    setRoute(nextRoute)
    setAuthError('')
    setError('')
  }, [])

  const loadDashboard = useCallback(async (signal) => {
    const data = await request(`/api/dashboard?store=${store}&item=${item}`, { signal })
    if (!signal?.aborted) setDashboard(data)
  }, [store, item])

  const loadForecast = useCallback(async (signal) => {
    if (!store || !item) return
    setForecastLoading(true)
    try {
      const data = await request(
        `/api/forecast?store=${store}&item=${item}&horizon=${horizon}`,
        { signal },
      )
      if (!signal?.aborted) setForecast(data)
    } finally {
      if (!signal?.aborted) setForecastLoading(false)
    }
  }, [store, item, horizon])

  const loadInventory = useCallback(async (signal) => {
    if (!signal?.aborted) setInventoryLoading(true)
    try {
      const data = await request(`/api/inventory?horizon=${horizon}`, { signal })
      if (!signal?.aborted) {
        setInventory(data)
        setInventoryError('')
      }
    } catch (cause) {
      if (!signal?.aborted) {
        setInventory(null)
        setInventoryError(cause.message)
      }
    } finally {
      if (!signal?.aborted) setInventoryLoading(false)
    }
  }, [horizon])

  useEffect(() => {
    const handlePopState = () => {
      setRoute(routeFromLocation())
      setAuthError('')
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    let active = true
    request('/api/auth/me')
      .then((data) => {
        if (!active) return
        setUser(data.user)
        setAuthStatus('authenticated')
      })
      .catch((cause) => {
        if (!active) return
        setAuthStatus('anonymous')
        if (cause.message !== 'Sign in to continue.') setAuthError(cause.message)
        if (routeFromLocation() === '/app') {
          window.history.replaceState(null, '', '/login')
          setRoute('/login')
        }
      })
    return () => { active = false }
  }, [])

  /* oxlint-disable react/set-state-in-effect */
  useEffect(() => {
    if (route !== '/app' || authStatus !== 'anonymous') return
    window.history.replaceState(null, '', '/login')
    setRoute('/login')
  }, [route, authStatus])

  useEffect(() => {
    if (!user) return undefined
    let active = true
    request('/api/options')
      .then((data) => {
        if (!active) return
        setOptions(data)
        setStore(String(data.stores[0] ?? ''))
        setItem(String(data.items[0] ?? ''))
      })
      .catch((cause) => active && setError(cause.message))

    request('/api/data/profile')
      .then((data) => active && setSalesProfile(data))
      .catch((cause) => active && setSalesDataError(cause.message))

    request('/api/train/status')
      .then((data) => active && setTraining(data))
      .catch((cause) => active && setError(cause.message))

    request('/api/model-metrics')
      .then((data) => active && setModelMetrics(data))
      .catch((cause) => active && setError(cause.message))

    request('/api/business-impact')
      .then((data) => active && setImpact(data))
      .catch((cause) => active && setImpactError(cause.message))

    return () => { active = false }
  }, [user])

  useEffect(() => {
    if (!user) return undefined
    if (!store || !item) return undefined
    const controller = new AbortController()
    Promise.all([loadDashboard(controller.signal), loadForecast(controller.signal)])
      .catch((cause) => {
        if (!controller.signal.aborted) setError(cause.message)
      })
    return () => controller.abort()
  }, [loadDashboard, loadForecast, refreshVersion, store, item, user])

  useEffect(() => {
    if (!user) return undefined
    if (page !== 'overview' && page !== 'inventory' && page !== 'risk') return undefined
    const controller = new AbortController()
    loadInventory(controller.signal)
    return () => controller.abort()
  }, [page, loadInventory, refreshVersion, user])
  /* oxlint-enable react/set-state-in-effect */

  useEffect(() => {
    if (!user) return undefined
    if (training.state !== 'running') return undefined
    const timer = window.setInterval(() => {
      request('/api/train/status')
        .then((data) => {
          setTraining(data)
          if (data.state === 'completed') {
            request('/api/model-metrics').then(setModelMetrics).catch((cause) => setError(cause.message))
            setRefreshVersion((value) => value + 1)
          }
        })
        .catch((cause) => setError(cause.message))
    }, 1800)
    return () => window.clearInterval(timer)
  }, [training.state, user])

  async function handleUpload(file) {
    setInventoryUploading(true)
    setUploadMessage('')
    setInventoryError('')
    try {
      const body = new FormData()
      body.append('file', file)
      const result = await request('/api/inventory/upload', { method: 'POST', body })
      setUploadMessage(`${result.uploaded_rows} inventory rows validated and saved.`)
      await loadInventory()
    } catch (cause) {
      setInventoryError(cause.message)
    } finally {
      setInventoryUploading(false)
    }
  }

  async function handleHistoryUpload(file) {
    setHistoryUploading(true)
    setHistoryUploadMessage('')
    setImpactError('')
    try {
      const body = new FormData()
      body.append('file', file)
      const result = await request('/api/inventory/history', { method: 'POST', body })
      setHistoryUploadMessage(`${result.uploaded_rows} daily records validated. Running policy simulation…`)
      setImpact(await request('/api/business-impact'))
    } catch (cause) {
      setImpactError(cause.message)
    } finally {
      setHistoryUploading(false)
    }
  }

  async function reloadSalesContext(profile) {
    setSalesProfile(profile)
    const nextOptions = await request('/api/options')
    setOptions(nextOptions)
    setStore((current) => (
      nextOptions.stores.some((value) => String(value) === current)
        ? current
        : String(nextOptions.stores[0] ?? '')
    ))
    setItem((current) => (
      nextOptions.items.some((value) => String(value) === current)
        ? current
        : String(nextOptions.items[0] ?? '')
    ))
    request('/api/business-impact')
      .then(setImpact)
      .catch((cause) => setImpactError(cause.message))
    setRefreshVersion((value) => value + 1)
  }

  async function handleSalesDataUpload(file) {
    setSalesDataUploading(true)
    setSalesDataMessage('')
    setSalesDataError('')
    setSalesDataQuality(null)
    try {
      const body = new FormData()
      body.append('file', file)
      const result = await request('/api/data/upload', { method: 'POST', body })
      setSalesDataQuality(result.data_quality)
      await reloadSalesContext(result.profile)
      setSalesDataMessage(
        `${result.uploaded_rows.toLocaleString()} daily records saved. Your personal model is ready.`,
      )
    } catch (cause) {
      setSalesDataError(cause.message)
      setSalesDataQuality(cause.dataQuality || null)
    } finally {
      setSalesDataUploading(false)
    }
  }

  async function handleDatasetChange(dataset) {
    if (!salesProfile || dataset === salesProfile.active_dataset) return
    setSalesDataChanging(true)
    setSalesDataMessage('')
    setSalesDataError('')
    try {
      const result = await request('/api/data/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataset }),
      })
      await reloadSalesContext(result.profile)
      setSalesDataMessage(
        dataset === 'personal'
          ? 'Your personal sales data is now active.'
          : 'The sample sales dataset is now active.',
      )
    } catch (cause) {
      setSalesDataError(cause.message)
    } finally {
      setSalesDataChanging(false)
    }
  }

  async function handleTrain() {
    try {
      setTraining(await request('/api/train', { method: 'POST' }))
    } catch (cause) {
      setError(cause.message)
    }
  }

  async function handleSignup({ name, email, password }) {
    setAuthBusy(true)
    setAuthError('')
    try {
      const result = await request('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      setAuthEmail(result.email)
      navigateRoute('/verify-email')
    } catch (cause) {
      setAuthError(cause.message)
    } finally {
      setAuthBusy(false)
    }
  }

  async function handleVerify({ email, otp }) {
    setAuthBusy(true)
    setAuthError('')
    try {
      const result = await request('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      })
      setUser(result.user)
      setAuthStatus('authenticated')
      navigateRoute('/app')
    } catch (cause) {
      setAuthError(cause.message)
    } finally {
      setAuthBusy(false)
    }
  }

  async function handleLogin({ email, password }) {
    setAuthBusy(true)
    setAuthError('')
    try {
      const result = await request('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      setUser(result.user)
      setAuthStatus('authenticated')
      navigateRoute('/app')
    } catch (cause) {
      setAuthError(cause.message)
    } finally {
      setAuthBusy(false)
    }
  }

  async function handleLogout() {
    if (logoutBusy) return
    setLogoutBusy(true)
    try {
      await request('/api/auth/logout', { method: 'POST' })
      setUser(null)
      setAuthStatus('anonymous')
      navigateRoute('/')
    } catch (cause) {
      setError(cause.message)
    } finally {
      setLogoutBusy(false)
    }
  }

  function downloadForecast() {
    if (!forecast?.forecast?.length) return
    const csv = [
      'date,store,item,predicted_sales',
      ...forecast.forecast.map((point) =>
        `${point.date},${forecast.store},${forecast.item},${point.prediction.toFixed(2)}`,
      ),
    ].join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = `store-${store}-item-${item}-forecast.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  const content = {
    overview: <OverviewPage dashboard={dashboard} inventory={inventory} onNavigate={navigate} />,
    forecast: (
      <ForecastPage
        forecast={forecast}
        loading={forecastLoading}
        onExport={downloadForecast}
        metrics={modelMetrics}
        training={training}
        onTrain={handleTrain}
      />
    ),
    inventory: (
      <InventoryPage
        inventory={inventory}
        loading={inventoryLoading}
        error={inventoryError}
        uploading={inventoryUploading}
        uploadMessage={uploadMessage}
        onUpload={handleUpload}
      />
    ),
    risk: <RiskPage inventory={inventory} loading={inventoryLoading} error={inventoryError} />,
    impact: (
      <ImpactPage
        impact={impact}
        error={impactError}
        uploading={historyUploading}
        uploadMessage={historyUploadMessage}
        onNavigate={navigate}
        onUploadHistory={handleHistoryUpload}
      />
    ),
    data: (
      <SalesDataPage
        profile={salesProfile}
        uploading={salesDataUploading}
        changing={salesDataChanging}
        message={salesDataMessage}
        error={salesDataError}
        qualityReport={salesDataQuality}
        onUpload={handleSalesDataUpload}
        onSelectDataset={handleDatasetChange}
      />
    ),
  }[page]

  if (route !== '/app') {
    return (
      <PublicPages
        route={route}
        email={authEmail}
        onEmailChange={setAuthEmail}
        onNavigate={navigateRoute}
        onLogin={handleLogin}
        onSignup={handleSignup}
        onVerify={handleVerify}
        error={authError}
        busy={authBusy}
        user={authStatus === 'authenticated' ? user : null}
      />
    )
  }

  if (authStatus === 'loading' || !user) {
    return <div className="session-loading" role="status">Checking your sign-in…</div>
  }

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        onNavigate={navigate}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        user={user}
        salesProfile={salesProfile}
      />
      <main className="main-content" id="overview">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation">
            <Menu size={19} />
          </button>
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{pageTitles[page]}</strong></div>
          <div className="topbar-actions">
            <span className="live-status"><span /> {salesProfile?.active_dataset === 'personal' ? 'YOUR SALES DATA' : 'SAMPLE SALES DATA'}</span>
            <button className="icon-button" aria-label="Notifications"><Bell size={17} /></button>
            <details className="profile-menu">
              <summary className="top-avatar" aria-label="Open profile menu" title={user.name}>
                {user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
              </summary>
              <div className="profile-dropdown">
                <div className="profile-dropdown-user">
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </div>
                <button onClick={handleLogout} disabled={logoutBusy}>
                  <LogOut size={15} />
                  {logoutBusy ? 'Signing out…' : 'Sign out'}
                </button>
              </div>
            </details>
          </div>
        </header>

        <div className="page-content">
          {error && <div className="error-banner" role="alert"><span>{error}</span><button onClick={() => setError('')}>Dismiss</button></div>}
          {page !== 'impact' && page !== 'data' && (
            <section className="filter-bar" aria-label="Forecast filters">
              <div className="filter-context"><span className="filter-indicator" /><span>{page === 'inventory' || page === 'risk' ? 'Inventory analysis' : 'Forecast scope'}</span></div>
              {(page === 'overview' || page === 'forecast') && (
                <>
                  <label className="filter-control">
                    <span>STORE</span>
                    <select value={store} onChange={(event) => setStore(event.target.value)} aria-label="Store">
                      {options.stores.map((value) => <option value={value} key={value}>Store {value}</option>)}
                    </select>
                  </label>
                  <span className="filter-divider" />
                  <label className="filter-control">
                    <span>PRODUCT</span>
                    <select value={item} onChange={(event) => setItem(event.target.value)} aria-label="Product">
                      {options.items.map((value) => <option value={value} key={value}>Item {value}</option>)}
                    </select>
                  </label>
                </>
              )}
              {(page === 'forecast' || page === 'inventory' || page === 'risk') && (
                <label className="filter-control horizon-filter">
                  <span>HORIZON</span>
                  <select value={horizon} onChange={(event) => setHorizon(event.target.value)} aria-label="Forecast horizon">
                    <option value="7">7 days</option>
                    <option value="14">14 days</option>
                    <option value="30">30 days</option>
                  </select>
                </label>
              )}
              <div className="filter-actions">
                <span className="updated-note"><CalendarDays size={13} /> {dashboard?.summary?.date_end || 'Loading data'}</span>
                <button
                  className="refresh-button"
                  onClick={() => setRefreshVersion((value) => value + 1)}
                  aria-label="Refresh dashboard"
                >
                  <RefreshCw size={15} />
                </button>
              </div>
            </section>
          )}
          {content}
          <footer className="page-footer">
            <span>Forecast Studio <b>·</b> Powered by historical sales and uploaded stock data</span>
            <span>Demand planning workspace</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
