const express =require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv")
dotenv.config()
//create a instamce for object of express
const app =express()
//to use express data in json formatJson format 
app.use(express.json())
// to establish th mongodb connection 
mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err))
app.get("/", (req, res) => {
    res.send("Welcome to the Blog API");
});
//create a schema for define the onput daata and type 
const blogSchema = new mongoose.Schema(
    {
    title:{type:String, required:true} ,
    author:{type:String , required:true} ,
    content:{type:String , required:true} 
    })
    //create model for schema 
const Blog = mongoose.model("blog", blogSchema)
    //apply curd operation on blog app
    //add blog using post method 
    app.post("/blogs",  async (req, res) => {
        console.log("REQ BODY:",req.body)
        try{
            const myBlog =  await Blog.create(req.body)
            res.status(201).json(myBlog)

        } catch(error){
            res.status(400).json({err:err.message})

        }
    })
//to  run the application on port 5000
app.listen(process.env.PORT, () => git {
    console.log("Server is running on port 6000");
})