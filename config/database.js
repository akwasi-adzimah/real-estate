import mongoose from "mongoose";

let connected = false;

const connectDB = async () =>{
    mongoose.set("strictQuery", true);
    
    // if the database is already connected then do not connect again.
    if(connected){
        console.log("Database is already connected");
        return;
    }
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected");
        connected = true;
    } catch (error) {
        console.log(error);
    }
}

export default connectDB;
