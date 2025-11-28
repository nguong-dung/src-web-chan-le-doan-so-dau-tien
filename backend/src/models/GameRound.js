import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const GameRound = sequelize.define("GameRound", {
  roundCode: {
    type: DataTypes.STRING,     // Mã phiên
    allowNull: false,
    unique: true,
  },
  previousResult: {
    type: DataTypes.INTEGER,     // Kết quả giải trước
  },
  even: {
    type: DataTypes.INTEGER,    // Tổng lượng BET vào Chẵn
    defaultValue: 0,
  },
  odd: {
    type: DataTypes.INTEGER,    // Tổng lượng BET vào Lẻ
    defaultValue: 0,
  },
  tai: {
    type: DataTypes.INTEGER,    // Tổng lượng BET vào Tài
    defaultValue: 0,
  },
  xiu: {
    type: DataTypes.INTEGER,    // Tổng lượng BET vào Xỉu
    defaultValue: 0,
  },
  rewardHistory: {
    type: DataTypes.JSON,       // Lịch sử thưởng dạng mảng JSON
    defaultValue: [],
  }
}, {
  tableName: "game_rounds",
  timestamps: true,
});

export default GameRound;
