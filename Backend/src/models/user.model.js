import mongoose from 'mongoose'

const HotelSchema = new mongoose.Schema({
    username: { type: String, require: true, unique: true },
    email: { type: String, require: true, unique: true },
    password: { type: String, require: true },
    isAdmin: { type: Boolean, default: false }
},
    {
        versionKey: false,
        timestamps: true

    }
)

const User = mongoose.model("User", HotelSchema)

export default User;