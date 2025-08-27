import mongoose from 'mongoose'

const StepSchema = new mongoose.Schema({
  access: Number,
  result: { type: String, enum: ['HIT', 'MISS'] },
  cache: [Number]
}, { _id: false })

const SimulationSchema = new mongoose.Schema({
  cacheSize: Number,
  policy: { type: String, enum: ['LRU', 'FIFO', 'RANDOM'] },
  addresses: [Number],
  hits: Number,
  misses: Number,
  hitRatio: Number,
  createdAt: { type: Date, default: Date.now },
  steps: [StepSchema]
})

export default mongoose.models.Simulation || mongoose.model('Simulation', SimulationSchema)