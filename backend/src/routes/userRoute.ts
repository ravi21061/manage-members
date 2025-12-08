import express from "express";

const router = express.Router();

import { getAllUsers, getUserById, addUser, updateUser, deleteUser } from "../controllers/userController";

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.post("/users", addUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

export default router;