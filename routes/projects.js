const express = require("express");
const mongoose = require("mongoose");
const Project = require("../models/Project");
const requireAdmin = require("../middleware/adminAuth");

const router = express.Router();

// Validate project information
function validateProject(data) {
    const { title, description, technologies, category } = data;

    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof category !== "string" ||
        !Array.isArray(technologies)
    ) {
        return "All project fields are required.";
    }

    if (
        !title.trim() ||
        !description.trim() ||
        !category.trim() ||
        technologies.length === 0
    ) {
        return "Project fields cannot be empty.";
    }

    if (
        title.length > 100 ||
        description.length > 2000 ||
        category.length > 100
    ) {
        return "One or more project fields exceed the allowed length.";
    }

    if (
        !technologies.every(
            item =>
                typeof item === "string" &&
                item.trim().length > 0 &&
                item.length <= 50
        )
    ) {
        return "Technologies must be valid text entries.";
    }

    return null;
}

// GET all projects
router.get("/", async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });

        res.json({
            status: "success",
            count: projects.length,
            data: projects
        });
    } catch (error) {
        console.error("Get projects error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to retrieve projects."
        });
    }
});

// GET one project by ID
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid project ID."
            });
        }

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                status: "error",
                message: "Project not found."
            });
        }

        res.json({
            status: "success",
            data: project
        });
    } catch (error) {
        console.error("Get project error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to retrieve project."
        });
    }
});

// POST create a project - ADMIN ONLY
router.post("/", requireAdmin, async (req, res) => {
    try {
        const validationError = validateProject(req.body);

        if (validationError) {
            return res.status(400).json({
                status: "error",
                message: validationError
            });
        }

        const project = await Project.create({
            title: req.body.title.trim(),
            description: req.body.description.trim(),
            technologies: req.body.technologies.map(item => item.trim()),
            category: req.body.category.trim()
        });

        res.status(201).json({
            status: "success",
            message: "Project created successfully.",
            data: project
        });
    } catch (error) {
        console.error("Create project error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to create project."
        });
    }
});

// PUT update a project - ADMIN ONLY
router.put("/:id", requireAdmin, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid project ID."
            });
        }

        const validationError = validateProject(req.body);

        if (validationError) {
            return res.status(400).json({
                status: "error",
                message: validationError
            });
        }

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title.trim(),
                description: req.body.description.trim(),
                technologies: req.body.technologies.map(item => item.trim()),
                category: req.body.category.trim()
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProject) {
            return res.status(404).json({
                status: "error",
                message: "Project not found."
            });
        }

        res.json({
            status: "success",
            message: "Project updated successfully.",
            data: updatedProject
        });
    } catch (error) {
        console.error("Update project error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to update project."
        });
    }
});

// DELETE a project - ADMIN ONLY
router.delete("/:id", requireAdmin, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid project ID."
            });
        }

        const deletedProject = await Project.findByIdAndDelete(
            req.params.id
        );

        if (!deletedProject) {
            return res.status(404).json({
                status: "error",
                message: "Project not found."
            });
        }

        res.json({
            status: "success",
            message: "Project deleted successfully."
        });
    } catch (error) {
        console.error("Delete project error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to delete project."
        });
    }
});

module.exports = router;