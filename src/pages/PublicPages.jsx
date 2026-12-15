import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  ChevronRight,
  CircleCheck,
  LockKeyhole,
  Mail,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import heroImage from '../assets/hero.png'
import './public-pages.css'

function Brand() {
  return (
    <a className="public-brand" href="/" aria-label="Forecast Studio home">
      <span className="public-brand-mark"><Activity size={20} strokeWidth={2.5} /></span>
      <span>Fore<span>cast</span><small>DEMAND STUDIO</small></span>
    </a>
  )
}

function Header({ route, onNavigate, user }) {
  return (
    <header className="public-header">
      <Brand />
      <nav className="public-nav" aria-label="Main navigation">
        <a className={route === '/' ? 'selected' : ''} href="/" onClick={(event) => { event.preventDefault(); onNavigate('/') }}>Home</a>
        <a className={route === '/about' ? 'selected' : ''} href="/about" onClick={(event) => { event.preventDefault(); onNavigate('/about') }}>About</a>
      </nav>
      <div className="public-nav-actions">
        {user
          ? <button className="public-button public-button-dark" onClick={() => onNavigate('/app')}>Open dashboard <ArrowRight size={15} /></button>
          : <>
            <button className="public-login-link" onClick={() => onNavigate('/login')}>Log in</button>
            <button className="public-button public-button-dark" onClick={() => onNavigate('/signup')}>Get started <ArrowRight size={15} /></button>
          </>}
      </div>
    </header>
  )
}

function DashboardPreview() {
  return (
    <div className="preview-window" aria-label="Illustration of the demand forecast dashboard">
      <div className="preview-topbar">
        <span className="preview-dots"><i /><i /><i /></span>
        <span>FORECAST STUDIO</span>
        <span className="preview-live"><i /> LIVE</span>
      </div>
      <div className="preview-body">
        <div className="preview-title"><span>DEMAND OVERVIEW</span><strong>Sales at a glance</strong></div>
        <div className="preview-metrics">
          <div><small>TOTAL SALES</small><strong>$284.6k</strong><span>↗ 12.8%</span></div>
          <div><small>DAILY AVERAGE</small><strong>$1,942</strong><span>Across stores</span></div>
        </div>
        <div className="preview-chart">
          <div className="preview-chart-label"><strong>Sales & forecast</strong><span>Last 30 days</span></div>
          <svg viewBox="0 0 480 148" role="img" aria-label="Example sales trend line">
            <path d="M0 126H480M0 88H480M0 50H480M0 12H480" stroke="#edf0e9" strokeWidth="1" />
            <path d="M0 116C25 109 33 82 59 91S91 111 115 79 151 85 176 69 210 83 234 56 270 70 293 45 329 64 352 39 385 56 410 27 449 44 480 14" fill="none" stroke="#82ae51" strokeWidth="3" strokeLinecap="round" />
            <path d="M0 116C25 109 33 82 59 91S91 111 115 79 151 85 176 69 210 83 234 56 270 70 293 45 329 64 352 39 385 56 410 27 449 44 480 14V148H0Z" fill="url(#chart-fill)" />
            <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b2d878" stopOpacity=".25" /><stop offset="1" stopColor="#b2d878" stopOpacity="0" /></linearGradient></defs>
            <path d="M352 39C385 56 410 27 434 36S461 22 480 18" fill="none" stroke="#6186d5" strokeWidth="3" strokeDasharray="5 6" strokeLinecap="round" />
          </svg>
          <div className="preview-chart-legend"><span><i /> Actual sales</span><span><i /> Forecast</span></div>
        </div>
      </div>
    </div>
  )
}

