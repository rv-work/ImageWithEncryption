import ethers from 'ethers'
import UserModel from '../Models/UserModel.js'
import jwt from "jsonwebtoken"
import { generateEncryptionKey } from '../Utils/generateKey.js';

export async function authController(req,res){
    console.log("auth me aaya ")
    try {
        const {signature}=req.body;
        const {address}=req.query;

        if(!signature){
            throw new Error("Signature is invalid")
        }

        const recoveredAddress = ethers.utils.verifyMessage("Welcome to the DApp!",signature)

        if(address.toLowerCase()===recoveredAddress.toLowerCase()){
            const address = recoveredAddress.toLowerCase(); 
            const user = await UserModel.findOne({userAddress:address})
            
            if(!user){
                const encryptionKey = generateEncryptionKey(32);
                console.log("Encryption Key: ", encryptionKey); 
                const userData = await UserModel.create({userAddress:address , encryptionKey})
                console.log("new user : " ,userData)
            }

            const token = jwt.sign({
                address
            },process.env.JWT_SECRETKEY)

            res.status(200).json({message:"Authentication Succesfull",token})
        }else{
            res.status(400).json({message:"Authentication Failed"})
        }
        
    } catch (error) {
       console.log(error)
       res.status(500).json({message:"Internal Server Error"}) 
    }
  
}
