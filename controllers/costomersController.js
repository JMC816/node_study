const customersService = require("../services/customersService");
const { HttpError } = require("../utils/httpError");

exports.getAllCustomers = async (req, res, next) => {
  try {
    const customers = await customersService.getAllCustomers();
    res.status(200).json(customers);
  } catch (error) {
    next(error);
  }
};

exports.getCustomerById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await customersService.getCustomerById(id);
    if (!customer) {
      throw HttpError.notFound("Customer not found");
    }
    res.status(200).json(customer);
  } catch (error) {
    next(error);
  }
};

exports.createCustomer = async (req, res, next) => {
  try {
    const customer = await customersService.createCustomer(req.body);
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
};

exports.updateCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await customersService.updateCustomer(id, req.body);
    if (!customer) {
      throw HttpError.notFound("Customer not found");
    }
    res.status(200).json(customer);
  } catch (error) {
    next(error);
  }
};

exports.deleteCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    await customersService.deleteCustomer(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
