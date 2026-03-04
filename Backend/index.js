import express from 'express';
import dotenv from "dotenv";
import { connectDb } from './DB/connectDB.js';
import { AuthRouter } from './Routes/AuthRoutes.js';
import { ImageGetRouter } from './Routes/ImageUploadRoute.js';
import { ImageUploadRouter } from './Routes/ImageGetRoute.js';
import cors from 'cors';

const app = express();
dotenv.config();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.use("/api" , AuthRouter)
app.use("/api" , ImageGetRouter)
app.use("/api" , ImageUploadRouter)


connectDb()
app.listen(PORT, () => {
  console.log(`Server is running on port .....http://localhost:${PORT}`);
});
