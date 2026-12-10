function requireAdmin(req, res, next) {
    if (!req.session || !req.session.adminId) {
        return res.status(401).json({
            status: "error",
            message: "Unauthorized. Please log in."
        });
    }

    next();
}

module.exports = requireAdmin;