const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    category: {
      type: String,
      default: "General",
    },

    location: {
      type: String,
      default: "",
    },

    employmentType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract", "Other"],
      default: "Other",
    },

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);