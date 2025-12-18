import { Router } from 'express'
import { createTask, deleteTask, getAllTask, getTask, getTasks, updateTask } from '../controller/task.controller.js'
import authorizeRole from '../middleware/role.middleware.js'

const router = Router()

router.get("/admin", authorizeRole("admin"), getAllTask)// /tasks/admin

router.get("", authorizeRole("developer"),  getTasks) // /tasks

router.post("", authorizeRole("admin", "developer"), createTask)

router.put("/:id", authorizeRole("admin", "developer"), updateTask)

router.delete("/:id", authorizeRole("admin"), deleteTask)

router.get("/:id", authorizeRole("admin", "developer"), getTask)

export default router;