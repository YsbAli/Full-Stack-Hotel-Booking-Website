

import express from "express";

import { deleteUser, getAllUsers, getUsers, updateUsers } from "../src/controllers/users.controller.js";

import { VerifyAdmin, VerifyToken, VerifyUser } from "../utils/VerifyToken.utils.js";

const router = express.Router()



//authentication cheching middleware

router.get("/checkauthentication", VerifyToken, (req, resp, next) => {
    resp.send("Hello User, You are logged in ")
})

// this is for user verify or user Authorization 
router.get("/checkUser/:id", VerifyUser, (req, resp, next) => {
    resp.send("Hello User, You are logged in and you can modify your accound!")
})



// this is for Admin verify or Admin Authorization 
router.get("/checkAdmin/:id", VerifyAdmin, (req, resp, next) => {
    resp.send("Hello Admin, You are logged in and you can Modify all accound!")
})



//update user
router.patch("/:id", updateUsers)

//delete user
router.delete("/:id", deleteUser)

//get One
router.get("/:id", getUsers)

//get all
router.get("/", getAllUsers)




export default router;