import express from 'express';
import { getAlltasks, createTask, getTask, deletTask, updateTask } from '../controller/taskcontroller.js';

const router = express.Router();

router.route('/')
    .get(getAlltasks)
    .post(createTask)
router.route('/:taskId')
    .get(getTask)
    .delete(deletTask)
    .patch(updateTask);



export { router };

