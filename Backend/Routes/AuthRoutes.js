import express from 'express';
export const AuthRouter = express.Router();
import { authController } from '../Controllers/AuthController.js';

AuthRouter.post('/auth' , authController);
