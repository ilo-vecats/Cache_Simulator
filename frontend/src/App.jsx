import { useState } from 'react'
import Controls from './components/Controls.jsx'
import StepTable from './components/StepTable.jsx'
import Summary from './components/Summary.jsx'
import SavedRuns from './components/SavedRuns.jsx'
import { simulate } from './api.js'

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onRun(input) {
    setLoading(true); setError(''); setResult(null)
    try { setResult(await simulate(input)) } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  return (
    <div className="app-container">
      <h1>Cache Simulator</h1>
      <Controls onRun={onRun} />

      {loading && <p className="loading">Running…</p>}
      {error && <p className="error">{error}</p>}

      {result && (
        <>
          <Summary {...result} />
          <StepTable steps={result.steps} />
        </>
      )}

      <SavedRuns />
    </div>
  )
}