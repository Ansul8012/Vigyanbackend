import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import loginRoutes from './routes/loginRoute.js';
import SignupRoutes from './routes/signupRoute.js';

dotenv.config();

const app =express();

app.use(cors());

app.get('/',(req,res)=>{
    res.send("Hello World");
})

app.use('/api',loginRoutes);
app.use('/api',SignupRoutes);


app.listen(5001,()=>{
    console.log("Server is running on port 5000");
})