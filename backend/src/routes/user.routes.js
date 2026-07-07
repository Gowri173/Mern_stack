const express = require("express");
const router = express.Router();

const { createUser } = require("../controller/user.conteriller");
const { getAllUsers } = require("../controller/user.conteriller");
const { updateUser } = require("../controller/user.conteriller");
const { deleteUser } = require("../controller/user.conteriller");

router.post("/", createUser);
router.get("/", getAllUsers);
router.put("/:id", updateUser);

module.exports = router;