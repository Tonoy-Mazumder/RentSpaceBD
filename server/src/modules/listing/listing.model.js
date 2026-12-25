import mongoose from "mongoose";
const listingSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: 5,
      maxLength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minLength: 10,
      maxLength: 500,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "sublet",
        "hostel",
        "bachelor",
        "mess-seat",
        "garage",
        "flat",
        "room",
        "other",
      ],
      index: true,
    },
    rentalUnit: {
      type: String,
      required: true,
      enum: ["per-month", "per-day", "per-hour", "long-term"],
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    serviceCharge: {
      type: Number,
      min: 0,
      default: 0,
    },
    utilityCharge: {
      type: Number,
      min: 0,
      default: 0,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    verified: {
      type: Boolean,
      default: false,
  },
  status: {
    type: String,
    enum: ["available", "rented", "pending-visit"],
    default: "available",
    index: true,
  },
},
  {
    timestamps: true,
  },
);

listingSchema.index({owner: 1, category: 1, status: 1});

export default mongoose.model("Listing", listingSchema);