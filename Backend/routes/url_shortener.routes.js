import express from 'express'
const router=express.Router();
import { query } from 'express-validator';
import {short_url} from '../controllers/url_shortener.controller.js'
import { authuser } from '../middleWares/auth.middleware.js'


router.get('/short-url',
    query('originalUrl').isURL().withMessage('invalid url'),authuser,
   short_url
)

export default router