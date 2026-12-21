
import { Router } from "express";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken,verifyAccessToken,verifyRefreshToken } from "../utils/auth.js";

const router = Router();

// @post /api/auth/register

router.post("/register",async(requestAnimationFrame,res)=>{

    const {name,email,password}= req.body

    const isUserExists = await userModel.findOne({email})

    if(isUserExists){
        return res.status(400).json({
            message:"user already exists",
            errors:[
                {
                    field:"email",
                    message:"User already exists"
                }
            ]
        })
    }

    const user = await userModel.create({
        name,
        email,
        passwordHash: await bcrypt.hash(password,12)
    })

    const {accessToken, refreshToken} = generateToken({ userId: user._id})

    res.cookie("refreshToken",refreshToken,{
        httpOnly: true,
    })

    res.status(201).json({
        message:"user registered successfuly",
        data:{
            user:{
                name:user.name,
                email:user.email
            }
        },
    })
})

// @Get /api/auth/me

router.get("/me",async (req,res)=>{

    const accessToken = req.headers.authorization?.split(" ")[1]
       
    if(!accessToken) {
        return res.status(401).json({
            message:"Unauthorized, access token not found",
        })
    }

    try{
        const decoded = verifyAccessToken(accessToken)

        const user = await userModel.findById(decoded.id)

        res.status(200).json({
            message:"user fetched successfuly",
            data:{
                user:{
                    name:user.name,
                    email:user.email
                }
            }
        })
    }
    catch(error){

    }
})

// @post /api/auth/refresh

router.post("/refresh", async (req,res) => {
    const refreshToken = req.cookies.refreshToken

    if(!refreshToken) {
        return res.status(401).json({
            message:"Unauthorized, refresh token not found",
        })
    }
    try{
        const decoded = await verifyRefreshToken(refreshToken)

       const user = await userModel.findById(decoded.id)

       if(refreshToken !== user.refreshToken){

        user.refreshToken = null
        await user.save()

        return res.status(401).json({
            message:"Unauthorized , refresh token mismatch", 
        })
       }

       const {accessToken, refreshToken: newRefreshToken} = generateTokens({ userId: user._id})

       res.cookie("refreshToken",newRefreshToken, {httpOnly:true})

       user.refreshToken = newRefreshToken
       await user.save()

       res.status(200).json({
        message:"Tokens refreshed successfully",
        accessToken
       })

    }catch(error){
         return res.status(401).json({
            message:"Unauthorized, Invalid or expired refresh token",
        })
    }
})




export default router;

