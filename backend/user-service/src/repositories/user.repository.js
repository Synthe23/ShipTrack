import pool from "../config/db.js";

// ADD NEW USER TO DB
export const createProfile = async (authUserId, profileData) => {
  const { phone, address, city, state, postal_code, country } = profileData;

  const query = `
    INSERT INTO user_profiles (auth_user_id, phone, address, city, state, postal_code, country) 
    VALUES($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;
  const values = [
    authUserId,
    phone ?? null,
    address ?? null,
    city ?? null,
    state ?? null,
    postal_code ?? null,
    country ?? null,
  ];
  const result = await pool.query(query, values);
  return result.rows[0];
};

// FIND THE USER WITH THE PROFILE INFO
export const updateProfileByAuthUserId = async (authUserId) => {
  const query = `
    SELECT *
    FROM user_profiles
    WHERE auth_user_id = $1;
    `;
  const result = await pool.query(query, [authUserId]);
  return result.rows[0];
};


