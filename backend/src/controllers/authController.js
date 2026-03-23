const User = require("../models/User");
const Role = require("../models/Role");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email và password là bắt buộc",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email đã tồn tại",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let userRole;

    if (role) {
      // tìm theo roleId
      userRole = await Role.findById(role);
    } else {
      // mặc định user
      userRole = await Role.findOne({ name: "user" });
    }

    const user = await User.create({
      username: email,
      email,
      password: hashedPassword,
      role: userRole ? userRole._id : null,
    });

    res.status(201).json({
      message: "Đăng ký thành công",
      user,
    });

  } catch (error) {
    res.status(500).json(error);
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Cần nhập email và mật khẩu" });
    }

    const existUser = await User.findOne({ email }).populate("role");

    if (!existUser) {
      return res.status(400).json({ message: "Email chưa đăng ký" });
    }

    const checkPassword = await bcrypt.compare(password, existUser.password);

    if (!checkPassword) {
      return res.status(400).json({ message: "Mật khẩu không đúng" });
    }

    const roleName = existUser.role ? existUser.role.name : "user";

    const token = jwt.sign(
      { id: existUser._id, role: roleName },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    const { password: _, ...userData } = existUser.toObject();

    res.json({
      token,
      user: userData,
    });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};

// CHANGE PASSWORD
exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        message: "Cần nhập mật khẩu cũ và mới",
      });
    }

    const user = await User.findById(userId);

    const checkPassword = await bcrypt.compare(oldPassword, user.password);

    if (!checkPassword) {
      return res.status(400).json({
        message: "Mật khẩu cũ không đúng",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    res.json({
      message: "Đổi mật khẩu thành công",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};