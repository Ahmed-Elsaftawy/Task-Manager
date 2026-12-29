import { config } from "dotenv";
import express from 'express';
import { log } from "node:console";
import { router } from "./routes/tasks-rout.js";
import mongoose from "mongoose";
import { AppError } from "./utils/appError.js";
config()
const app = express();



app.use(express.json());
app.use('/api/tasks', router)
app.get('/', (req, res) => {
  res.json({
    name: 'Task Manager API',
    status: 'ok',
    docs: 'https://github.com/Ahmed-Elsaftawy/task-manager#readme',
    endpoints: '/api/tasks'
  });
});

app.use((req, res) => res.status(404).json({ status: "Failed", message: "This Page Does not Exist" }))
//connect to the DataBase
await mongoose.connect(process.env.MONGODB_URI).then(() => {
    log('DB is connected')
}).catch((err) => {
    log(err);
})



//error middleware handler
app.use((error, req, res, next) => {
    if (error instanceof AppError) {
        res.status(error.status).json({ status: "ERROR", message: error.message });
    }
    res.status(500).json({ status: "ERROR", message: error.message });
})

app.listen(process.env.PORT, () => {
    log('listening from 3000');
})


