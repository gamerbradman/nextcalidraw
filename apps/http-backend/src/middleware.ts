import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { JWT_PASS } from '@repo/backend-common/config';

export default function middleware(req: Request &{userId?:string}, res: Response, next: NextFunction) {
    const token = req.get('authorization') ?? '';
    
        const decoded = jwt.verify(token, JWT_PASS) as JwtPayload | string;
        if(decoded) {
            // if(typeof decoded =="string"){
            //     return    
            // }
            req.userId = String((decoded as JwtPayload).userId);
            return next();
        }else{
            res.status(403).json({
                message:"unauthorized access"
            })
        }
    
    
}
   