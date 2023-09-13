// const express = require('express')
import express from 'express'              //  this will also work just coz we have written type: module in package.json
import mongoose, { mongo } from 'mongoose'
import dotenv from 'dotenv'

const app = express()
dotenv.config()


const ConnectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOURL)
    }
    catch (e) {
        throw e
    }
}

//this is for checking the connection with mingodb
mongoose.connection.on("connected", () => {
    console.log("MongoDB Connected")
})
mongoose.connection.on("disconnected", () => {
    console.log("MongoDB Disconnected")
})


app.get("/", (req, resp) => {
    return resp.send("Hello Home Page")
})


app.get("/user", (req, resp) => {
    return resp.send("Hello User Page")
})



// app.listen(8080, async () => {
//     try {
//         await ConnectDB()
//     }
//     catch (e) {
//         console.log(e.message)
//     }

//     console.log("Connected to Port 8080")
// })

//instead of above code we should write like this....


app.listen(8080, () => {
    ConnectDB()
    console.log("Connected to Port 8080")
})

