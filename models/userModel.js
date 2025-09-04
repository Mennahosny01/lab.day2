const mongoose = require('mongoose');

// create schema for every entity in my system
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true, // لازم الاسم
        minlength: 3    // أقل طول للاسم
    },
    email: {
        type: String,
        required: true,   // لازم الإيميل
        unique: true,     // ممنوع التكرار
        match: /.+\@.+\..+/ // pattern بسيط للتحقق من الإيميل
    },
    password: {
        type: String,
        required: true,   // لازم الباسورد
        minlength: 6      // طول أدنى للباسورد
    },
    address: {
        type: String,
        default: "Not provided" // لو المستخدم مدخلش عنوان
    },
    balance: {
        type: Number,
        default: 0,   // يبدأ من صفر
        min: 0        // ممنوع يكون بالسالب
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
