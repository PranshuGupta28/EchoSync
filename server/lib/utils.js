import jwt from "jsonwebtoken";

//Fucntion to generate a token for 
export const generateToken =(userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET);
    return token;
}