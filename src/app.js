const express = require("express"); 
const app  = express();
const {adminAuth, userAuth} = require("./middlewares/auth")
app.use("/admin", adminAuth);
app.get("/admin/getAllData", (req, res)=>{
     res.send("All data sent")
})
app.get("/admin/DeleteData", (req, res)=>{
     res.send("Data Deleted")
})
app.get("/user",userAuth,(req, res)=>{
     res.send("user data sent")
})
app.listen(3000, ()=>{
     console.log("server is up and running on port 3000")
})