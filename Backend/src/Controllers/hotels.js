
import express from "express";
// import Hotel from "../src/models/hotel.model.js";
// import { createError } from "../utils/error.js";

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



//Delete Hotel
router.delete("/:id", async (req, resp) => {

    try {
        const DeleteHotel = await Hotel.findByIdAndDelete(req.params.id)
        return resp.status(200).send({ Message: "Hotel Has been Deleted" })

    } catch (err) {
        return resp.status(500).send("This Error in Hotels Delete Routes", { Message: err.Message })
    }
})


//getOne
router.get("/:id", async (req, resp) => {

    try {
        const FindHotel = await Hotel.findById(req.params.id).lean().exec()
        return resp.status(200).send(FindHotel)

    } catch (err) {
        return resp.status(500).send("This Error in Hotels GetOne Routes", { Message: err.Message })
    }
})


// getAll

router.get("/", async (req, resp) => {

    try {
        const AllHotels = await Hotel.find().lean().exec()
        return resp.status(200).send(AllHotels)

    } catch (err) {
        return resp.status(500).send("This Error in Hotels GetAll Routes", { Message: err.Message })
    }
})






//  This is for error handling

/*

router.get("/", async (req, resp, next) => {
    // this is for handle error
    const failed = true
    if (failed) return next(createError(401, "You are not authenticated !"))

    try {
        const AllHotels = await Hotel.find().lean().exec()
        return resp.status(200).send(AllHotels)

    } catch (err) {
        // return resp.status(500).send("This Error in Hotels GetAll Routes", { Message: err.Message })
        next(err)
    }
})


*/


export default router;
