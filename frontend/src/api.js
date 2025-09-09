export async function simulate(input) {
  const res = await fetch('/api/simulate', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input)
  })
  if (!res.ok) throw new Error((await res.json()).error || 'Request failed')
  return res.json()
}