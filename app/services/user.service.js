const { ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");
 
class UserService {
    constructor(client) {
        this.User = client.db().collection("users");
    }
 
    async register({ name, email, password }) {
        // Kiểm tra email đã tồn tại chưa
        const existing = await this.User.findOne({ email });
        if (existing) throw new Error("Email đã được sử dụng.");
 
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = {
            name,
            email,
            password: hashedPassword,
            googleId: null,
            facebookId: null,
            createdAt: new Date(),
        };
        const result = await this.User.insertOne(user);
        return { _id: result.insertedId, name, email };
    }
 
    async login({ email, password }) {
        const user = await this.User.findOne({ email });
        if (!user) throw new Error("Email không tồn tại.");
        if (!user.password) throw new Error("Tài khoản này dùng đăng nhập qua mạng xã hội.");
 
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) throw new Error("Mật khẩu không đúng.");
 
        return { _id: user._id, name: user.name, email: user.email };
    }
 
    async findOrCreateByGoogle({ googleId, name, email }) {
        let user = await this.User.findOne({ googleId });
        if (user) return user;
 
        user = await this.User.findOne({ email });
        if (user) {
            await this.User.updateOne({ email }, { $set: { googleId } });
            return { ...user, googleId };
        }
 
        const newUser = { name, email, googleId, facebookId: null, password: null, createdAt: new Date() };
        const result = await this.User.insertOne(newUser);
        return { _id: result.insertedId, ...newUser };
    }
 
    async findOrCreateByFacebook({ facebookId, name, email }) {
        let user = await this.User.findOne({ facebookId });
        if (user) return user;
 
        if (email) {
            user = await this.User.findOne({ email });
            if (user) {
                await this.User.updateOne({ email }, { $set: { facebookId } });
                return { ...user, facebookId };
            }
        }
 
        const newUser = { name, email: email || null, facebookId, googleId: null, password: null, createdAt: new Date() };
        const result = await this.User.insertOne(newUser);
        return { _id: result.insertedId, ...newUser };
    }
 
    async findById(id) {
        return this.User.findOne({ _id: new ObjectId(id) });
    }
}
 
module.exports = UserService;

