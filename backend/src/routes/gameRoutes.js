import express from "express";
import gameController from "../controllers/gameController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Middleware verify token cho tất cả route game
router.use(verifyToken);

router.post("/guess", gameController.makeGuess);
router.get("/history", gameController.getHistory);
router.get("/leaderboard", gameController.getLeaderboard);
router.get("/game-round-info", gameController.getGameRoundInfo);
router.get("/current-time-left", (req, res) => {
  res.json({ timeLeft: getTimeLeft() });
});


export default router;
