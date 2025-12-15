const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const middleware = require("../middlewares/auth.middleware")

// Public routes any one can access
router.post("/createUser", userController.create);
router.post("/login", userController.login);

// if we need to validatre token for below routes
router.use(middleware.authenticate);

router.get("/getAllUsers", userController.getAll);
router.get("/getUserById/:id", userController.getById);
router.put("/updateUserById/:id", userController.update);
router.delete("/deleteUserById/:id", userController.delete);

module.exports = router;
