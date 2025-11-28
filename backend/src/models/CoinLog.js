import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const CoinLog = sequelize.define("CoinLog", {
  changeAmount: { type: DataTypes.INTEGER, allowNull: false },
  type: { type: DataTypes.ENUM("hourly","bet","admin","vip"), allowNull: false },
  description: { type: DataTypes.STRING },
  typeBet: { type: DataTypes.ENUM("chan","le","tai","xiu") },
}, {
  tableName: "coin_logs",
  timestamps: true
});

CoinLog.belongsTo(User, { foreignKey: "userId" });
User.hasMany(CoinLog, { foreignKey: "userId" });

export default CoinLog;