function LandingPage({ onNavigate }) {
  return (
    <>
      <section className="landing-hero">
        <div className="landing-copy">
          <div className="landing-eyebrow"><span /> RETAIL DEMAND PLANNING, MADE CLEAR</div>
          <h1>See what’s next.<br /><span>Plan with confidence.</span></h1>
          <p>Turn historical sales into practical forecasts and inventory insights. Make your next demand decision with a clearer picture.</p>
          <div className="landing-actions">
            <button className="public-button public-button-lime" onClick={() => onNavigate('/signup')}>Explore the dashboard <ArrowRight size={16} /></button>
            <button className="public-text-link" onClick={() => onNavigate('/about')}>How it works <ChevronRight size={16} /></button>
          </div>
          <div className="landing-assurance"><ShieldCheck size={15} /> Private workspace. Verified email sign-in.</div>
        </div>
        <div className="landing-visual">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <img className="hero-art" src={heroImage} alt="" />
          <DashboardPreview />
          <div className="forecast-callout"><span><TrendingUp size={16} /></span><div><strong>Look ahead</strong><small>Plan for changing demand</small></div><CircleCheck size={16} /></div>
        </div>
      </section>
      <section className="landing-proof">
        <p>ONE WORKSPACE FOR BETTER PLANNING</p>
        <div><span><BarChart3 size={16} /> Demand forecasts</span><span><Boxes size={16} /> Inventory signals</span><span><Activity size={16} /> Business impact</span></div>
      </section>
      <section className="landing-features">
        <div className="feature-intro"><span className="landing-eyebrow"><span /> MADE FOR YOUR NEXT DECISION</span><h2>From sales history<br />to a smarter plan.</h2><p>Bring your demand data into one focused workspace. Understand the patterns, spot the risks, and make the next step easier.</p><button className="public-text-link" onClick={() => onNavigate('/about')}>Learn about Forecast Studio <ArrowRight size={15} /></button></div>
        <div className="feature-cards">
          <article><span className="feature-icon feature-icon-green"><BarChart3 size={18} /></span><h3>Forecast demand</h3><p>Explore historical performance and projected sales for your selected store and item.</p></article>
          <article><span className="feature-icon feature-icon-purple"><Boxes size={18} /></span><h3>Plan inventory</h3><p>Use your stock inputs and demand patterns to review replenishment recommendations.</p></article>
          <article><span className="feature-icon feature-icon-peach"><TrendingUp size={18} /></span><h3>Understand impact</h3><p>Compare inventory policy scenarios using the history and cost assumptions you provide.</p></article>
        </div>
      </section>
      <section className="landing-cta"><div><span className="landing-eyebrow"><span /> YOUR PLANNING WORKSPACE</span><h2>Ready to look ahead?</h2><p>Create an account to open the demand planning dashboard.</p></div><button className="public-button public-button-lime" onClick={() => onNavigate('/signup')}>Create your account <ArrowRight size={16} /></button></section>
    </>
  )
}

function AboutPage({ onNavigate }) {
  return (
    <main className="about-page">
      <section className="about-intro">
        <div className="landing-eyebrow"><span /> ABOUT FORECAST STUDIO</div>
        <h1>Demand planning,<br /><span>made more approachable.</span></h1>
        <p>Forecast Studio brings sales forecasting and inventory planning tools together in one clear, practical workspace for retail teams.</p>
        <button className="public-button public-button-lime" onClick={() => onNavigate('/signup')}>Explore the workspace <ArrowRight size={16} /></button>
        <div className="about-image"><img src={heroImage} alt="Layered abstract illustration representing connected demand insights" /></div>
      </section>
      <section className="about-story">
        <div><span className="landing-eyebrow"><span /> WHAT WE DO</span><h2>Make the numbers<br />easier to act on.</h2></div>
        <div><p>Demand and inventory decisions often start with fragmented information. Forecast Studio puts historical sales, forecast estimates, inventory signals, and policy comparisons in one place.</p><p>The dashboard helps you inspect the underlying data and assumptions. Forecasts are estimates—not guarantees—and recommendations depend on the inputs you provide.</p></div>
      </section>
      <section className="about-values">
        <article><span><BarChart3 size={19} /></span><h3>Grounded in data</h3><p>View sales history alongside model forecasts and validation metrics.</p></article>
        <article><span><Boxes size={19} /></span><h3>Useful in practice</h3><p>Bring stock and cost inputs into the same demand-planning workflow.</p></article>
        <article><span><ShieldCheck size={19} /></span><h3>Clear about limits</h3><p>Understand which results use uploaded information and which are demos.</p></article>
      </section>
    </main>
  )
}

