const service = require("../services/productService");
const HttpError = require("../utils/httpError");

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await service.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await service.getProductById(id);
    if (!product) {
      throw HttpError.notFound("Product not found");
    }
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const product = await service.createProduct(req.body);
    if (!product) {
      throw HttpError.notFound("Product not foun");
    }
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await service.updateProduct(id, req.body);
    if (!product) {
      throw HttpError.notFound("Product not found");
    }
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    await service.deleteProduct(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
