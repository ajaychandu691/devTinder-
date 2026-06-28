const express = require("express"); 
const app  = express();
app.get("/user/:userId",(req, res)=>{
     console.log(req.params)
     res.send({first_name: "Ajay", last_name: "chandu" })
})
app.post("/user",(req, res)=>{
     console.log("saved data to db")
     res.send("Data successfully saved to db")
})
app.delete("/user", (req, res)=>{
     //deletion code
     res.send("Deleted successfully")
})
app.use("/user", (req, res)=>{
     res.send("ROFL")
})
app.listen(3000, ()=>{
     console.log("server is up and running on port 3000")
})