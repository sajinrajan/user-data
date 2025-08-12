const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/userDB")
.then(()=>{
    console.log("Database Connection Successful");
})
.catch((err)=>{
    console.log(" Database  Connection failed", err);
})