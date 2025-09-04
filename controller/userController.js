const User = require('../models/userModel');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// تسجيل مستخدم جديد
async function register({ name, address, email, password }) {
    const hashedPass = await bcrypt.hash(password, 10); //  تشفير الباسورد
    let user = await User.create({ name, address, email, password: hashedPass });
    return user;
}

// تسجيل الدخول
async function login({ email, password }) {
    let user = await User.findone({ email });
    if (!user) return null;

    let validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return null;

    //  JWT
    let token = jwt.sign(
        { id: user._id, email: user.email },
        "mySecretKey", 
        { expiresIn: "1h" }
    );

    return { user, token };
}


async function createUser(data) {
    let user = await User.create(data);
    return user;
}

async function getAllUsers() {
    let users = await User.find();
    return users;
}

async function getUserById(id) {
    let user = await User.findById(id);
    return user;
}

async function makeTranscation({ senderId, reciverId, amount }) {

    let sender = await User.findOne({ _id: senderId });
    let reciver = await User.findOne({ _id: reciverId });

    console.log(reciverId);
    sender.blance -= amount;
    reciver.blance += amount * 1;
    sender.save();
    reciver.save();
      return { sender, reciver };
}


async function deposit({ userId, amount }) {
    let user = await User.findById(userId);
    user.blance += amount;
    await user.save();
    return user;
}

async function withdraw({ userId, amount }) {
    let user = await User.findById(userId);
    user.blance -= amount;
    await user.save();
    return user;
}

module.exports = { 
    register, 
    login, 
    createUser, 
    getAllUsers, 
    getUserById, 
    makeTranscation, 
    deposit, 
    withdraw 
};
