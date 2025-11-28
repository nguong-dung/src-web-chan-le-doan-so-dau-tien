import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js"; // kết nối database
import { hourlyCoin, dailyCoinVIP, startRoundTimer, getTimeLeft  } from "./services/cronService.js";
import createAdmin from "./seeders/createAdmin.js";

// Import các model
import User from "./models/User.js";
import Guess from "./models/Guess.js";
import CoinLog from "./models/CoinLog.js";

// Import routes
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";

import http from "http";
import { Server } from "socket.io";

dotenv.config();

const app = express();
const server = http.createServer(app);
export const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// Test kết nối database & sync bảng
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected!");

    // Sync tất cả bảng từ model
    await sequelize.sync({ alter: true }); // alter:true sẽ tự động update bảng nếu model thay đổi
    console.log("✅ All models synced!");

    // Tạo admin mặc định
    await createAdmin();
    console.log("✅ Default admin checked/created!");

    // -------------------- Kích hoạt Cron job --------------------
    hourlyCoin();
    dailyCoinVIP();
    startRoundTimer();
    console.log("⏰ Cron jobs started!");
  } catch (err) {
    console.error("❌ Database connection or sync failed:", err);
  }
})();

// -------------------- ROUTES --------------------
// Route test
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

// Auth routes (register & login)
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/game", gameRoutes);

// TODO: Thêm các route khác khi tạo Admin API và Game API

// -------------------- SOCKET.IO --------------------
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Gửi timeLeft ngay khi client kết nối
  socket.emit("timeLeft", getTimeLeft());

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Tạo interval riêng để gửi timeLeft realtime
setInterval(() => {
  io.emit("timeLeft", getTimeLeft());
}, 1000); // gửi mỗi giây

// -------------------- START SERVER --------------------

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));