const express = require("express");
const { crateUser, loginUser, getuser, updateUser } = require("../controller/userController");
const router = express.Router();

router.get("/get",getuser)
router.post("/register",crateUser);
router.post("/login",loginUser);
router.put("/upadate/:id",updateUser);

module.exports = router;


