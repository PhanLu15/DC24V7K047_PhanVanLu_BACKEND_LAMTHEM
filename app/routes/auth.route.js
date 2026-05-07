// app/routes/auth.route.js
const express = require("express");
const passport = require("../utils/passport.config");
const authController = require("../controllers/auth.controller");
 
const router = express.Router();
 
// Đăng ký / Đăng nhập bằng email + password
router.post("/register", authController.register);
router.post("/login", authController.login);
 
// Google OAuth
router.get(
    "/google",
    passport.authenticate("google", { scope: ["profile", "email"], session: false })
);
router.get(
    "/google/callback",
    passport.authenticate("google", { failureRedirect: "/login", session: false }),
    authController.googleCallback
);
 
// Facebook OAuth
router.get(
    "/facebook",
    passport.authenticate("facebook", { scope: ["email"], session: false })
);
router.get(
    "/facebook/callback",
    passport.authenticate("facebook", { failureRedirect: "/login", session: false }),
    authController.facebookCallback
);
 
module.exports = router;