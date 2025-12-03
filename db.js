// 1.install mongoose npm i mongoose
// import mongoose
var mongoose = require("mongoose");
// connecting to db
// mongoose.connect("url").then().catch()
mongoose.connect(
    "mongodb+srv://rainalroy_db_user:test@cluster0.jnjlhqv.mongodb.net/studentapp?appName=Cluster0"
    )
    .then(()=>{
        console.log("connected to db")
    })
    .catch((err)=>{
        console.log(err)
    })