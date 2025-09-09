import { Router } from 'express'
import { simulateCache } from '../cacheSimulator.js'

const router = Router()

router.post('/simulate', async (req, res) => {
  try {
    const { cacheSize, policy, addresses } = req.body
    const result = simulateCache({ cacheSize, policy, addresses })
    res.json(result)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

export default router