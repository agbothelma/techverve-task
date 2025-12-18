import express from 'express'
import taskRouter from './routes/task.route.js'
import authRouter from './routes/auth.route.js'
import { configDotenv } from 'dotenv'
import connectDB from './db.js'
import { authMiddleware } from './middleware/auth.middleware.js'

configDotenv()

connectDB()

const app = express()

app.use(express.json())

app.use("/tasks", authMiddleware,  taskRouter)

app.use("/auths", authRouter)

app.listen(3000, () => {
    console.log("Server connected successfully")
})