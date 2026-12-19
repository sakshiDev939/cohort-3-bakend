import jwt from "jsonwebtoken";
import usermodel from "../models/user.model.js";
import dotenv from "dotenv";
dotenv.config();

export const authenticate = async (req ,res , next) => {
    const token = req.header.authorization

    if(!token) {
        return res.status(401).json({
            message:"Token not found"
        })
    }

    const data = jwt.verify(token,"")

    const user = await usermodel.findById(data.id)

    req.user = user

    next()
}












