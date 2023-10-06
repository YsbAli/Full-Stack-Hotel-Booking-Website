
const express = require('express')

const router = express.Router()

const User = require("../models/user.model")

const CrudController = require("../controllers/crud.controller")


router.post('/', CrudController(User).post)

//getall
router.get('/', CrudController(User).GetAll)

//getOne
router.get('/:id', CrudController(User).GetOne)

//UpdateOne
router.patch('/:id', CrudController(User).update)

// deleteOne
router.delete("/:id", CrudController(User).Delete)


module.exports = router;