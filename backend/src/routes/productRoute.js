const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { verifyToken, verifyRole } = require("../middlewares/authMiddleware");
router.get("/", productController.getProducts);
router.post(
  "/",
  verifyToken,
  verifyRole(["ADMIN", "MOD"]),
  productController.createProduct
);
router.put(
  "/:id",
  verifyToken,
  verifyRole(["ADMIN", "MOD"]),
  productController.updateProduct
);
router.delete(
  "/:id",
  verifyToken,
  verifyRole(["ADMIN"]),
  productController.deleteProduct
);

module.exports = router;