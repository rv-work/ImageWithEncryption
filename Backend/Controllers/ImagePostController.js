// import streamifier from 'streamifier';
import pinata from '../Config/pinata.js';
import UserModel from '../Models/UserModel.js';
import { encryptFile } from '../Utils/encryption.js';

export async function uploadEncryptedImage(req, res) {
    // try {
    //     const address = req.address; // Assumes middleware sets req.address
    //     const userAddress = address.toLowerCase();
    //     const user = await UserModel.findOne({ userAddress });

    //     if (!user) {
    //         return res.status(404).json({ message: 'User not found' });
    //     }

    //     const { encryptedBuffer, iv } = encryptFile(req.file.buffer, user.encryptionKey);

    //     const stream = streamifier.createReadStream(encryptedBuffer);

    //     const result = await pinata.pinFileToIPFS(stream, {
    //         pinataMetadata: { name: `encrypted_image_${Date.now()}` },
    //         pinataOptions: { cidVersion: 1 }
    //     });

    //     res.status(200).json({
    //         ipfsHash: result.IpfsHash,
    //         iv,
    //         message: 'Encrypted image uploaded to IPFS'
    //     });



     try {
        const address = req.address;
        const userAddress=address.toLowerCase()
        const user=await UserModel.findOne({userAddress:userAddress})
        if(!user){
            throw new Error("User does not exist")
        }
        if(user.encryptionKey===null){
            const encryptionKey=generateEncryptionKey(32);
            user.encryptionKey=encryptionKey;
            await user.save()
        }
        const { encryptedData, iv } = encryptFile(req.file?.buffer,user.encryptionKey);

        const resPinata = await pinata.pinJSONToIPFS({encryptedData,iv})

        res.status(200).json({ipfsHash:resPinata.IpfsHash,message:"Image Uploaded"})

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
