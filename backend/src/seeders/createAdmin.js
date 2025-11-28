import bcrypt from "bcryptjs";
import User from "../models/User.js";

const createAdmin = async () => {
  try {
    // Kiểm tra xem admin đã tồn tại chưa
    const existingAdmin = await User.findOne({ where: { email: "admin@gmail.com" } });
    if (existingAdmin) {
      console.log("Admin đã tồn tại:", existingAdmin.email);
      return;
    }

    // Tạo password hash
    const hashedPassword = await bcrypt.hash("123456", 10);

    // Tạo admin mới
    const admin = await User.create({
      username: "admin",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "admin",
      coin: 0,
      coinVIP: 0,
      isLocked: false,
    });

    console.log("Admin mặc định đã được tạo:", admin.email);
  } catch (err) {
    console.error("Lỗi khi tạo admin:", err);
  }
};

export default createAdmin;
