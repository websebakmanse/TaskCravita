const express = require("express");
const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controller/TaskController");

const router = express.Router()

router.post("/addtask", createTask);
router.get("/gettask", getTasks);
router.get("/gettaskbyid/:id", getTaskById);
router.put("/updatetask/:id", updateTask);
router.delete("/deletetask/:id", deleteTask);

module.exports = router;
