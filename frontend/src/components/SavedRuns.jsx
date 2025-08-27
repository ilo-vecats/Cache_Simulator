import { useEffect, useState } from 'react'
import { getRuns } from '../api'

export default function SavedRuns() {
  const [runs, setRuns] = useState([])
  useEffect(()=>{getRuns().then(setRuns)},[])
  if (!runs.length) return null
  return (<div style={{ marginTop: 24 }}><h3>Recent Saved Runs</h3>
    <table border="1" cellPadding="6"><thead><tr><th>When</th><th>Size</th><th>Policy</th><th>Hits</th><th>Misses</th><th>Hit%</th></tr></thead>
    <tbody>{runs.map(r=>(<tr key={r._id}><td>{new Date(r.createdAt).toLocaleString()}</td><td>{r.cacheSize}</td><td>{r.policy}</td><td>{r.hits}</td><td>{r.misses}</td><td>{(r.hitRatio*100).toFixed(2)}%</td></tr>))}</tbody></table>
  </div>)
}