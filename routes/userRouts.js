const express = require("express");
const userController = require('../controller/userController');
const route = express.Router();

//  Register
route.post("/register", async (req, res) => {
    let user = await userController.register(req.body);
    res.send(user);
});

//  Login
route.post("/login", async (req, res) => {
    let result = await userController.login(req.body);
    if (!result) {
        res.send("Invalid email or password");
    } else {
        res.send(result);
    }
});

// عرض كل المستخدمين
route.get("/", async (req, res) => {
    let users = await userController.getAllUsers();
    res.send(users);
});

// عرض مستخدم بالـ id
route.get("/:id", async (req, res) => {
    let user = await userController.getUserById(req.params.id);
    res.send(user);
});

// تحويل رصيد
route.patch('/transcation', async (req, res) => {
    let result = await userController.makeTranscation(req.body);
    res.send(result);
});

// إيداع
route.patch('/deposit', async (req, res) => {
    let result = await userController.deposit(req.body);
    res.send(result);
});

// سحب
route.patch('/withdraw', async (req, res) => {
    let result = await userController.withdraw(req.body);
    res.send(result);
});

module.exports = route;

