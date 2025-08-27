import { Router } from 'express'
import Simulation from '../models/Simulation.js'
import { simulateCache } from '../cacheSimulator.js'

const router = Router()

router.post('/simulate', async (req, res) => {
  try {
    const { cacheSize, policy, addresses, save } = req.body
    const result = simulateCache({ cacheSize, policy, addresses })
    if (process.env.MONGODB_URI && save) {
      try {
        const doc = await Simulation.create({ cacheSize, policy, addresses, ...result })
        return res.json({ ...result, id: doc._id })
      } catch (err) {
        console.warn('DB save failed:', err.message)
      }
    }
    res.json(result)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

router.get('/runs', async (req, res) => {
  if (!process.env.MONGODB_URI) return res.json([])
  try {
    const items = await Simulation.find().sort({ createdAt: -1 }).limit(25)
    res.json(items)
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

export default router