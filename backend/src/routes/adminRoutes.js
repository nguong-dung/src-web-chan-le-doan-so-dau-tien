import express from "express";
import adminController from "../controllers/adminController.js";
import { verifyToken, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Middleware kiểm tra admin trước khi vào các route này
router.use(verifyToken, isAdmin);

router.post("/user/:id/lock", adminController.lockUser);
router.post("/user/:id/coin", adminController.changeCoin);
router.get("/users", adminController.getUsers);

export default router;
