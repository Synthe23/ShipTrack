import pool from "../config/db.js";

// CREATE A NEW USER
export const createUser = async ({ name, email, passwordHash }) => {
  const query = `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, role, is_verified, created_at;
    `;

  const result = await pool.query(query, [name, email, passwordHash]);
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

// CREATE A NEW REFRESH TOKEN
export const createRefreshToken = async ({ userId, tokenHash, expiresAt }) => {
  const query = `
  INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
  VALUES ($1, $2, $3)
  RETURNING id, user_id, expires_at, created_at;
  `;

  const result = await pool.query(query, [userId, tokenHash, expiresAt]);
  return result.rows[0];
};

// FIND THE REFRESH TOKEN FROM THE HASHED TOKEN
export const FindRefreshTokenByHash = async (tokenHash) => {
  const query = `
    SELECT *
    FROM refresh_tokens
    WHERE token_hash = $1
      AND revoked_at IS NULL
      AND expires_at > NOW();
  `;

  const result = await pool.query(query, [tokenHash]);

  return result.rows[0];
};

// REVOKE THE REFRESH TOKEN
export const revokeRefreshToken = async (id) => {
  const query = `
  UPDATE refresh_tokens 
  SET revoked_at = NOW()
  WHERE id = $1 AND revoked_at IS NULL 
  RETURNING id`;

  const result = await pool.query(query, [id]);

  return result.rows[0];
};

// REVOKE ALL THE REFRESH TOKENS
export const revokeAllRefreshTokens = async (userId) => {
  const query = `
  UPDATE refresh_tokens
  SET revoked_at = NOW()
  WHERE user_id = $1 
  AND revoked_at IS NULL;
  `;

  const result = await pool.query(query, [userId]);
  return result.rowCount;
};


