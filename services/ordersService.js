const pool = require("../db/pool");
const HttpError = require("../utils/httpError");

exports.getAllOrders = async () => {
  const conn = await pool.getConn();
  try {
    const [rows] = await conn.query("SELECT * FROM orders");
    return rows;
  } catch (error) {
    throw error;
  } finally {
    conn.release();
  }
};

exports.createOrder = async (orders) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(
      "INSERT INTO product (customer_id, product_id, quantity) VALUES (?, ?, ?)",
      [orders.customer_id],
      orders.product_id,
      orders.quantity,
      [product.name, product.price]
    );
    conn.commit();
    return result.insertId;
  } catch (error) {
    conn.rollback();
    throw error;
  }
};

exports.getOrderById = async (id) => {
  const conn = await pool.getConn();
  try {
    const [rows] = await conn.query("SELECT * FROM orders WHERE order_id = ?", [
      id,
    ]);
    if (rows.length === 0) throw HttpError.notFound("Order not found");
    return rows[0];
  } catch (error) {
    throw error;
  } finally {
    conn.release();
  }
};

exports.deleteProduct = async (id) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query("DELETE FROM orders WHERE id = ?", [id]);
    conn.commit();
    return result.affectedRows;
  } catch (error) {
    conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
};
