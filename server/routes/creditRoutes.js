import express from "express"
import {
  getPlans,
  purchasePlans
} from "../controllers/creditController.js"
import { protect } from "../middlewares/auth.js"

const creditRouter = express.Router()

// Get all plans
creditRouter.get("/plans", getPlans)

// Purchase plan
creditRouter.post("/purchase", protect, purchasePlans)

export default creditRouter
