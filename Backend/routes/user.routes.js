import express from 'express'
const router=express.Router()
import { body } from 'express-validator'
import { userRegisterController,userLoginController,userUrlsController,userLogoutController,currentUserController } from '../controllers/user.controller.js'
import { authuser } from '../middleWares/auth.middleware.js'

router.post('/register',
    body('fullname.firstname').isString().isLength({min:3}).withMessage('fullname is required'),
    body('email').isEmail().withMessage('email is required'),
    body('password').isString().isLength({min:3}).withMessage('password is required'),
     userRegisterController
)
router.post('/login',
    body('email').isEmail().withMessage('email is required'),
      body('password').isString().isLength({min:3}).withMessage('password is required'),
      userLoginController
)
router.get('/urls',
    authuser,userUrlsController
)
router.get('/logout',
    authuser,userLogoutController
)
router.get('/me',authuser,currentUserController)
export default router