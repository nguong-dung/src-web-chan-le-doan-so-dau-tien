import User from "../models/User.js";
import Guess from "../models/Guess.js";
import CoinLog from "../models/CoinLog.js";
import GameRound from "../models/GameRound.js";

// 1. Đặt cược đoán số
const makeGuess = async (req, res) => {
  try {
    const userId = req.user.id;
    const { typeGuessed, betCoin } = req.body;

    const validTypes = ["chan", "le", "tai", "xiu"];
    if (!validTypes.includes(typeGuessed)) {
      return res.status(400).json({ error: "Loại cược không hợp lệ" });
    }

    if (betCoin <= 0) {
      return res.status(400).json({ error: "Số coin không hợp lệ" });
    }

    const user = await User.findByPk(userId);
    if (!user)
      return res.status(404).json({ error: "Không tìm thấy người dùng" });
    if (user.coin < betCoin)
      return res.status(400).json({ error: "Không đủ coin" });

    // Trừ coin ngay khi đặt cược
    await user.update({ coin: user.coin - betCoin });

    await CoinLog.create({
      userId,
      changeAmount: -betCoin,
      type: "bet",
      description: `Bet ${betCoin} coins on ${typeGuessed}`,
      typeBet: typeGuessed,
    });

    const guess = await Guess.create({
      userId,
      typeGuessed,
      betCoin,
    });

    res.status(201).json({ message: "Đã đặt cược", guess });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Lịch sử đoán số (đã hoàn thiện)
const getHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const guesses = await Guess.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });
    const historyWithoutCurrent = guesses.slice(1);
    res.status(200).json({ guesses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. bảng xếp hạng (đã hoàn thiện)
const getLeaderboard = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["username", "achievements"],
      order: [["achievements", "DESC"]],
      limit: 7,
    });
    res.status(200).json({ leaderboard: users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. lấy thông tin game round
const getGameRoundInfo = async (req, res) => {
  try {
    const gameRound = await GameRound.All({
      order: [["createdAt", "DESC"]],
      limit: 2,
    });
    res.status(200).json({ gameRoundInfo: gameRound });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUpdateUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findOne({
      where: {  id: userId  },
    });
    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export default {
  makeGuess,
  getHistory,
  getLeaderboard,
  getGameRoundInfo,
};
