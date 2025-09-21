const express=require('express');
const app=express();

app.use("/test",(req,res)=>{
    res.send("Hello from the server")
});
app.use("/user",(req,res)=>{
    res.send("Hahaha")
});
app.get("/user",(req,res)=>{
    res.send("Hello from the server")
});
app.post("/user",(req,res)=>{
    res.send("Data saved successfully")
});
app.use("/hello",(req,res)=>{
    res.send("Hello Hello")
});
app.listen(3000,()=>{
    console.log("Server is successfully running")
});
