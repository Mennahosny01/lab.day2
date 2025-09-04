const mongoose = require("mongoose");
const express = require("express");
const bankSystem = express();
const userRoute = require("./routes/userRouts");
const multer = require("multer");//مكتبه للmiddleware
bankSystem.use(express.json()); //  إضافة: middleware عشان req.body

// عشان نخلي  middleware static
bankSystem.use(express.static("public"));

//  Routes
bankSystem.use("/users", userRoute);

//  Multer لل
const upload = multer({ dest: "uploads/" });
bankSystem.post("/upload", upload.single("file"), (req, res) => {
  res.send("File uploaded successfully");
});

main().catch(err => console.log(err));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/BankSystem");
  console.log(" MongoDB Connected ");
}

bankSystem.listen(4000, () => {
  console.log("My express app is running on http://localhost:4000");
});
