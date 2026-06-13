const { Router } = require("express");
const ordersController = require("../controllers/ordersController");

const router = Router();

router.get("/", ordersController.getAllOrders);
router.post("/", ordersController.createOrder);

router.get("/:id", ordersController.getOrderById);
router.delete("/:id", ordersController.deleteOrder);

module.exports = router;
