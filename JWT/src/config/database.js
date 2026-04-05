const mongoose = require('mongoose');
function connectDB(){
    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is missing. Create a .env file and set MONGO_URI.');
    }

    return mongoose.connect(process.env.MONGO_URI)
  .then(()=>{
    console.log("Connected to MongoDB");
  });
}
module.exports = connectDB;