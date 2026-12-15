const Readme = require("../models/Readme");
const generateReadme = require("../services/geminiService");

// Generate README
const createReadme = async (req, res) => {
  try {
    const {
      projectName,
      description,
      technologies,
      features,
      installation,
    } = req.body;

    if (!projectName || !description) {
      return res.status(400).json({
        message: "Project name and description are required",
      });
    }

    const projectDetails = {
      projectName,
      description,
      technologies: technologies || [],
      features: features || [],
      installation: installation || "",
    };

    const generatedReadme = await generateReadme(projectDetails);

    const savedReadme = await Readme.create({
      ...projectDetails,
      generatedReadme,
    });

    res.status(201).json({
      message: "README generated successfully",
      readme: savedReadme,
    });
  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      message: "Failed to generate README",
    });
  }
};

// Get all saved READMEs
const getAllReadmes = async (req, res) => {
  try {
    const readmes = await Readme.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: "READMEs fetched successfully",
      count: readmes.length,
      readmes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch READMEs",
    });
  }
};
// Get README by ID
const getReadmeById = async (req, res) => {
  try {
    const readme = await Readme.findById(req.params.id);

    if (!readme) {
      return res.status(404).json({
        message: "README not found",
      });
    }

    res.status(200).json({
      message: "README fetched successfully",
      readme,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid README ID",
    });
  }
};
// Delete README
const deleteReadme = async (req, res) => {
  try {
    const deletedReadme = await Readme.findByIdAndDelete(
      req.params.id
    );

    if (!deletedReadme) {
      return res.status(404).json({
        message: "README not found",
      });
    }

    res.status(200).json({
      message: "README deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid README ID",
    });
  }
};
// Update README
const updateReadme = async (req, res) => {
  try {
    const {
      projectName,
      description,
      technologies,
      features,
      installation,
      generatedReadme,
    } = req.body;

    const updates = {};

    if (projectName !== undefined) updates.projectName = projectName;
    if (description !== undefined) updates.description = description;
    if (technologies !== undefined) updates.technologies = technologies;
    if (features !== undefined) updates.features = features;
    if (installation !== undefined) updates.installation = installation;
    if (generatedReadme !== undefined) {
      updates.generatedReadme = generatedReadme;
    }

    const updatedReadme = await Readme.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedReadme) {
      return res.status(404).json({
        message: "README not found",
      });
    }

    res.status(200).json({
      message: "README updated successfully",
      readme: updatedReadme,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update README",
    });
  }
};

module.exports = {
  createReadme,
  getAllReadmes,
  getReadmeById,
  deleteReadme,
  updateReadme,
};