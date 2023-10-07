

import { express } from "express";
import { deleteUser, getAllUsers, getUsers, updateUsers } from "../src/controllers/users.controller";

const router = express.Router()


//update user
router.update("/:id", updateUsers)

//delete user
router.delete("/:id", deleteUser)

//get One
router.get("/:id", getUsers)

//get all
router.get("/", getAllUsers)




export default router;