const pool = require("../db/pool");
const HttpError = require("../utils/httpError");

exports.getAllProducts = async () => {
  const conn = await pool.getConn();
  try {
    const [rows] = await conn.query("SELECT * FROM product");
    return rows;
  } catch (error) {
    throw error;
  } finally {
    conn.release();
  }
};

exports.getProductById = async (id) => {
  const conn = await pool.getConn();
  try {
    const [rows] = await conn.query(
      "SELECT * FROM product WHERE product_id = ?",
      [id]
    );
    if (rows.length === 0) throw HttpError.notFound("Prouduct not found");
    return rows[0];
  } catch (error) {
    throw error;
  } finally {
    conn.release();
  }
};

exports.createProduct = async (product) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(
      "INSERT INTO product (name, price) VALUES (?, ?)",
      [product.name, product.price]
    );
    conn.commit();
    return result.insertId;
  } catch (error) {
    conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
};

exports.updateProduct = async (id, product) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(
      "UPDATE product SET name = ?, price = ? WHERE product_id = ?",
      [product.name, product.price, id]
    );
    if (result.affectedRows === 0)
      throw HttpError.notFound("Product not found");
    conn.commit();
    return result.affectedRows;
  } catch (error) {
    conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
};

exports.deleteProduct = async (id) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(
      "DELETE FROM product WHERE product_id = ?",
      [id]
    );
    if (result.affectedRows === 0)
      throw HttpError.notFound("Product not found");
    conn.commit();
    return result.affectedRows;
  } catch (error) {
    conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
};
