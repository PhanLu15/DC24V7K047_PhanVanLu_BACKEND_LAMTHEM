const config = {
    app: {
        port: process.env.PORT || 3000,

        baseUrl: process.env.BASE_URL || "http://localhost:3000",
        frontendUrl: process.env.FRONTEND_URL || "http://localhost:3001",
    },
    db: {
        uri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/contactbook"
    },
    jwt: {
        secret: process.env.JWT_SECRET || "your_jwt_secret_key_change_this",
        expiresIn: "7d",
    },
    oauth: {
        google: {
            clientID: process.env.GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "YOUR_GOOGLE_CLIENT_SECRET",
        },
        facebook: {
            clientID: process.env.FACEBOOK_CLIENT_ID || "YOUR_FACEBOOK_APP_ID",
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET || "YOUR_FACEBOOK_APP_SECRET",
        },
    }
};

module.exports = config;

