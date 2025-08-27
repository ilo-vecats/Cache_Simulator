import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import simulateRouter from './src/routes/simulate.js'


dotenv.config()

const app = express()
app.use(express.json())
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }))



app.get('/', (req, res) => res.json({ ok: true, service: 'cache-sim-backend' }))
app.use('/api', simulateRouter)

const PORT = process.env.PORT || 5050
app.listen(PORT, () => console.log(`API listening on port ${PORT}`))