function AuthPage({ route, email, onEmailChange, onSubmit, onNavigate, error, busy }) {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const isSignup = route === '/signup'
  const isVerify = route === '/verify-email'
  return (
    <main className="auth-page">
      <div className="auth-decoration"><span /><span /><span /></div>
      <section className="auth-card">
        <div className="auth-logo"><span className="public-brand-mark"><Activity size={20} strokeWidth={2.5} /></span></div>
        <div className="landing-eyebrow"><span /> {isVerify ? 'EMAIL VERIFICATION' : 'YOUR PLANNING WORKSPACE'}</div>
        <h1>{isVerify ? 'Check your inbox.' : isSignup ? 'Create your account.' : 'Welcome back.'}</h1>
        <p className="auth-description">{isVerify ? `Enter the six-digit code sent to ${email || 'your email address'}.` : isSignup ? 'Sign up to access forecasts and inventory insights.' : 'Sign in to continue to your demand planning workspace.'}</p>
        <form className="auth-form" onSubmit={(event) => {
          event.preventDefault()
          onSubmit({ name, email, password, otp })
        }}>
          {isSignup && <label>Full name<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required maxLength={80} /></label>}
          <label>Email address<span className="input-wrap"><Mail size={16} /><input type="email" autoComplete="email" value={email} onChange={(event) => onEmailChange(event.target.value)} placeholder="you@company.com" required maxLength={254} readOnly={isVerify} /></span></label>
          {isVerify
            ? <label>Verification code<input className="otp-input" inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="000000" required pattern="\d{6}" /></label>
            : <label>Password<span className="input-wrap"><LockKeyhole size={16} /><input type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'} required minLength={isSignup ? 8 : 1} maxLength={128} /></span></label>}
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button className="public-button public-button-dark auth-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : isVerify ? 'Verify email' : isSignup ? 'Create account' : 'Log in'} {!busy && <ArrowRight size={16} />}</button>
        </form>
        <div className="auth-switch">{isVerify ? <button onClick={() => onNavigate('/signup')}>Use a different email</button> : isSignup ? <>Already have an account? <button onClick={() => onNavigate('/login')}>Log in</button></> : <>New to Forecast Studio? <button onClick={() => onNavigate('/signup')}>Create an account</button></>}</div>
        <div className="auth-secure"><ShieldCheck size={14} /> Your account is protected with email verification.</div>
      </section>
    </main>
  )
}

export default function PublicPages({
  route,
  email,
  onEmailChange,
  onNavigate,
  onLogin,
  onSignup,
  onVerify,
  error,
  busy,
  user,
}) {
  const submit = route === '/signup' ? onSignup : route === '/verify-email' ? onVerify : onLogin
  return (
    <div className="public-shell">
      <Header route={route} onNavigate={onNavigate} user={user} />
      {route === '/' && <LandingPage onNavigate={onNavigate} />}
      {route === '/about' && <AboutPage onNavigate={onNavigate} />}
      {['/login', '/signup', '/verify-email'].includes(route) && (
        <AuthPage
          route={route}
          email={email}
          onEmailChange={onEmailChange}
          onSubmit={submit}
          onNavigate={onNavigate}
          error={error}
          busy={busy}
        />
      )}
      <footer className="public-footer">
        <Brand /><span>Forecast Studio · Sales insights for your next decision.</span>
        <span className="footer-verified"><Check size={13} /> Estimates are clearly labeled</span>
      </footer>
    </div>
  )
}
