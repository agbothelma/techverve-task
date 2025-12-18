import mongoose from "mongoose";

const { Schema } = mongoose

const UserSchema = Schema({
    email: {
        type: String,
        unique: true
    },
    password: String,
    role: {
        type: String,
        enum: ["developer", "admin"],
        default: "developer"
    }
})

export const User = mongoose.model("User", UserSchema)