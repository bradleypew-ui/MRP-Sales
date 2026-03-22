import { useState } from 'react'
import './LeadCapture.css'

const DEVICE_TYPES = [
  'Body Contouring (CoolSculpting, Emsculpt)',
  'Laser Hair Removal (Diode, Nd:YAG, Alexandrite)',
  'Skin Resurfacing (Fraxel, CO2, Erbium)',
  'IPL / Photofacial',
  'Picosecond / Tattoo Removal',
  'RF Microneedling (Morpheus8, Potenza)',
  'Vascular / Vein Treatment',
  'Other Energy-Based Device',
]

function calcROI({ devicePrice, treatmentPrice, treatmentsPerWeek, costPerTreatment }) {
  const netPerTreatment = treatmentPrice - costPerTreatment
  const weeklyNet = netPerTreatment * treatmentsPerWeek
  const annualNet = weeklyNet * 52
  const breakEvenMonths = devicePrice / (weeklyNet * 4.33)
  const threeYearROI = ((annualNet * 3 - devicePrice) / devicePrice) * 100
  return {
    breakEvenMonths: Math.ceil(breakEvenMonths),
    annualRevenue: Math.round(annualNet),
    threeYearROI: Math.round(threeYearROI),
    weeklyNet: Math.round(weeklyNet),
  }
}

const STEPS = ['calculator', 'optin', 'results']

