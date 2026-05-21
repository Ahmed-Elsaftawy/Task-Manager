import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxLength: [20, "Title cant be more than 20"],
    },
    completed: {
        type: Boolean,
        default: false
    }

});

const Task = mongoose.model("Task", taskSchema)
export { Task };