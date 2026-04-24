const mongoose = require("mongoose");
const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/mydb");
        console.log("mongoose connect successful")
    } catch (error) {
        console.log("mongoose conneection Error", error)
    }
}
module.exports = connectDb;