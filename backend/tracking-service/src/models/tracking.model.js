import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema(
  {
    shipment_id: {
      type: String,
      required: true,
      index: true,
    },

    tracking_number: {
      type: String,
      required: true,
      index: true,
    },

    status: {
      type: String,
      required: true,
      enum: [
        "CREATED",
        "CONFIRMED",
        "PICKED_UP",
        "IN_TRANSIT",
        "ARRIVED_AT_WAREHOUSE",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED",
        "DELIVERY_FAILED",
        "RETURNED",
      ],
    },

    location: {
      address: {
        type: String,
        trim: true,
      },

      city: {
        type: String,
        trim: true,
      },

      state: {
        type: String,
        trim: true,
      },

      country: {
        type: String,
        trim: true,
      },

      postal_code: {
        type: String,
        trim: true,
      },
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    updated_by: {
      type: String,
      required: true,
    },

    event_time: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Index for retrieving shipment history chronologically
trackingSchema.index({
  tracking_number: 1,
  event_time: -1,
});

const Tracking = mongoose.model("Tracking", trackingSchema);

export default Tracking;
