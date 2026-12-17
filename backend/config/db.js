import mongoose from "mongoose";

const connectDb = async()=>{
    
    try {
        let connect = await mongoose.connect('mongodb+srv://muhammedbilal6211_db_user:NU0Yozl1hZDcCXuP@cluster0.a5qod0c.mongodb.net/')

        console.log("Mongodb Connected")
    } catch (error) {
        console.log(error)
    }
}

export default connectDb