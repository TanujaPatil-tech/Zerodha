const {
  Signup,
  Login,
  userVerification,
  Logout
} = require("../Controllers/AuthorController");

const router = require("express").Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/logout", Logout);
router.get("/", userVerification);


module.exports = router;