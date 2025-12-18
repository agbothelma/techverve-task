import mongoose from "mongoose";

const { Schema } = mongoose;

const TaskSchema = Schema({
    title: String,
    duration: Number,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
})

export const Task = mongoose.model("Task", TaskSchema)