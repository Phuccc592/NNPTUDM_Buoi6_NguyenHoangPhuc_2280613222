const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { verifyToken, verifyRole } = require('../middlewares/authMiddleware');
router.post("/register", authController.register);
router.post("/login", authController.login);
router.put("/change-pass", verifyToken,authController.changePassword);

module.exports = router;