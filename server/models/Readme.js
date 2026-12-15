const mongoose = require("mongoose");

const readmeSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    technologies: {
      type: [String],
      default: [],
    },

    features: {
      type: [String],
      default: [],
    },

    installation: {
      type: String,
      default: "",
    },

    generatedReadme: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Readme = mongoose.model("Readme", readmeSchema);

module.exports = Readme;
