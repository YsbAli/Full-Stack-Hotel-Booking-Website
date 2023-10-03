
import express from "express";
import Hotel from "../src/models/hotel.model.js";

const router = express.Router()


//Create or post method
router.post("/", async (req, resp) => {

    const newHotel = new Hotel(req.body)

    try {
        const saveHotel = await newHotel.save()
        return resp.status(200).send(saveHotel)

    } catch (err) {
        return resp.status(500).send("Error in Hotels Post Routes", { Message: err.Message })
    }
})

//Update Hotel
router.patch("/:id", async (req, resp) => {

    try {
        const UpdateHotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        return resp.status(200).send(UpdateHotel)

    } catch (err) {
        return resp.status(500).send("This Error in Hotels Update Routes", { Message: err.Message })
    }
})



export default router;
