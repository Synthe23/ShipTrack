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
export const findProfileByAuthUserId = async (authUserId) => {
  const query = `
    SELECT *
    FROM user_profiles
    WHERE auth_user_id = $1;
    `;
  const result = await pool.query(query, [authUserId]);
  return result.rows[0];
};

// UPDATE THE USER PROFILE
export const updateProfile = async (authUserId, profileData) => {
  const allowedFields = [
    "phone",
    "address",
    "city",
    "state",
    "postal_code",
    "country",
  ];

  const fields = Object.keys(profileData).filter((field) =>
    allowedFields.includes(field)
  );

  if (fields.length === 0) {
    return null;
  }

  const setClause = fields
  .map((field, index) => `${field} = $${index + 1}`)
  .join(", ");

  const values = fields.map((field) => profileData[field]);

  const query = `
  UPDATE user_profiles
  SET ${setClause},
  updated_at = NOW()
  WHERE auth_user_id = $${fields.length + 1}
  RETURNING *
  `;

  values.push(authUserId);
  const result = await pool.query(query, values);
  return result.rows[0];
};

// DELETE USER PROFILE
export const deleteProfile = async (authUserId) => {
  const query = `
  DELETE FROM user_profiles
  WHERE auth_user_id = $1
  RETURNING id;
  `;

  const result = await pool.query(query, [authUserId]);
  return result.rows[0];
};

// GET ALL THE PROFILES
export const getAllProfiles = async() => {
  const query = `
    SELECT *
    FROM user_profiles
    ORDER BY created_at DESC;
  `;
  const result = await pool.query(query);
  return result.rows;
}
