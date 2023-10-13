// // const express = require('express')
// import express from 'express'              //  this will also work just coz we have written type: module in package.json
// import mongoose, { mongo } from 'mongoose'
// import dotenv from 'dotenv'
// import authRoute from './Routes/auth.js'    // authRoute name can be any name coz it's default export and as this is import from file not a librery the .js extention need to be added.

// const app = express()
// dotenv.config()


// const ConnectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGOURL)
//     }
//     catch (e) {
//         throw e
//     }
// }




//this is for checking the connection with mingodb,,,, it's optional can be write or can't be

// mongoose.connection.on("connected", () => {
//     console.log("MongoDB Connected")
// })
// mongoose.connection.on("disconnected", () => {
//     console.log("MongoDB Disconnected")
// })


//middleware
// app.use("/api/auth", authRoute)


// app.get("/", (req, resp) => {
//     return resp.send("Hello Home Page")
// })


// app.get("/user", (req, resp) => {
//     return resp.send("Hello User Page")
// })



// app.listen(8080, async () => {
//     try {
//         await ConnectDB()
//     }
//     catch (e) {
//         console.log(e.message)
//     }

//     console.log("Connected to Port 8080")
// })

//instead of above code we should write like this....coz promise were kept in above code....

// app.listen(8080, () => {
//     ConnectDB()
//     console.log("Connected to Port 8080")
// })







// -------Fresh Code ------



// const express = require("express")
// require("dotenv").config()
// const ConnectDB = require("./src/Configs/bd")
// const authRoute = require("./Routes/auth")


/*


import express from 'express'
import dotenv from 'dotenv'
dotenv.config()

import ConnectDB from './src/Configs/bd.js'

import AuthRoute from "./src/Controllers//auth.controller.js"
import HotelRoute from './src/controllers/hotels.controller.js'
import UserRoute from "./src/Controllers/users.controller.js"
import RoomsRouter from "./src/Controllers/rooms.controller.js"


const app = express()
const PORT = process.env.PORT || 4000


app.use(express.json())

// Route
app.use("/api/auth", AuthRoute)
app.use("/api/users", UserRoute)
app.use("/api/hotels", HotelRoute)
app.use("/api/rooms", RoomsRouter)


app.get("/", (req, resp) => {
    return resp.send("Hello Home Page")
})


app.get("/user", (req, resp) => {
    return resp.send("Hello User Page")
})


// this is our custom error handler middleware

// app.use((err,req, resp, next)=>{
//     return resp.status(500).send("Hello error from Handler")                 // this error will show if any error happen in above code
// next()
// })


//error handling middleware
app.use((err, req, resp, next) => {
    const errorStatus = err.status || 500
    const errorMessage = err.message || "Something went wrong!"
    return resp.status(errorStatus).send({
        success: false,
        status: errorStatus,
        message: errorMessage,
        stack: err.stack,
    })
})



app.listen(PORT, () => {
    ConnectDB()
    console.log(`Connected to Port ${PORT}`)
})



*/







import express from 'express'
import dotenv from 'dotenv'
dotenv.config()

import cors from 'cors'

import cookieParser from 'cookie-parser'

import ConnectDB from './src/Configs/bd.js'

//routes
import HotelRoute from './routes/hotel.route.js'
import AuthRoute from './routes/auth.route.js'
import UserRoute from './routes/user.route.js'
import RoomRouter from './routes/room.route.js'



const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())


//cookie 

app.use(cookieParser())



//api endpoints
app.use("/api/hotels", HotelRoute)
app.use("/api/auth", AuthRoute)
app.use("/api/users", UserRoute)
app.use("/api/rooms", RoomRouter)


app.get("/", (req, resp) => {
    return resp.send("Hello Home Page")
})


app.get("/user", (req, resp) => {
    return resp.send("Hello User Page")
})


//error handling middleware
app.use((err, req, resp, next) => {
    const errorStatus = err.status || 500
    const errorMessage = err.message || "Something went wrong!"
    return resp.status(errorStatus).send({
        success: false,
        status: errorStatus,
        message: errorMessage,
        stack: err.stack,
    })
})



app.listen(PORT, () => {
    ConnectDB()
    console.log(`Connected to Server & running on Port ${PORT}`)
})
