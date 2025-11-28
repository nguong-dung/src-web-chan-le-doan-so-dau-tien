import cron from "node-cron";
import User from "../models/User.js";
import CoinLog from "../models/CoinLog.js";
import Guess from "../models/Guess.js";
import GameRound from "../models/GameRound.js";
import { io } from "../server.js"; // import io từ server

// Hàng giờ: phát coin cho tất cả user
export const hourlyCoin = () => {
  cron.schedule("0 * * * *", async () => {
    const users = await User.findAll();
    for (let user of users) {
      const amount = 1000000;
      user.coin += amount;
      await user.save();

      await CoinLog.create({
        userId: user.id,
        changeAmount: amount,
        type: "hourly",
        description: "Nhận coin hàng giờ",
      });
    }
    console.log("Bạn đã được nhận coin hàng giờ");
  });
};

//phát coinVIO sau 24h bà reset coin
export const dailyCoinVIP = () => {
  cron.schedule("0 0 * * *", async () => {
    const topUsers = await User.findAll({
      order: [["achievements", "DESC"]],
      limit: 7,
    });

    const rewards = {
      1: 10000000,
      2: 5000000,
      3: 3000000,
      4: 1000000,
      5: 500000,
      6: 300000,
      7: 100000,
    };

    let rank = 1;

    for (let user of topUsers) {
      const vipAmount = rewards[rank] || 0;
      user.coinVIP += vipAmount;
      await user.save();

      await CoinLog.create({
        userId: user.id,
        changeAmount: vipAmount,
        type: "vip",
        description: `Nhận ${vipAmount} coinVIP cho hạng ${rank}`,
      });

      rank++;
    }

    await User.update(
      {
        achievements: 0,
        coin: 0,
      },
      { where: {} }
    );

    console.log("Đã phát coinVIP theo thứ hạng và reset coin!");
  });
};

// cơ chế game
let timeLeft = 30;

const createNewRound = async () => {
  // Lấy phiên gần nhất
  const lastRound = await GameRound.findOne({
    order: [["createdAt", "DESC"]],
  });

  // Tạo kết quả ngẫu nhiên 1-100
  const result = Math.floor(Math.random() * 100) + 1;

  // Lấy lịch sử cũ (nếu có)
  let history = lastRound?.rewardHistory || [];

  // Thêm kết quả mới lên đầu danh sách
  history.unshift(result);

  // Chỉ giữ 10 phần tử
  history = history.slice(0, 10);

  // Tạo mã phiên mới
  const newRoundCode = lastRound ? Number(lastRound.roundCode) + 1 : 1;

  // Tạo phiên mới
  const newRound = await GameRound.create({
    roundCode: newRoundCode,
    previousResult: result,
    even: 0,
    odd: 0,
    tai: 0,
    xiu: 0,
    rewardHistory: history,
  });

  console.log(`✔ Đã tạo phiên mới: ${newRoundCode}, kết quả: ${result}`);
  // Emit sự kiện realtime cho frontend
  io.emit("newGameRound", newRound);
};

export const startRoundTimer = () => {
  // Cron chạy mỗi 1 giây
  cron.schedule("* * * * * *", async () => {
    timeLeft--;

    // Emit lên frontend mỗi giây
    io.emit("timerUpdate", timeLeft);

    if (timeLeft <= 0) {
      await rewardPlayers();
      await createNewRound();
      timeLeft = 30; // Reset 30s
    }
  });
};

export const getTimeLeft = () => timeLeft;

const rewardPlayers = async () => {
  const currentRound = await GameRound.findOne({
    order: [["createdAt", "DESC"]],
  });

  if (!currentRound) return;

  const resultNumber = currentRound.previousResult;
  const resultGame = resultNumber % 2 === 0 ? "chan" : "le";
  const resultGameTaiXiu = resultNumber >= 51 ? "tai" : "xiu";

  const guesses = await Guess.findAll({
    where: { status: "pending" },
    include: [User],
  });

  for (let guess of guesses) {
    const isWin =
      guess.typeGuessed === resultGame ||
      guess.typeGuessed === resultGameTaiXiu;

    const reward = isWin ? guess.betCoin * 2 : 0;

    await guess.update({
      resultNumber,
      resultGame,
      status: isWin ? "win" : "lose",
      resultCoin: reward,
    });

    // emit user
    io.emit("userUpdate", {
      userId: guess.User.id,
      coin: guess.User.coin + reward,
      achievements: guess.User.achievements + reward,
    });

    if (isWin) {
      await guess.User.update({
        coin: guess.User.coin + reward,
        achievements: guess.User.achievements + reward,
      });

      await CoinLog.create({
        userId: guess.userId,
        changeAmount: reward,
        type: "bet",
        description: "Thắng cược số " + resultNumber,
      });
    }
  }

  // Emit kết quả để frontend cập nhật UI
  io.emit("resultAnnounce", {
    resultNumber,
    resultGame,
    resultGameTaiXiu,
  });

  // Emit cả history mới cho frontend
  const allGuesses = await Guess.findAll({
    include: [User],
    order: [["createdAt", "DESC"]],
  });
  io.emit("historyUpdate", allGuesses); // <-- thêm sự kiện này
};
