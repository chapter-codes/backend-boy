import  express from 'express';
import { type Request, type Response as EXpeResponse } from 'express';

import dotenv from 'dotenv';
import authRouter from './routes/authRoute.js';

dotenv.config();
const app = express();

app.get("/", (_req: Request, res:EXpeResponse) => {
  console.log("hit");
  res.send("nice work");
});


app.use("/auth", authRouter);
app.listen(3000, () => console.log("listening 0n 3000"));
