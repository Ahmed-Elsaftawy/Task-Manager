import { log } from "node:console";
import { Task } from "../models/taskModle.js";
import { erorrWrapper } from "../middlewares/errorWrapper.js";
import { AppError, createError } from "../utils/appError.js";
//get all tasks
const getAlltasks = erorrWrapper(
    async (req, res) => {
        const tasks = await Task.find({}, { __v: false });
        res.status(200).json({ status: "SUCCESS", data: tasks });
    }
)

// get a single task
const getTask = erorrWrapper(
    async (req, res, next) => {
        const taskId = req.params.taskId;
        const task = await Task.findOne({ _id: taskId }, { __v: false })
        if (!task) {
            return next(createError(404, "This Task Does not exist"))
        }
        res.status(200).json({ status: "SUCCESS", data: task });
    }
)



//create a task
const createTask = erorrWrapper(
    async (req, res, next) => {
        const task = new Task();
        task.title = req.body.title;
        task.completed = req.body.completed || false;
        if (!task.title || task.title == "") {
            return next(createError(401, "Title is required"))
        }
        await task.save();

        res.status(201).json({ status: "SUCCESS", message: "Data added Succesfully", data: task })
    });


//delete Task
const deletTask = erorrWrapper(
    async (req, res) => {
        const task = await Task.findOneAndDelete({ _id: req.params.taskId });
        if (!task) {
            return res.status(404).json({ status: "FAILED", message: "This Task Does not exist" })
        }
        res.status(200).json({ status: "success", msg: "Task Deleted Succesfully" });
    }

)

//update Task

const updateTask = erorrWrapper(
    async (req, res) => {
        const taskId = req.params.taskId;
        const task = await Task.findOneAndUpdate({ _id: taskId }, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ status: "success", message: "Task is updated", data: task })
    }
)




export { getAlltasks, createTask, getTask, deletTask, updateTask }