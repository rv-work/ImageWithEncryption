import express from 'express';
export const ImageGetRouter = express.Router();
import { uploadEncryptedImage } from '../Controllers/ImagePostController.js';
import { authenticateToken } from '../Middlewares/jwt.js';
import { upload } from '../Middlewares/multer.js';

ImageGetRouter.post('/upload' ,authenticateToken , upload ,  uploadEncryptedImage);
