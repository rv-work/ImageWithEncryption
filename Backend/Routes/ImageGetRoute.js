import express from 'express';
export const ImageUploadRouter = express.Router();
import { getImageController } from '../Controllers/ImageGetController.js';
import { authenticateToken } from '../Middlewares/jwt.js';

ImageUploadRouter.get('/get' , authenticateToken ,  getImageController);
