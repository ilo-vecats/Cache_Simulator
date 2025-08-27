export function simulateCache({ cacheSize, policy, addresses }) {
  const lines = []
  let time = 0, hits = 0, misses = 0
  const steps = []

  const replaceVictim = (address) => {
    if (policy === 'LRU') {
      let idx = lines.reduce((min, l, i, arr) =>
        l.lastUsed < arr[min].lastUsed ? i : min, 0)
      lines[idx] = { address, lastUsed: time, insertedAt: time }
    } else if (policy === 'FIFO') {
      let idx = lines.reduce((min, l, i, arr) =>
        l.insertedAt < arr[min].insertedAt ? i : min, 0)
      lines[idx] = { address, lastUsed: time, insertedAt: time }
    } else {
      const victim = Math.floor(Math.random() * lines.length)
      lines[victim] = { address, lastUsed: time, insertedAt: time }
    }
  }

  for (const addr of addresses) {
    time++
    const idx = lines.findIndex(line => line.address === addr)

    let hit = idx !== -1
    if (hit) {
      hits++
      lines[idx].lastUsed = time
    } else {
      misses++
      if (lines.length < cacheSize) {
        lines.push({ address: addr, lastUsed: time, insertedAt: time })
      } else {
        replaceVictim(addr)
      }
    }

    // CLONE the cache state properly
    steps.push({
      access: addr,
      result: hit ? 'HIT' : 'MISS',
      cache: [...lines.map(l => l.address)]
    })
  }

  return { steps, hits, misses, hitRatio: hits / (hits + misses) }
}