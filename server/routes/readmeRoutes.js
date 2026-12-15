const express = require("express");

const {
    createReadme,
    getAllReadmes,
    getReadmeById,
    deleteReadme,
    updateReadme,
} = require("../controllers/readmeController");

const router = express.Router();

router.post("/generate", createReadme);
router.get("/", getAllReadmes);
router.get("/:id", getReadmeById);
router.delete("/:id", deleteReadme);
router.put("/:id", updateReadme);

module.exports = router;