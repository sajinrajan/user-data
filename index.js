const express = require('express');
const db = require('./db');
const app = express();
const User = require('./Modal/User');



// app.use(express.json());
// app.post("/api/users",(req,res)=>{
//     const data = req.body;
//     console.log(data);
    
// });
// app.use(express.json())
// app.post("/api/users", async (req , res) =>{
//     const user = new User(req.body);
//     const saved = await user.save();
//     res.status(201).json(saved);
// })

app.use(express.json());
app.post("/api/users", async (req, res) => {
    try {
    const user = new User(req.body);
    //     const saved = await user.save();
    //     res.status(201).json(saved);
    console.log(req.body);
    
    } catch (error) {
        res.status(400).json({ message: "Error saving user", error: error.message });
    }   });

// app.get("/api/users", async (req, res) => {
//     try {
//         const users = await User.find();
//         res.status(200).json(users);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching users", error: error.message });
//     }
// });


app.listen(3000, () =>{
    console.log("Server is running on port http://localhost:3000");
})