export default function LeadCapture() {
  const [step, setStep] = useState('calculator')
  const [inputs, setInputs] = useState({
    deviceType: '',
    devicePrice: '',
    treatmentPrice: '',
    treatmentsPerWeek: '',
    costPerTreatment: '',
  })
  const [contact, setContact] = useState({ name: '', email: '', practice: '' })
  const [results, setResults] = useState(null)
  const [errors, setErrors] = useState({})

  function handleInputChange(e) {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  function handleContactChange(e) {
    setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  function validateCalculator() {
    const errs = {}
    if (!inputs.deviceType) errs.deviceType = 'Please select a device type.'
    if (!inputs.devicePrice || Number(inputs.devicePrice) <= 0) errs.devicePrice = 'Enter a valid purchase price.'
    if (!inputs.treatmentPrice || Number(inputs.treatmentPrice) <= 0) errs.treatmentPrice = 'Enter a valid treatment price.'
    if (!inputs.treatmentsPerWeek || Number(inputs.treatmentsPerWeek) <= 0) errs.treatmentsPerWeek = 'Enter treatments per week.'
    if (inputs.costPerTreatment === '' || Number(inputs.costPerTreatment) < 0) errs.costPerTreatment = 'Enter cost per treatment (0 if none).'
    return errs
  }

  function validateContact() {
    const errs = {}
    if (!contact.name.trim()) errs.name = 'Please enter your name.'
    if (!contact.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) errs.email = 'Enter a valid email address.'
    if (!contact.practice.trim()) errs.practice = 'Please enter your practice name.'
    return errs
  }

  function handleCalculatorSubmit(e) {
    e.preventDefault()
    const errs = validateCalculator()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStep('optin')
    window.scrollTo({ top: document.getElementById('lead-capture').offsetTop - 20, behavior: 'smooth' })
  }

  function handleOptinSubmit(e) {
    e.preventDefault()
    const errs = validateContact()
    if (Object.keys(errs).length) { setErrors(errs); return }
    const roi = calcROI({
      devicePrice: Number(inputs.devicePrice),
      treatmentPrice: Number(inputs.treatmentPrice),
      treatmentsPerWeek: Number(inputs.treatmentsPerWeek),
      costPerTreatment: Number(inputs.costPerTreatment),
    })
    setResults(roi)
    setStep('results')
    window.scrollTo({ top: document.getElementById('lead-capture').offsetTop - 20, behavior: 'smooth' })
  }

  const fmt = (n) => n.toLocaleString('en-US')

  return (
    <section id="lead-capture">
      <div className="lc-header">
        <span className="lc-badge">Free Tool</span>
        <h2>Aesthetic Device ROI Calculator</h2>
        <p>Find out exactly how many treatments it takes to break even — and what your 3-year return looks like.</p>
      </div>

      <div className="lc-card">
        {/* Step indicator */}
        <div className="lc-steps">
          {['Your Device', 'Get Results', 'Your ROI'].map((label, i) => {
            const stepKey = STEPS[i]
            const active = step === stepKey
            const done = STEPS.indexOf(step) > i
            return (
              <div key={label} className={`lc-step ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
                <div className="lc-step-dot">{done ? '✓' : i + 1}</div>
                <span>{label}</span>
              </div>
            )
          })}
        </div>

        {/* Step 1: Calculator inputs */}
        {step === 'calculator' && (
          <form className="lc-form" onSubmit={handleCalculatorSubmit} noValidate>
            <div className="lc-field">
              <label htmlFor="deviceType">Device Type</label>
              <select
                id="deviceType"
                name="deviceType"
                value={inputs.deviceType}
                onChange={handleInputChange}
                className={errors.deviceType ? 'error' : ''}
              >
                <option value="">Select a device category...</option>
                {DEVICE_TYPES.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              {errors.deviceType && <span className="lc-error">{errors.deviceType}</span>}
            </div>

            <div className="lc-field-row">
              <div className="lc-field">
                <label htmlFor="devicePrice">Device Purchase Price ($)</label>
                <input
                  id="devicePrice"
                  name="devicePrice"
                  type="number"
                  min="0"
                  placeholder="e.g. 75000"
                  value={inputs.devicePrice}
                  onChange={handleInputChange}
                  className={errors.devicePrice ? 'error' : ''}
                />
                {errors.devicePrice && <span className="lc-error">{errors.devicePrice}</span>}
              </div>
              <div className="lc-field">
                <label htmlFor="treatmentPrice">Avg. Treatment Price ($)</label>
                <input
                  id="treatmentPrice"
                  name="treatmentPrice"
                  type="number"
                  min="0"
                  placeholder="e.g. 400"
                  value={inputs.treatmentPrice}
                  onChange={handleInputChange}
                  className={errors.treatmentPrice ? 'error' : ''}
                />
                {errors.treatmentPrice && <span className="lc-error">{errors.treatmentPrice}</span>}
              </div>
            </div>

            <div className="lc-field-row">
              <div className="lc-field">
                <label htmlFor="treatmentsPerWeek">Treatments Per Week</label>
                <input
                  id="treatmentsPerWeek"
                  name="treatmentsPerWeek"
                  type="number"
                  min="1"
                  placeholder="e.g. 10"
                  value={inputs.treatmentsPerWeek}
                  onChange={handleInputChange}
                  className={errors.treatmentsPerWeek ? 'error' : ''}
                />
                {errors.treatmentsPerWeek && <span className="lc-error">{errors.treatmentsPerWeek}</span>}
              </div>
              <div className="lc-field">
                <label htmlFor="costPerTreatment">Consumable Cost Per Treatment ($)</label>
                <input
                  id="costPerTreatment"
                  name="costPerTreatment"
                  type="number"
                  min="0"
                  placeholder="e.g. 25"
                  value={inputs.costPerTreatment}
                  onChange={handleInputChange}
                  className={errors.costPerTreatment ? 'error' : ''}
                />
                {errors.costPerTreatment && <span className="lc-error">{errors.costPerTreatment}</span>}
              </div>
            </div>

            <button type="submit" className="lc-btn">Calculate My ROI →</button>
          </form>
        )}

        {/* Step 2: Opt-in */}
        {step === 'optin' && (
          <form className="lc-form" onSubmit={handleOptinSubmit} noValidate>
            <p className="lc-optin-intro">
              Your results are ready. Enter your details below and we'll show you your full ROI breakdown — plus matching devices currently available on MRP.
            </p>
            <div className="lc-field">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Dr. Jane Smith"
                value={contact.name}
                onChange={handleContactChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="lc-error">{errors.name}</span>}
            </div>
            <div className="lc-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="jane@yourpractice.com"
                value={contact.email}
                onChange={handleContactChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="lc-error">{errors.email}</span>}
            </div>
            <div className="lc-field">
              <label htmlFor="practice">Practice Name</label>
              <input
                id="practice"
                name="practice"
                type="text"
                placeholder="Glow Aesthetics Med Spa"
                value={contact.practice}
                onChange={handleContactChange}
                className={errors.practice ? 'error' : ''}
              />
              {errors.practice && <span className="lc-error">{errors.practice}</span>}
            </div>
            <p className="lc-privacy">No spam. No vendor kickbacks. Your info is never sold.</p>
            <button type="submit" className="lc-btn">Show My ROI Results →</button>
          </form>
        )}

        {/* Step 3: Results */}
        {step === 'results' && results && (
          <div className="lc-results">
            <p className="lc-results-intro">
              Here's your ROI breakdown for a <strong>{inputs.deviceType}</strong> at <strong>${fmt(Number(inputs.devicePrice))}</strong>, {contact.name.split(' ')[0]}.
            </p>
            <div className="lc-metrics">
              <div className="lc-metric highlight">
                <span className="lc-metric-value">{results.breakEvenMonths} mo</span>
                <span className="lc-metric-label">Break-Even Timeline</span>
              </div>
              <div className="lc-metric">
                <span className="lc-metric-value">${fmt(results.weeklyNet)}</span>
                <span className="lc-metric-label">Net Revenue / Week</span>
              </div>
              <div className="lc-metric">
                <span className="lc-metric-value">${fmt(results.annualRevenue)}</span>
                <span className="lc-metric-label">Annual Net Revenue</span>
              </div>
              <div className="lc-metric">
                <span className={`lc-metric-value ${results.threeYearROI >= 0 ? 'positive' : 'negative'}`}>
                  {results.threeYearROI >= 0 ? '+' : ''}{fmt(results.threeYearROI)}%
                </span>
                <span className="lc-metric-label">3-Year ROI</span>
              </div>
            </div>

            <div className="lc-assumptions">
              <strong>Assumptions:</strong> {inputs.treatmentsPerWeek} treatments/week × ${fmt(Number(inputs.treatmentPrice))} avg price − ${fmt(Number(inputs.costPerTreatment))} consumables = ${fmt(results.weeklyNet)}/week net.
            </div>

            <div className="lc-cta-block">
              <p>Ready to find a <strong>{inputs.deviceType}</strong> within your budget?</p>
              <p className="lc-cta-sub">MRP carries new and pre-owned devices — brand agnostic, no vendor kickbacks.</p>
              <a
                href={`mailto:sales@mrpmed.com?subject=Device%20Inquiry%20%E2%80%94%20ROI%20Calculator&body=Name%3A%20${encodeURIComponent(contact.name)}%0APractice%3A%20${encodeURIComponent(contact.practice)}%0ADevice%20Interest%3A%20${encodeURIComponent(inputs.deviceType)}%0ABudget%3A%20%24${encodeURIComponent(inputs.devicePrice)}`}
                className="lc-btn lc-btn-cta"
              >
                Browse Available Devices →
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
