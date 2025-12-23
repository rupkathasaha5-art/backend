import express from "express";  
import cors from "cors";    
import cookieParser from "cookie-parser";   

const app=express();

//configure middlewares
app.use(cors({
    origin: process.env.CORS_ORIGIN,//origins that i am allowing,write CORS_ORIGIN=* in .env
    credentials: true
}));
app.use(express.json({limit:"16kb"}));//to handle json data
app.use(express.urlencoded({extended:true, limit:"16kb"})); //to handle url encoding 
app.use(express.static("public"));//to handle static files like images,css etc
app.use(cookieParser());//to handle cookies


//routes import
import userRouter from "./routes/user.router.js"


//routes declaration
app.use("/api/v1/users",userRouter)

export default app; 
