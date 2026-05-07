const passport = require("passport");
const UserService = require("../services/user.service");
const MongoDB = require("./mongodb.util");
const config = require("../config");

if (config.oauth.google.clientID !== "YOUR_GOOGLE_CLIENT_ID") {
    const GoogleStrategy = require("passport-google-oauth20").Strategy;
    passport.use(new GoogleStrategy(
        {
            clientID: config.oauth.google.clientID,
            clientSecret: config.oauth.google.clientSecret,
            callbackURL: `${config.app.baseUrl}/api/auth/google/callback`,
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const userService = new UserService(MongoDB.client);
                const user = await userService.findOrCreateByGoogle({
                    googleId: profile.id,
                    name: profile.displayName,
                    email: profile.emails?.[0]?.value || null,
                });
                return done(null, user);
            } catch (error) {
                return done(error, null);
            }
        }
    ));
}

if (config.oauth.facebook.clientID !== "YOUR_FACEBOOK_APP_ID") {
    const FacebookStrategy = require("passport-facebook").Strategy;
    passport.use(new FacebookStrategy(
        {
            clientID: config.oauth.facebook.clientID,
            clientSecret: config.oauth.facebook.clientSecret,
            callbackURL: `${config.app.baseUrl}/api/auth/facebook/callback`,
            profileFields: ["id", "displayName", "emails"],
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const userService = new UserService(MongoDB.client);
                const user = await userService.findOrCreateByFacebook({
                    facebookId: profile.id,
                    name: profile.displayName,
                    email: profile.emails?.[0]?.value || null,
                });
                return done(null, user);
            } catch (error) {
                return done(error, null);
            }
        }
    ));
}

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

module.exports = passport;

