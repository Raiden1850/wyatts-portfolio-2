
const express = require("express");
const bcrypt = require("bcryptjs");
const rateLimit = require("express-rate-limit");
const Admin = require("../models/Admin");

const router = express.Router();

// Limit repeated login attempts
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        status: "error",
        message: "Too many login attempts. Please try again in 15 minutes."
    }
});

// ADMIN LOGIN
router.post("/login", loginLimiter, async (req, res) => {
    try {
        const { username, password } = req.body;

        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !password
        ) {
            return res.status(400).json({
                status: "error",
                message: "Username and password are required."
            });
        }

        const admin = await Admin.findOne({
            username: username.trim().toLowerCase()
        });

        if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
            return res.status(401).json({
                status: "error",
                message: "Invalid username or password."
            });
        }

        // Regenerate session after successful authentication
        req.session.regenerate(error => {
            if (error) {
                return res.status(500).json({
                    status: "error",
                    message: "Unable to create login session."
                });
            }

            req.session.adminId = admin._id.toString();

            req.session.save(error => {
                if (error) {
                    return res.status(500).json({
                        status: "error",
                        message: "Unable to save login session."
                    });
                }

                res.json({
                    status: "success",
                    message: "Login successful."
                });
            });
        });

    } catch (error) {
        console.error("Login error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Login failed. Please try again."
        });
    }
});

// CHECK CURRENT ADMIN SESSION
router.get("/me", (req, res) => {
    if (!req.session || !req.session.adminId) {
        return res.status(401).json({
            status: "error",
            message: "Not authenticated."
        });
    }

    res.json({
        status: "success",
        authenticated: true
    });
});

// ADMIN LOGOUT
router.post("/logout", (req, res) => {
    if (!req.session) {
        return res.json({
            status: "success",
            message: "Logged out."
        });
    }

    req.session.destroy(error => {
        if (error) {
            return res.status(500).json({
                status: "error",
                message: "Unable to log out."
            });
        }

        res.clearCookie("portfolio.sid");

        res.json({
            status: "success",
            message: "Logged out successfully."
        });
    });
});

module.exports = router;
