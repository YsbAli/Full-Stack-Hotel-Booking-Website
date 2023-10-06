
const mongoose = require("mongoose")
require("dotenv").config()

const MONGODB_URL = process.env.MONGODB_URL


const ConnectDB = async () => {
    try {
        const Connect = mongoose.connect(MONGODB_URL)
        return Connect
    } catch (err) {
        return { Message: "Error in DB Connection" + err.message }
    }
}


module.exports = ConnectDB;

