const experss=require("express")
const cors=require("cors")

const app=experss()
app.use(cors())
app.use(experss.json())

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"ok success"
    })
})

app.listen(5000,()=>
{
    console.log("server is running on the port 5000")
})


