import userService from "../services/userService.js";

const register = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);
    res.status(201).json({ message: "Người dùng đã đăng ký", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { user, token } = await userService.loginUser(req.body);
    res.status(200).json({ message: "Đăng nhập thành công", user, token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export default { register, login };
