const { Router } = require("express");
const product = require("./product.routes");
const customer = require("./customers.routes");
const orders = require("./orders.routes");

const router = Router();

router.use("/products", product);
router.use("/customers", customer);
router.use("/orders", orders);

module.exports = router;
