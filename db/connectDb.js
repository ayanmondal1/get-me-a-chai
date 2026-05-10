
import mongoose from "mongoose";

let isConnected = false;

const connectDb = async () => {
    if (isConnected) {
        return;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;

    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

export default connectDb;