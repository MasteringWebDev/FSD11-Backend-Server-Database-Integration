import express from 'express'
import { connectDB } from './config/db.js'
import logger from './middlewares/logger.middleware.js'
import dotenv from 'dotenv'
dotenv.config()
import taskRoutes from './routes/task.routes.js'

const app = express()

app.use(express.urlencoded())
app.use(logger)
app.use('/tasks', taskRoutes)

app.get('/', (req, res) => {
  res.json({
    app: 'server-database-integration',
    now: new Date().toLocaleString()
  })
})

await connectDB()

app.listen(process.env.PORT, () => {
  console.log('Server is up ✅')
})




/*
  # Resources:
    - https://www.mongodb.com/docs/drivers/node/current/

*/