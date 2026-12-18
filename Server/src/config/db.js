const mongoose = require("mongoose");

const connecDB = async();
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); //Stope the server if database fails to connect
    }

module.exports = connecDB;