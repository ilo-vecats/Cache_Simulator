export function simulateCache({ cacheSize, policy, addresses }) {
  const normalizedPolicy = String(policy || 'LRU').toUpperCase()
  if (!Array.isArray(addresses)) throw new Error('addresses must be an array')
  if (!Number.isFinite(cacheSize) || cacheSize <= 0) throw new Error('cacheSize must be > 0')

  // lines is ordered: index 0 = oldest / least-recent, end = most-recent (MRU)
  const lines = []
  let time = 0, hits = 0, misses = 0
  const steps = []

  for (const addr of addresses) {
    time++
    const idx = lines.findIndex(l => l.address === addr)
    const hit = idx !== -1

    if (hit) {
      // HIT: update metadata
      hits++
      lines[idx].lastUsed = time
      lines[idx].freq = (lines[idx].freq ?? 0) + 1

      // For LRU we must mark as most-recent: move it to the end
      if (normalizedPolicy === 'LRU') {
        const [line] = lines.splice(idx, 1)
        lines.push(line)
      }
    } else {
      // MISS
      misses++
      if (lines.length < cacheSize) {
        // space available: append as most-recent
        lines.push({ address: addr, lastUsed: time, insertedAt: time, freq: 1 })
      } else {
        // choose victim
        let victimIdx
        if (normalizedPolicy === 'LRU' || normalizedPolicy === 'FIFO') {
          // with our invariant both are at index 0:
          // LRU: index 0 is least-recent; FIFO: index 0 is oldest inserted
          victimIdx = 0
        } else if (normalizedPolicy === 'LFU') {
          // pick smallest freq, tie-breaker oldest insertedAt
          let minFreq = Infinity
          for (const l of lines) if (l.freq < minFreq) minFreq = l.freq
          const candidates = lines
            .map((l, i) => (l.freq === minFreq ? i : -1))
            .filter(i => i !== -1)
          victimIdx = candidates.reduce((best, i) =>
            lines[i].insertedAt < lines[best].insertedAt ? i : best, candidates[0])
        } else {
          // RANDOM
          victimIdx = Math.floor(Math.random() * lines.length)
        }

        // remove victim and append new entry as MRU
        lines.splice(victimIdx, 1)
        lines.push({ address: addr, lastUsed: time, insertedAt: time, freq: 1 })
      }
    }

    // snapshot: array of addresses in order oldest -> newest
    steps.push({
      access: addr,
      result: hit ? 'HIT' : 'MISS',
      cache: lines.map(l => l.address)
    })
  }

  return { steps, hits, misses, hitRatio: hits / (hits + misses) }
}