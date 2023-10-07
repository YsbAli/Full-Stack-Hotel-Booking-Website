
import express from "express";
import { VerifyAdmin, VerifyUser } from "../utils/VerifyToken.utils.js";
import { createRoom, deleteRoom, getAllRooms, getRoom, updateRoom, } from "../src/controllers/rooms.controller.js";
const router = express.Router()



router.post("/:hotelid", VerifyAdmin, createRoom)

router.patch("/:id", VerifyAdmin, updateRoom)

router.delete("/:id", VerifyAdmin, deleteRoom)

router.get("/:id", getRoom)

router.get("/", getAllRooms)



export default router;
