import User from "../models/User.js";
import CoinLog from "../models/CoinLog.js";

const lockUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { lock } = req.body; // true hoặc false
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.isLocked = lock;
    await user.save();

    res.status(200).json({ message: `User ${lock ? "locked" : "unlocked"}`, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const changeCoin = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, type = "admin", description = "" } = req.body; 
    // amount có thể dương hoặc âm

    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.coin += amount;
    if (user.coin < 0) user.coin = 0; // Không âm
    await user.save();

    // Lưu log
    await CoinLog.create({
      userId: user.id,
      changeAmount: amount,
      type,
      description
    });

    res.status(200).json({ message: "Coin updated", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "username", "email", "role", "coin", "coinVIP", "isLocked", "createdAt"]
    });
    res.status(200).json({ users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default { lockUser, changeCoin, getUsers };
