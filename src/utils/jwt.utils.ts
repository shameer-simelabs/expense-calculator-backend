import jwt from 'jsonwebtoken'
import { Config } from '../config.js'

export const generateToken = (payload: object): string => {
  return (jwt.sign as any)(payload, Config.jwt.secret, {
    expiresIn: Config.jwt.expiresIn,
  })
}

export const verifyToken = (token: string): any => {
  return (jwt.verify as any)(token, Config.jwt.secret)
}