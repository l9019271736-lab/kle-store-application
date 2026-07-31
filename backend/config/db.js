const mongoose = require('mongoose');


const connectDB = async ()=>{
    try{
await mongoose.connect(process.env.MONGODB_URL);
console.log("DataBase is Connected")
    }catch(error){
        console.log("DataBase is not connected",error);
    }
}

module.exports = connectDB;
