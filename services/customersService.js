const pool = require("../db/pool");
const HttpError = require("../utils/httpError");

exports.getAllCustomers = async () => {
  const conn = await pool.getConn();
  try {
    const [rows] = await conn.query("SELECT * FROM customers");
    return rows;
  } catch (error) {
    throw error;
  } finally {
    conn.release();
  }
};

exports.getCustomerById = async (id) => {
  const conn = await pool.getConn();
  try {
    const [rows] = await conn.query(
      "SELECT * FROM customers WHERE customer_id = ?",
      [id],
    );
    if (rows.length === 0) throw HttpError.notFound("Customer not found");
    return rows[0];
  } catch (error) {
    throw error;
  } finally {
    conn.release();
  }
};

exports.createCustomer = async (customer) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(
      "INSERT INTO customers (name, price) VALUES (?, ?)",
      [customer.name, customer.price],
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

exports.updateCustomer = async (id, customer) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(
      "UPDATE customers SET name = ?, WHERE id = ?",
      [customer.name, customer.email, customer.phone, id],
    );
    conn.commit();
    return result.affectedRows;
  } catch (error) {
    conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
};

exports.deleteCustomer = async (id) => {
  const conn = await pool.getConn();
  try {
    const [result] = await conn.query(`DELETE FROM customers WHERE id = ?`, [
      id,
    ]);
    conn.commit();
    return result.affectedRows;
  } catch (error) {
    conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
};
