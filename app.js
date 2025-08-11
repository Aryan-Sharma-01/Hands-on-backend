const express=require('express');
const app=express();
const Path=require('path');
const userModel=require("./models/user");
// const { name } = require('ejs');
app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(Path.join(__dirname,'public')));


app.get("/",(req,res)=>{
    res.render("index");
})
app.get("/read",async(req,res)=>{
    let alluser=awaituserModel.find();
    res.render("read",{users:alluser});
})
app.post("/create",async(req,res)=>{
let { Name, Gmail, Image } = req.body;
let Createuser = await userModel.create({
name: Name,     
email: Gmail,   
image: Image
});
res.send(Createuser);
})

app.listen(3000);