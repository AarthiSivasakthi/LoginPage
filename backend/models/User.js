const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
      match: /^[A-Za-z]+$/,
    },

    password: {
      type: String,
      required: true,
      minlength: 9,
      maxlength: 72,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);