import UserModel from '../Models/UserModel.js';
import { decryptData } from "../Utils/decryption.js" ;
import axios from 'axios';

const PINATA_GATEWAY_URL = 'https://gateway.pinata.cloud/ipfs/';

async function returnIpfsResponse(ipfsHash) {
    const res = await axios.get(`${PINATA_GATEWAY_URL}${ipfsHash}`);
    return res.data;
}

export async function getImageController(req, res, next) {
    try {
        const address = req.address;
        const userAddress = address.toLowerCase();
        const user = await UserModel.findOne({ userAddress });

        if (!user) {
            return res.status(404).json({ message: 'User does not exist' });
        }

      

        const ipfsHashArray = req.body.ipfsHashArray;
        const decryptedImageArr = [];

        if (ipfsHashArray.length !== 0) {
            const encryptedDataArr = await Promise.all(
                ipfsHashArray?.map(async (ipfsHash) => {
                    return await returnIpfsResponse(ipfsHash);
                })
            );

            for (const img of encryptedDataArr) {
                const decryptedImgData = decryptData(img.encryptedData, img.iv, user.encryptionKey);
                decryptedImageArr.push(decryptedImgData.toString('base64'));
            }
        }

        res.status(200).json({ message: 'Images sent', decryptedImageArr });

    } catch (error) {
        console.error('Image decryption error:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
