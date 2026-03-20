import React, { useState, useEffect } from 'react';
import { 
  CloudRain, 
  MapPin, 
  Bell, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Map as MapIcon, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Check,
  User,
  ShieldAlert,
  Smartphone,
  Navigation,
  DollarSign,
  Activity,
  ArrowRight,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data ---

const zones = [
  { name: "Velachery", risk: "amber", emoji: "🌤️" },
  { name: "Tambaram", risk: "amber", emoji: "🌤️" },
  { name: "Chrompet", risk: "amber", emoji: "🌤️" },
  { name: "Pallavaram", risk: "amber", emoji: "🌤️" },
  { name: "Guindy", risk: "green", emoji: "☀️" },
  { name: "Adyar", risk: "green", emoji: "☀️" },
  { name: "T. Nagar", risk: "green", emoji: "☀️" },
  { name: "Nungambakkam", risk: "green", emoji: "☀️" },
  { name: "Anna Nagar", risk: "green", emoji: "☀️" },
  { name: "Kodambakkam", risk: "amber", emoji: "🌤️" },
  { name: "Koyambedu", risk: "green", emoji: "☀️" },
  { name: "Porur", risk: "green", emoji: "☀️" }, // Will turn red in simulation
];

const chartData = [
  { day: 'M', height: '40%' },
  { day: 'T', height: '60%' },
  { day: 'W', height: '30%' },
  { day: 'T', height: '70%' },
  { day: 'F', height: '50%' },
  { day: 'S', height: '90%' },
  { day: 'S', height: '80%', active: true }
];

// --- Sub-components ---

const Header = () => (
  <header>
    <div className="container">
      <nav>
        <div className="nav-logo">Gig<span>Sure</span></div>
        <ul className="nav-links">
          <li><a href="#problem">Problem</a></li>
          <li><a href="#solution">Solution</a></li>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#dashboard">Dashboard</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>
        <button className="nav-cta">Get Started</button>
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <section className="hero">
    <div className="hero-bg" />
    <div className="hero-grid" />
    <div className="container">
      <div className="hero-content">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span className="hero-badge-dot" />AI-Powered Parametric Insurance
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Insurance for the<br /><em>Gig Economy</em>
        </motion.h1>
        <motion.p 
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          We don't just insure income loss — we help <strong>prevent it</strong>. GigSure uses AI to protect delivery partners from rain, heat, pollution & curfews.
        </motion.p>
        <motion.div 
          className="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <button className="btn-primary" onClick={() => document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' })}>View Dashboard Demo</button>
          <button className="btn-secondary" onClick={() => document.getElementById('simulate').scrollIntoView({ behavior: 'smooth' })}>Simulate Disruption ⚡</button>
        </motion.div>

        <motion.div 
          className="hero-illustration"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520, width: '100%', margin: '0 auto' }}>
            <div className="glass-card" style={{ background: 'linear-gradient(135deg, var(--surface), var(--surface2))', padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, background: 'rgba(245, 158, 11, 0.15)', color: 'var(--amber)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🛵</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 16 }}>Rajan Kumar · Velachery</div>
                <div style={{ color: 'var(--muted)', fontSize: 12 }}>Coverage Active · Premium ₹50/week</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const App = () => {
  const [activeZone, setActiveZone] = useState(11); // Start on Porur
  const [simulating, setSimulating] = useState(false);
  const [steps, setSteps] = useState([false, false, false, false]);
  const [isDisrupted, setIsDisrupted] = useState(false);
  
  // Dashboard Live State
  const [claims, setClaims] = useState(0);
  const [income, setIncome] = useState(5000);
  const [alerts, setAlerts] = useState([]);
  const [mapRisk, setMapRisk] = useState("green");

  const handleSimulate = () => {
    if (simulating) return;
    
    // Reset state for new simulation
    setSimulating(true);
    setIsDisrupted(false);
    setSteps([false, false, false, false]);
    setClaims(0);
    setIncome(5000);
    setAlerts([]);
    setMapRisk("red"); // Porur turns red immediately

    // Step 1: Detect Rain
    setTimeout(() => {
      setSteps(prev => [true, false, false, false]);
      setAlerts([{ type: 'cyan', text: "🌧️ Heavy rain detected in Porur — 11.2mm/hr · Claim auto-triggered" }]);
    }, 1000);

    // Step 2: Trigger Claim
    setTimeout(() => {
      setSteps(prev => [true, true, false, false]);
    }, 2500);

    // Step 3: Payout
    setTimeout(() => {
      setSteps(prev => [true, true, true, false]);
      setClaims(800);
      setIncome(5800);
    }, 4000);

    // Step 4: Prevention
    setTimeout(() => {
      setSteps(prev => [true, true, true, true]);
      setAlerts(prev => [...prev, { type: 'green', text: "📍 Safer zone suggested: Move to Guindy — ☀️ Low risk, ₹480 projected earnings" }]);
      setSimulating(false);
      setIsDisrupted(true);
    }, 5500);
  };

  const resetSim = () => {
    setIsDisrupted(false);
    setSimulating(false);
    setSteps([false, false, false, false]);
    setClaims(0);
    setIncome(5000);
    setAlerts([]);
    setMapRisk("green");
  };

  return (
    <div className="app-root">
      <Header />
      <Hero />

      <div className="section-divider" />

      {/* PROBLEM SECTION */}
      <section id="problem">
        <div className="container">
          <div className="section-label">The Problem</div>
          <h2 className="section-title">Delivery partners face<br />invisible risks daily</h2>
          <div className="problem-grid">
            {[
              { icon: CloudRain, color: "var(--red)", title: "Weather Disruptions", desc: "Heavy rain & extreme heat cut deliveries by 60–80%. Partners lose ₹300–₹800 per disruption day." },
              { icon: Clock, color: "var(--amber)", title: "Manual Claim Hell", desc: "Traditional insurance demands paperwork, waiting weeks for payouts. Partners can't afford to wait." },
              { icon: DollarSign, color: "var(--green)", title: "No Income Safety Net", desc: "Gig workers have zero employer protection. One bad week = missed rent or loan defaults." },
              { icon: ShieldAlert, color: "var(--cyan)", title: "Pollution & Curfews", desc: "AQI spikes and local curfews are unpredictable. No existing product covers these local disruptions." },
              { icon: TrendingUp, color: "#a78bfa", title: "Earnings Volatility", desc: "Income swings 40–60% week-to-week. Financial planning is impossible without guarantees." },
              { icon: MapIcon, color: "var(--amber)", title: "Zero Preventive Tools", desc: "Existing insurers only react after loss. No one tells workers where to go before it hits." },
            ].map((c, i) => (
              <motion.div 
                key={i}
                className="glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <div style={{ width: 48, height: 48, background: `${c.color}20`, color: c.color, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 16 }}>
                  <c.icon size={24} />
                </div>
                <h3>{c.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 8 }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* DASHBOARD SECTION */}
      <section id="dashboard">
        <div className="container">
          <div className="section-label">Worker Dashboard</div>
          <div className="dashboard">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, var(--amber-bright), #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800, color: '#000', fontFamily: 'var(--font-head)' }}>R</div>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{ fontSize: 18 }}>Rajan Kumar</h3>
                  <p style={{ fontSize: 12, color: 'var(--muted)' }}>Swiggy Partner · ID #SW-7823 · Porur</p>
                </div>
              </div>
              <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', color: 'var(--green)', padding: '6px 14px', borderRadius: 100, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                <div className="hero-badge-dot" style={{ background: 'var(--green)' }} />Coverage Active
              </div>
            </div>

            <div className="dash-metrics" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
              <div className="dash-metric">
                <span className="dash-metric-label">Weekly Income</span>
                <motion.div key={income} className="dash-metric-val">₹{income.toLocaleString()}</motion.div>
                <span className="dash-metric-sub">↑ 12% vs last week</span>
              </div>
              <div className="dash-metric">
                <span className="dash-metric-label">Weekly Premium</span>
                <div className="dash-metric-val">₹50</div>
                <span className="dash-metric-sub">Risk Score: 72/100</span>
              </div>
              <div className="dash-metric">
                <span className="dash-metric-label">Claims Received</span>
                <motion.div 
                  key={claims} 
                  initial={{ scale: 0.8, opacity: 0 }} 
                  animate={{ scale: 1, opacity: 1 }}
                  className="dash-metric-val" 
                  style={{ color: claims > 0 ? 'var(--green)' : 'var(--amber-bright)' }}
                >
                  ₹{claims}
                </motion.div>
                <span className="dash-metric-sub">{claims > 0 ? "Auto-triggered · 3m 42s" : "No claims this week"}</span>
              </div>
              <div className="dash-metric">
                <span className="dash-metric-label">Coverage Level</span>
                <div className="dash-metric-val">₹1,000</div>
                <span className="dash-metric-sub">Per disruption event</span>
              </div>
            </div>

            <div style={{ textAlign: 'left', marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Bell size={14} style={{ color: 'var(--amber-bright)' }} /> Active Alerts
              </span>
            </div>
            
            <div style={{ minHeight: 120 }}>
              <AnimatePresence>
                {alerts.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    style={{ padding: 20, textAlign: 'center', color: 'var(--border)', border: '1px dashed var(--border)', borderRadius: 12 }}
                  >
                    No active alerts. Operational status normal.
                  </motion.div>
                )}
                {alerts.map((alert, i) => (
                  <motion.div 
                    key={i}
                    className="alert-row"
                    initial={{ opacity: 0, x: -10, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: 'auto' }}
                    exit={{ opacity: 0, x: 10, height: 0 }}
                    style={{ marginBottom: 12 }}
                  >
                    <div className="alert-dot-indicator" style={{ background: `var(--${alert.type})` }} />
                    <span style={{ textAlign: 'left' }}>{alert.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="chart-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <BarChart3 size={14} /> Weekly Earnings Trend
                </span>
                {isDisrupted && <span style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>✨ Recovery complete</span>}
              </div>
              <div className="chart-bar-group">
                {chartData.map((d, i) => (
                  <div key={i} style={{ flex: 1 }}>
                    <motion.div 
                      className={`chart-bar ${d.active ? 'active' : ''}`}
                      initial={{ height: 0 }}
                      animate={{ height: d.height }}
                      transition={{ delay: i * 0.05, duration: 1 }}
                      style={{ background: (d.active && isDisrupted) ? 'var(--green)' : '' }}
                    />
                    <div className="chart-label">{d.day}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ZONE MAP SECTION */}
      <section id="zones">
        <div className="container">
          <div style={{ textAlign: 'left', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={14} style={{ color: 'var(--red)' }} /> Current Zone
            </span>
          </div>
          <div className="zone-demo">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 40 }}>
              <div style={{ background: mapRisk === 'red' ? 'rgba(244, 63, 94, 0.1)' : 'rgba(16, 185, 129, 0.1)', border: `1px solid ${mapRisk === 'red' ? 'rgba(244, 63, 94, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`, borderRadius: 12, padding: '16px 24px', textAlign: 'left' }}>
                <div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>Active Delivery Zone</div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 24, fontWeight: 800, color: mapRisk === 'red' ? 'var(--red)' : 'var(--green)' }}>
                  {mapRisk === 'red' ? '⚠️ Porur – High Rain Risk' : '☀️ Porur – Clear Skies'}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>Zone Risk Legend</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--red)' }} /> High Risk</span>
                  <span style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--amber)' }} /> Moderate</span>
                  <span style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--green)' }} /> Low Risk</span>
                </div>
              </div>
            </div>

            <div className="zone-map" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 40 }}>
              {zones.map((z, i) => {
                const isPorur = z.name === "Porur";
                const currentRisk = isPorur ? mapRisk : z.risk;
                return (
                  <div
                    key={z.name}
                    className={`zone-cell ${currentRisk} ${i === activeZone ? 'active-zone' : ''}`}
                    onClick={() => setActiveZone(i)}
                    style={{ height: 80 }}
                  >
                    <span style={{ fontSize: 24, marginBottom: 4 }}>{isPorur && mapRisk === 'red' ? '🌧️' : z.emoji}</span>
                    <span>{z.name}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ textAlign: 'left', marginBottom: 16 }}>
              <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Zap size={14} style={{ color: 'var(--amber-bright)' }} /> AI Suggested Safer Zones
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 32 }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 12, padding: '20px', textAlign: 'left' }}>
                <h4 style={{ color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 18 }}>☀️</span> Guindy</h4>
                <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Low Risk · +22% higher order density · Est. ₹480 earnings</p>
              </div>
              <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: 12, padding: '20px', textAlign: 'left' }}>
                <h4 style={{ color: 'var(--amber)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 18 }}>⛅</span> Adyar</h4>
                <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Moderate Risk · Familiar zone · Est. ₹380 earnings</p>
              </div>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 12, padding: '20px', textAlign: 'left' }}>
                <h4 style={{ color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ fontSize: 18 }}>☀️</span> Anna Nagar</h4>
                <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>Low Risk · High restaurant density · Est. ₹510 earnings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* SIMULATION TRIGGER SECTION */}
      <section id="simulate" style={{ background: 'rgba(8, 12, 20, 0.4)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-label">Interactive Demo</div>
          <h2 className="section-title">Trigger a Disruption</h2>
          <p className="hero-sub" style={{ marginBottom: 40 }}>Watch how GigSure automatically handles a heavy rain event in Porur.</p>
          
          <div style={{ textAlign: 'center' }}>
            <button 
              className={`btn-primary ${simulating ? 'raining' : ''}`}
              style={{ padding: '18px 48px', fontSize: 18, background: simulating ? '#1a1a3e' : '', color: simulating ? 'var(--cyan)' : '' }}
              onClick={isDisrupted ? resetSim : handleSimulate}
              disabled={simulating}
            >
              {simulating ? '⛈️ Processing Claim...' : isDisrupted ? 'Reset Demo 🔄' : '⚡ Simulate Heavy Rain in Porur'}
            </button>
          </div>

          <AnimatePresence>
            {(simulating || isDisrupted) && (
              <motion.div 
                className="glass-card" 
                style={{ marginTop: 40, background: 'var(--surface2)', maxWidth: 640, margin: '40px auto 0' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 700, marginBottom: 24, textAlign: 'left' }}>
                  {isDisrupted ? '✅ Event Handled' : '⏳ Parametric Response Chain'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { icon: "🌧️", color: "var(--cyan)", title: "Rain Event Detected", sub: "Rain: 11.2mm/hr · Porur · Zone Alerted" },
                    { icon: "⚡", color: "var(--amber)", title: "Parametric Claim Triggered", sub: "IMPS Payout Initialized · Policy #GS-2847" },
                    { icon: "💸", color: "var(--green)", title: "₹800 Credited Instantly", sub: "Credited to Bank Account · 3m 42s from event" },
                    { icon: "📍", color: "var(--amber)", title: "Loss Prevention Routing", sub: "Next shift suggested in Guindy (Low Risk)" }
                  ].map((step, i) => (
                    <motion.div 
                      key={i}
                      style={{ 
                        display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderRadius: 12, background: 'var(--bg)', 
                        border: '1px solid var(--border)', opacity: steps[i] ? 1 : 0.2, transform: steps[i] ? 'translateX(0)' : 'translateX(-10px)',
                        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)', borderColor: steps[i] ? `${step.color}40` : 'var(--border)'
                      }}
                    >
                      <span style={{ fontSize: 24 }}>{step.icon}</span>
                      <div style={{ textAlign: 'left' }}>
                        <strong style={{ display: 'block', fontSize: 16 }}>{step.title}</strong>
                        <span style={{ fontSize: 12, color: 'var(--muted)' }}>{step.sub}</span>
                      </div>
                      {steps[i] && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ marginLeft: 'auto', color: 'var(--green)' }}>
                          <CheckCircle size={20} />
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <div className="section-divider" />

      {/* BUSINESS & PRICING */}
      <section id="pricing">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 40 }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 32 }}>Premium Tiers</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 32 }}>
                {[
                  { label: "Basic (Low-Risk Zones)", val: "₹40/week" },
                  { label: "Standard (Moderate Risk)", val: "₹60/week" },
                  { label: "Premium (High-Risk + Coverage+)", val: "₹80/week" }
                ].map((p, i) => (
                  <div key={i} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px' }}>
                    <span style={{ color: 'var(--muted)', fontSize: 14 }}>{p.label}</span>
                    <span style={{ color: 'var(--amber-bright)', fontWeight: 800, fontSize: 20 }}>{p.val}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20, padding: 16, background: 'rgba(34, 211, 238, 0.05)', borderRadius: 12, border: '1px solid rgba(34, 211, 238, 0.2)', display: 'flex', gap: 12, fontSize: 13, color: 'var(--cyan)' }}>
                <span>🤖</span>
                <p style={{ textAlign: 'left' }}>AI reduces claim frequency by routing workers away from disruptions, increasing profitability over time without raising premiums.</p>
              </div>
            </div>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 32 }}>Profitability Formula</h2>
              <div className="chart-container" style={{ marginTop: 32, padding: 32 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontFamily: 'monospace' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15 }}>
                    <span style={{ color: 'var(--muted)' }}>Gross Premium (1000 users/week)</span>
                    <span style={{ color: 'var(--amber-bright)', fontWeight: 700 }}>₹60,000</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15 }}>
                    <span style={{ color: 'var(--muted)' }}>- Expected Claims (30% rate)</span>
                    <span style={{ color: 'var(--red)', fontWeight: 700 }}>₹24,000</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15 }}>
                    <span style={{ color: 'var(--muted)' }}>- Ops & Tech Cost</span>
                    <span style={{ color: 'var(--red)', fontWeight: 700 }}>₹8,000</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, borderTop: '1px solid var(--border)', paddingTop: 16, marginTop: 8 }}>
                    <span style={{ fontWeight: 800 }}>= Weekly Profit</span>
                    <span style={{ color: 'var(--green)', fontWeight: 800 }}>₹28,000</span>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 20, padding: 16, background: 'rgba(255, 255, 255, 0.03)', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', gap: 12, fontSize: 13 }}>
                <span>📈</span>
                <p style={{ textAlign: 'left', color: 'var(--muted)' }}>Loss prevention reduces claim rate from 50% to 30% — AI pays for itself within 2 months of deployment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-logo">GigSure</div>
          <div style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 24 }}>Smart Insurance for the Gig Economy</div>
          <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 24, fontSize: 13, color: 'var(--muted)' }}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
            <a href="#">API Docs</a>
          </div>
          <div style={{ color: 'var(--border)', fontSize: 12 }}>© 2026 GigSure. Built for the Future of Gig Work.</div>
        </div>
      </footer>
    </div>
  );
};

export default App;
