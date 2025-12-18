import mongoose from "mongoose";

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;

    mongoose.connect(mongoUri).then(() => console.log("Database connected successfully")).catch((err) => console.log(err));
}

export default connectDB