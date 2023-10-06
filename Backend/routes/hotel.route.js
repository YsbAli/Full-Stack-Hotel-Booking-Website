

// const express = require("express")
import express from 'express'
import { createHotels, updateHotels, deleteHotels, getHotels, getAllHotels } from "../src/controllers/hotels.controller.js"

const router = express.Router()



//Post or Create
router.post("/", createHotels)

//update or Patch
router.patch("/:id", updateHotels)

//delete
router.delete("/:id", deleteHotels)


//Get one
router.get("/:id", getHotels)


// GetAll
router.get("/", getAllHotels)


export default router