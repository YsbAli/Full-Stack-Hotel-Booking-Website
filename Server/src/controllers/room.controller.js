
const express = require('express')

const router = express.Router()

const Hotel = require("../models/hotel.model")

const CrudController = require("../controllers/crud.controller")


router.post('/', CrudController(Hotel).post)

//getall
router.get('/', CrudController(Hotel).GetAll)

//getOne
router.get('/:id', CrudController(Hotel).GetOne)

//UpdateOne
router.patch('/:id', CrudController(Hotel).update)

// deleteOne
router.delete("/:id", CrudController(Hotel).Delete)


module.exports = router;