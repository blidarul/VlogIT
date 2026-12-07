import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express();
const PORT = 1312;

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://andyblidaru_db_user:T2UAaLm92IrGcx5R@probait.fiyp72c.mongodb.net/").then(()=>{
    console.log("connect good");
}).catch((e) =>{
    console.log(e);
})

const userSchema = new mongoose.Schema({
    name: String,
    parola: String,
    mail: String,
    nrTel: String
})

const userModel = new mongoose.model('users', userSchema);

app.post("/user-post", async (req, res) =>{
    try {
    const foundUser = await userModel.findOne({ mail: req.body.mail })
    if(foundUser)
    {
        return res.status(409).json()
    }

    const user = await userModel.create({
        name: req.body.name,
        parola: req.body.parola,
        mail: req.body.mail,
        nrTel: req.body.nrTel
    });
    
    res.status(201).json(user);
    } catch(error)
    {
        return res.status(500).json();
    }
    
})

app.listen(PORT, () =>{
    console.log("port good");
})