import pool from "../config/db.js";

// CREATE A NEW USER
export const createUser = async ({ name, email, password }) => {
  const query = `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, role, is_verified, created_at;
    `;

  const result = await pool.query(query, [name, email, password]);
  return result.rows[0];
};

// FIND A USER BY EMAIL
export const findUserByEmail = async (email) => {
  const query = `
    SELECT *
    FROM users
    WHERE email = $1;
    `;
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

// FIND THE USER BY ID
export const findUserById = async (id) => {
  const query = `
        SELECT
        * FROM users
        WHERE id = $1;
    `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};
