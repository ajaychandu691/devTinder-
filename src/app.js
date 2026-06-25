const express = require("express"); 
const app  = express();
app.use("/test",(req, res)=>{
     res.send("hello from port 3000 from endpoint /test")
})
app.use("/hello",(req, res)=>{
     res.send("hello from port 3000 from endpoint /hello")
})
app.use("/", (req, res)=>{
     res.send("hello from port 3000 from endpoint /")
})
app.listen(3000, ()=>{
     console.log("server is up and running on port 3000")
})