// app/controllers/auth.controller.js
const jwt = require("jsonwebtoken");
const UserService = require("../services/user.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");
const config = require("../config");
 
function generateToken(user) {
    return jwt.sign(
        { id: user._id.toString(), name: user.name, email: user.email },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
    );
}
 
// POST /api/auth/register
exports.register = async (req, res, next) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return next(new ApiError(400, "Vui lòng nhập đầy đủ thông tin."));
    }
    try {
        const userService = new UserService(MongoDB.client);
        const user = await userService.register({ name, email, password });
        const token = generateToken(user);
        return res.send({ token, user: { name: user.name, email: user.email } });
    } catch (error) {
        return next(new ApiError(400, error.message));
    }
};
 
// POST /api/auth/login
exports.login = async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return next(new ApiError(400, "Vui lòng nhập email và mật khẩu."));
    }
    try {
        const userService = new UserService(MongoDB.client);
        const user = await userService.login({ email, password });
        const token = generateToken(user);
        return res.send({ token, user: { name: user.name, email: user.email } });
    } catch (error) {
        return next(new ApiError(401, error.message));
    }
};
 
// GET /api/auth/google/callback  (được gọi bởi Passport sau khi Google xác thực)
exports.googleCallback = async (req, res) => {
    try {
        const token = generateToken(req.user);
        // Chuyển hướng về frontend kèm token
        res.redirect(`${config.app.frontendUrl}/auth/callback?token=${token}`);
    } catch (error) {
        res.redirect(`${config.app.frontendUrl}/login?error=oauth_failed`);
    }
};
 
// GET /api/auth/facebook/callback
exports.facebookCallback = async (req, res) => {
    try {
        const token = generateToken(req.user);
        res.redirect(`${config.app.frontendUrl}/auth/callback?token=${token}`);
    } catch (error) {
        res.redirect(`${config.app.frontendUrl}/login?error=oauth_failed`);
    }
};