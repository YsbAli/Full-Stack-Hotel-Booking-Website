import express from 'express'              //  this will also work just coz we have written type: module in package.json
// const express = require('express')
const app = express()


app.listen(8080, ()=>{
    console.log("Connected to Port 8080")
})