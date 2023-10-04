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


import express from "express";
const router = express.Router()

router.get("/", (req, resp) => {
    resp.send('Hello! this is auth route')
})

router.get('/register', (req, resp) => {
    resp.send("Hello! This is register route")
})

export default router;
