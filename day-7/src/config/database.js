const mongoose = require("mongoose");
require("dotenv").config();

function connectToDb(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("database connected");
    })
    .catch(()=>{
        console.log("database connection failed")
    })
}
module.exports = connectToDb;