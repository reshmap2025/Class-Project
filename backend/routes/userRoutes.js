
import express from "express"
import { registerUser, loginUser, getusers } from "../controller/userController.js"

const router = express.Router()

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/getusers", getusers)

export default router
