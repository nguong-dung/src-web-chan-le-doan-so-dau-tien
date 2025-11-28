import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Guess = sequelize.define("Guess", {
  typeGuessed: { type: DataTypes.ENUM("chan","le","tai","xiu"), allowNull: false },
  betCoin: { type: DataTypes.INTEGER, allowNull: false },
  resultNumber: { type: DataTypes.INTEGER, defaultValue: -1 },
  resultGame: { type: DataTypes.ENUM("chan","le","tai","xiu","pending"), defaultValue: "pending" },
  resultCoin: { type: DataTypes.INTEGER, defaultValue: -1},
  status: { type: DataTypes.ENUM("pending","win","lose"), defaultValue: "pending" },
}, {
  tableName: "guesses",
  timestamps: true
});

Guess.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Guess, { foreignKey: "userId" });

export default Guess;
