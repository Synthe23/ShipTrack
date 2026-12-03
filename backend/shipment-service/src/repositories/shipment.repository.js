import pool from "../config/db.js";

// CREATE THE SHIPMENT
export const createShipment = async (shipmentData) => {
  const {
    tracking_number,
    sender_id,
    receiver_name,
    receiver_phone,
    receiver_email,
    pickup_address,
    pickup_city,
    pickup_state,
    pickup_postal_code,
    pickup_country,
    delivery_address,
    delivery_city,
    delivery_state,
    delivery_postal_code,
    delivery_country,
    package_weight,
    package_length,
    package_width,
    package_height,
    shipment_type,
  } = shipmentData;

  const query = `
  INSERT INTO shipments (
   tracking_number,
    sender_id,
    receiver_name,
    receiver_phone,
    receiver_email,
    pickup_address,
    pickup_city,
    pickup_state,
    pickup_postal_code,
    pickup_country,
    delivery_address,
    delivery_city,
    delivery_state,
    delivery_postal_code,
    delivery_country,
    package_weight,
    package_length,
    package_width,
    package_height,
    shipment_type
  ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
   RETURNING *;
  `;

  const values = [
    tracking_number,
    sender_id,
    receiver_name,
    receiver_phone,
    receiver_email,
    pickup_address,
    pickup_city,
    pickup_state,
    pickup_postal_code,
    pickup_country,
    delivery_address,
    delivery_city,
    delivery_state,
    delivery_postal_code,
    delivery_country,
    package_weight,
    package_length,
    package_width,
    package_height,
    shipment_type,
  ];
  console.log("Values count:", values.length);
  const result = await pool.query(query, values);
  return result.rows[0];
};

// FIND SHIPMENT BY ID AND SENDER
export const findShipmentById = async (shipmentId, senderId) => {
  const query = `
    SELECT *
    from shipments
    WHERE id = $1 AND sender_id = $2;
    `;

  const result = await pool.query(query, [shipmentId, senderId]);
  return result.rows[0] || null;
};

// GET ALL THE SHIPMENTS BY SENDER
export const findAllShipmentsBySenderId = async (senderId) => {
  const query = `
    SELECT *
    FROM shipments
    WHERE sender_id = $1
    ORDER BY created_at DESC;
    `;

  const result = await pool.query(query, [senderId]);
  return result.rows;
};

// DELETE SHIPMENT
export const deleteShipmentById = async (shipmentId, senderId) => {
  const query = `
    DELETE
    FROM shipments
    WHERE id = $1 AND sender_id = $2 AND status = 'CREATED'
    RETURNING *;
    `;

  const result = await pool.query(query, [shipmentId, senderId]);

  return result.rows[0] || null;
};

// UPDATE SHIPMENT
export const updateShipmentById = async (
  shipmentId,
  senderId,
  shipmentData
) => {
  const allowed_fields = [
    "receiver_name",
    "receiver_phone",
    "receiver_email",
    "pickup_address",
    "pickup_city",
    "pickup_state",
    "pickup_postal_code",
    "pickup_country",
    "delivery_address",
    "delivery_city",
    "delivery_state",
    "delivery_postal_code",
    "delivery_country",
    "package_weight",
    "package_length",
    "package_width",
    "package_height",
    "shipment_type",
  ];

  // Get only the fields that are allowed to be updated
  const fields = Object.keys(shipmentData).filter((field) =>
    allowed_fields.includes(field)
  );

  if (fields.length === 0) {
    return null;
  }

  const setClause = fields
    .map((field, index) => `${field} = $${index + 1}`)
    .join(", ");

  const values = fields.map((field) => shipmentData[field]);

  values.push(shipmentId, senderId);

  const query = `UPDATE shipments SET ${setClause}, updated_at = NOW() WHERE id = $${
    values.length - 1
  } AND sender_id = $${values.length} RETURNING *;`;

  const result = await pool.query(query, values);

  return result.rows[0] || null;
};
