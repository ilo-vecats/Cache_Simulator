export default function Summary({ hits, misses, hitRatio }) {
  if (hits==null) return null; const total=hits+misses
  return (<div style={{ marginTop: 12 }}>
    <strong>Hits:</strong> {hits} | <strong>Misses:</strong> {misses} | <strong>Hit Ratio:</strong> {(hitRatio*100).toFixed(2)}%
    <div><small>Total: {total}</small></div>
  </div>)
}