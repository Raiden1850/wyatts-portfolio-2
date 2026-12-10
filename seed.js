require("dotenv").config();

const mongoose = require("mongoose");
const Project = require("./models/Project");

const projects = [
    {
        title: "TrueNAS RomM Server",
        description: "A self-hosted retro gaming library deployed on TrueNAS. RomM organizes and manages a personal retro game collection, with PostgreSQL for database storage and Valkey for caching.",
        technologies: [
            "TrueNAS",
            "RomM",
            "Docker",
            "PostgreSQL",
            "Valkey",
            "Server Administration"
        ],
        category: "Server Administration"
    },
    {
        title: "Home Assistant Smart Home",
        description: "A locally managed smart home environment using IoT devices, automated routines, voice assistants, and multiple communication protocols.",
        technologies: [
            "Home Assistant",
            "ESPHome",
            "MQTT",
            "Zigbee",
            "IoT",
            "Linux"
        ],
        category: "Internet of Things"
    },
    {
        title: "GRACE Local AI",
        description: "A locally hosted AI assistant built with Ollama and Qwen, demonstrating private AI deployment and Linux system administration.",
        technologies: [
            "Ollama",
            "Qwen",
            "Linux",
            "Local AI",
            "System Administration"
        ],
        category: "Artificial Intelligence"
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        await Project.deleteMany({});
        const insertedProjects = await Project.insertMany(projects);

        console.log(`Successfully added ${insertedProjects.length} projects to MongoDB!`);
    } catch (error) {
        console.error("Database seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();