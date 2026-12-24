
import config from "../config/config.js"
import jwt from "jsonwebtoken"

export function createAccessToken({ userId, role}) {

    const accessToken = jwt.sign({
        userId, role
    }, config.ACCESS_TOKEN_SECRET, {expiredIn: "15Min"})

    return accessToken
}


export function createRefreshToken({ userId, role}) {

    const refreshToken = jwt.sign({
        userId, role
    }, config.REFRESH_TOKEN_SECRET, {expiredIn: "7Days"})

    return refreshToken
}


