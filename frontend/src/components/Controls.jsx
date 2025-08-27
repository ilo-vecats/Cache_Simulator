import { useState } from 'react'

export default function Controls({ onRun }) {
  const [cacheSize, setCacheSize] = useState(3)
  const [policy, setPolicy] = useState('LRU')
  const [addresses, setAddresses] = useState('1 2 3 1 4 2 5')
  const [save, setSave] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    const parsed = addresses
      .trim()
      .split(/[ ,\n\t]+/)      // split by space/comma/newline/tab
      .map(Number)
      .filter(n => !isNaN(n))

    if (!parsed.length) return alert('Enter valid integers')

    onRun({ cacheSize: +cacheSize, policy, addresses: parsed, save })
  }

  return (
    <form className="controls" onSubmit={handleSubmit}>
      <label>Cache Size:</label>
      <input
        value={cacheSize}
        onChange={(e) => setCacheSize(e.target.value)}
      />

      <label>Policy:</label>
      <select value={policy} onChange={(e) => setPolicy(e.target.value)}>
        <option>LRU</option>
        <option>FIFO</option>
        <option>Random</option>
      </select>

      <label>Addresses:</label>
      <textarea
        rows={3}
        value={addresses}
        onChange={(e) => setAddresses(e.target.value)}
      />

      <label></label>
      <div className="button-row">
        <button type="submit">Run Simulation</button>
      </div>

      <label></label>
      <div>
        <input
          type="checkbox"
          checked={save}
          onChange={(e) => setSave(e.target.checked)}
        />
        Save run (requires MongoDB)
      </div>
    </form>
  )
}