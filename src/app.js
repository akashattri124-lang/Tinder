const express = require('express');
const app = express();

app.get("/user" , (req,res) =>{
    res.send({firstName: "Akash" , lastName : "Attri"})
});

app.post("/user" , (req, res) =>{
    console.log("save data to database");
    res.send("Data successfully saved to Database")
});

app.delete("/user" , (req,res)=>{
    res.send("Data deleted succesfully")
});

app.get("/test",(req, res)=>{
    res.send("Hello welcome test world");
});


app.listen(7777, ()=>{
    console.log("Server is successfully listening on port 7777....");
});