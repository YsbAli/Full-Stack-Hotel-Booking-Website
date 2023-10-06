
const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, reuired: true },
    age: { type: String, required: true },
    Gender: { type: String, required: false, default: "Male" },
},
    {
        versionKey: false,
        timestamps: true
    }
)

const User = mongoose.model("user", UserSchema)

module.exports = User;