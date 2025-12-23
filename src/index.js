import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
});
import app from "./app.js";
import connectDB from "./db/index.js";

/*dotenv.config({
    path: "./.env"
});*/

connectDB()//asynchronous method ends,a promise is returned,handled thru then catch
.then(()=>{
     app.listen(process.env.PORT || 3000,()=>{
        console.log(`Server is running on port ${process.env.PORT || 3000}`);   
     })   
}).catch((error)=>{
    console.error("Mongo db connection failed!", error);              
})
/*
;( async () => {  //async await has to be used because database connection takes time,iife is used s.t. it immediately executes
   try{                                                                //try catch has to be used as there can be errors in connecting db
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_Name}`);
    app.on("error", (error) => {                 //app.on("eventName", callback)
        console.error("ERROR:", error);          //if the Express app emits an error event, catch it and handle it.
        throw error;             
   })

   app.listen(process.env.PORT || 3000, () => {
        console.log(`Server is running on port ${process.env.PORT || 3000}`);   
   })                                
 } catch(error){
        console.error("ERROR:", error);  
        throw error;             
   }
})();//IIFE
*/
