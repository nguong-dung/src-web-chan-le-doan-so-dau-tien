import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define("User", {
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("admin", "player"), defaultValue: "player" },
  coin: { type: DataTypes.INTEGER, defaultValue: 1000000 },
  coinVIP: { type: DataTypes.INTEGER, defaultValue: 0 },
  isLocked: { type: DataTypes.BOOLEAN, defaultValue: false },
  achievements: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  tableName: "users",
  timestamps: true
});

export default User;
