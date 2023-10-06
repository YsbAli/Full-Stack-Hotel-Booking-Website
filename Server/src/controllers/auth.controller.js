
const express = require('express')

const router = express.Router()



router.get("/", async (req, resp) => {
    return resp.send("This is Auth Route Controller")
})




router.get("/register", async (req, resp) => {
    return resp.send("This is Auth register Route Controller")
})



// const CrudController = require("../controllers/crud.controller")


// router.post('/', CrudController(Hotel).post)

// //getall
// router.get('/', CrudController(Hotel).GetAll)

// //getOne
// router.get('/:id', CrudController(Hotel).GetOne)

// //UpdateOne
// router.patch('/:id', CrudController(Hotel).update)

// // deleteOne
// router.delete("/:id", CrudController(Hotel).Delete)


module.exports = router;