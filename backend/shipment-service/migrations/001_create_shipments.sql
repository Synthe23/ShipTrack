CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE
    IF NOT EXISTS shipments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        tracking_number VARCHAR(30) UNIQUE NOT NULL,
        sender_id UUID NOT NULL,
        receiver_name VARCHAR(150) NOT NULL,
        receiver_phone VARCHAR(20) NOT NULL,
        receiver_email VARCHAR(255),
        pickup_address TEXT NOT NULL,
        pickup_city VARCHAR(100) NOT NULL,
        pickup_state VARCHAR(100) NOT NULL,
        pickup_postal_code VARCHAR(20) NOT NULL,
        pickup_country VARCHAR(100) NOT NULL,
        delivery_address TEXT NOT NULL,
        delivery_city VARCHAR(100) NOT NULL,
        delivery_state VARCHAR(100) NOT NULL,
        delivery_postal_code VARCHAR(20) NOT NULL,
        delivery_country VARCHAR(100) NOT NULL,
        package_weight NUMERIC(10, 2) NOT NULL CHECK (package_weight > 0),
        package_length NUMERIC(10, 2) NOT NULL CHECK (package_length > 0),
        package_width NUMERIC(10, 2) NOT NULL CHECK (package_width > 0),
        package_height NUMERIC(10, 2) NOT NULL CHECK (package_height > 0),
        shipment_type VARCHAR(20) NOT NULL CHECK (shipment_type IN ('STANDARD', 'EXPRESS')),
        shipping_cost NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (shipping_cost >= 0),
        status VARCHAR(40) NOT NULL DEFAULT 'CREATED' CHECK (
            status IN (
                'CREATED',
                'CONFIRMED',
                'PICKED_UP',
                'IN_TRANSIT',
                'ARRIVED_AT_WAREHOUSE',
                'OUT_FOR_DELIVERY',
                'DELIVERED',
                'CANCELLED',
                'DELIVERY_FAILED',
                'RETURNED'
            )
        ),
        estimated_delivery TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW ()
    );

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_shipments_sender_id ON shipments (sender_id);

CREATE INDEX IF NOT EXISTS idx_shipments_status ON shipments (status);

CREATE INDEX IF NOT EXISTS idx_shipments_created_at ON shipments (created_at DESC);