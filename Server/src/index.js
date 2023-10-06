const express = require("express")

const app = express()
require("dotenv").config()

const PORT = process.env.PORT || 2345

const ConnectDB = require("../src/configs/db")

const HotelRoute = require("./controllers/hotel.controller")
const AuthRoute = require("./controllers/auth.controller")
const UserRoute = require("./controllers/users.controller")


app.use(express.json())


app.use("/api/hotels", HotelRoute)
app.use("/api/users", UserRoute)
app.use("/api/rooms", HotelRoute)
app.use("/api/auth", AuthRoute)


app.get("/", async (req, resp) => {
    return resp.send("<h1>Hello Home Page</h1>")
})


app.get("/user", async (req, resp) => {
    return resp.send("Hello User Page")
})



app.listen(PORT, () => {
    ConnectDB()
    console.log(`Connected and Listening on ${PORT}`)
})