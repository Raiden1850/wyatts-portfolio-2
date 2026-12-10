
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 2000
        },

        technologies: {
            type: [String],
            required: true,
            validate: {
                validator: value =>
                    value.length > 0 &&
                    value.every(item => item.trim().length > 0),
                message: "At least one valid technology is required."
            }
        },

        category: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Project", projectSchema);
