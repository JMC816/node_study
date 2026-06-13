const { Router } = require("express");
const customerController = require("../controllers/costomersController");

const router = Router();

router.get("/", customerController.getAllCustomers);
router.post("/", customerController.getCustomerById);

router.get("/:id", customerController.getCustomerById);
router.put("/:id", customerController.updateCustomer);
router.delete("/:id", customerController.deleteCustomer);

module.exports = router;
