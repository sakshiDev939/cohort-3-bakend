import express from "express"
import { register } from "../controller/AuthController.js"
import { registerValidation } from "../validators/AuthValidator.js"


const router = express.Router()


//  POST /api/auth/register
// req.body = {email,phone,password}


router.post("/register",registerValidation,register )


export default router



