const express = require("express");
const ContactMessage = require("../models/ContactMessage");
const requireAdmin = require("../middleware/adminAuth");

const router = express.Router();

// POST submit a contact message - PUBLIC
router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof message !== "string"
        ) {
            return res.status(400).json({
                status: "error",
                message: "All fields are required."
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanMessage = message.trim();

        if (
            !cleanName ||
            !cleanEmail ||
            !cleanMessage ||
            cleanName.length > 100 ||
            cleanEmail.length > 254 ||
            cleanMessage.length < 10 ||
            cleanMessage.length > 2000
        ) {
            return res.status(400).json({
                status: "error",
                message: "Please provide valid contact information."
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                status: "error",
                message: "Please provide a valid email address."
            });
        }

        const contactMessage = await ContactMessage.create({
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage
        });

        res.status(201).json({
            status: "success",
            message: "Your message was sent successfully!",
            id: contactMessage._id
        });
    } catch (error) {
        console.error("Contact submission error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to send your message."
        });
    }
});

// GET all contact messages - ADMIN ONLY
router.get("/", requireAdmin, async (req, res) => {
    try {
        const messages = await ContactMessage.find()
            .sort({ createdAt: -1 });

        res.json({
            status: "success",
            count: messages.length,
            data: messages
        });
    } catch (error) {
        console.error("Get messages error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Unable to retrieve contact messages."
        });
    }
});

module.exports = router;