const ordersService = require("../services/ordersService");
const { HttpError } = require("../utils/httpError");

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await ordersService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const order = await ordersService.createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await ordersService.getOrderById(id);
    if (!order) {
      throw HttpError.notFound("Order not found");
    }
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

exports.deleteOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    await ordersService.deleteOrder(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
