const express=require("express");
const app=express();
app.get("/Hello",(req,res)=>{res.send("Hello")});
const PORT =3000;
const users=[];
let nextUsersID=0
app.use(express.json())
app.get("/", (req,res)=>{
    res.send("ISG is good");
})
app.get("/users",(req,res)=>{
    if(users.length==0)
        {res.status(400).send("Not users found");
    return;}
    res.status(200).send(users);
})
//POsT
app.post("/addusers",(req,res)=>{
    const newUser={
        id:nextUsersID++,
        ...req.body};
    
    users.push(newUser);
    res.status(201).send("users added with succes");
})
app.listen(PORT,()=> 
console.log("serveur en marche sur ${PORT}"));