// import express from "express";
// // import { Router } from "express";


// const router = express.Router()


// //this is for        /api/auth (this route is written in index.js file)
// router.get("/", (req, resp) => {
//     resp.send('Hello! this is auth route')
// })

// //this is for      /api/auth/register

// router.get('/register', (req, resp) => {
//     resp.send("Hello! This is register route")
// })

// export default router;





// Fresh Code


// import express from "express";
// const router = express.Router()

// router.get("/", (req, resp) => {
//     resp.send('Hello! this is auth route')
// })

// router.get('/register', (req, resp) => {
//     resp.send("Hello! This is register route")
// })

// export default router;





//  Fresh Code


import User from "../models/user.model.js"


const register = async (req, resp, next) => {
    // try {
    // const newUser = await User.create({
    //     username: req.body.username,
    //     email: req.body.email,
    //     password: req.body.password
    // })

    try {
        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: req.body.password
        })
        await newUser.save()
        resp.status(201).send({ Message: "User Created Successfully" })
    }
    catch (err) {
        next(err)
    }
}



export { register }