import mongoose from "mongoose";        
import {DB_NAME} from "../constants.js" ; 

const connectDB= async()=>{
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MongoDB connected! DB host: ${connectionInstance.connection.host}`);//name of the host
    } catch (error) {
        console.error("ERROR:", error); 
        process.exit(1);// we either throw error or exit the process    
    }
}

export default connectDB;   