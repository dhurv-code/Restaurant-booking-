import mongoose from "mongoose";

export const dbConnect=()=>{
    mongoose.connect(process.env.mongo_url,{
    dbName:"Resturant"
}).then(()=>{
    console.log("connect to database successfully");
    
}).catch((err)=>{
    console.log(`there is an error arising in connection of database ${err}`);
    
})
}