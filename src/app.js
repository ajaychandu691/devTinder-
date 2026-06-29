const express = require("express"); 
const app  = express();
const {adminAuth, userAuth} = require("./middlewares/auth")
app.use("/getUserData",(req, res, next)=>{
     throw new Error("asdf;lkj")
     res.send("user data sent")
})
app.use("/",(err, req, res, next)=>{
     if(err){
          res.status(500).send("something went wrong")
     }
})
app.listen(3000, ()=>{
     console.log("server is up and running on port 3000")
})