import express from 'express'
const app=express()
import cors from 'cors'
import shortingRoutes from './routes/url_shortener.routes.js'
import registerRoutes from './routes/user.routes.js'
import {redirect_original} from './controllers/url_shortener.controller.js'
import { connectToDb } from './db/db.js'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'

app.use(cookieParser())
dotenv.config()
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http"//localhost:5173',
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
connectToDb()

app.get('/',(req,res)=>{res.send('hello world')})

app.use('/api/create',shortingRoutes)
app.get('/:id',redirect_original)
app.use('/api/user',registerRoutes)


export default app