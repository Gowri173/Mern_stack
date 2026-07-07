const mongose = require('mongoose');
async function connectDB() {
    try {
        await mongose.connect(process.env.MONGODB_URL,);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}

module.exports = { connectDB };