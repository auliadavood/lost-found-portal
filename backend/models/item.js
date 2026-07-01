const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    enum: ["Lost", "Found"],
    required: true,
  },

  dateReported: {
    type: Date,
    default: Date.now,
  },

  reporterName: {
    type: String,
    required: true,
  },

  contactInfo: {
    type: String,
    required: true,
  },

  itemId: {
    type: String,
    unique: true,
    required: true,
  },
});

module.exports = mongoose.model("Item", itemSchema);