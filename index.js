//  1.npm init
// 2.npm i express
// 3.import the express
var express = require("express");
var cors = require("cors");
var port = 3000
// calling the db file
require("./db");
// import the model
var student = require('./model/student')

// port assign


var app = express();

// middleware
app.use(express.json());
app.use(cors())

// api

// api to add data to db 
app.post('/',async(req,res)=>{
    await student(req.body).save()
    res.send("Data added")
})
// api to get all data from the db collection
app.get('/get',async(req,res)=>{
    var data = await student.find();
    res.send(data)
})
// api to get a particular document from the collection
app.get('/:id',async(req,res)=>{
    var user = await student.findById(req.params.id)
    res.send(user);
})
// api to delete a particular document
app.delete('/:id',async(req,res)=>{
    await student.findByIdAndDelete(req.params.id)
    res.send("user deleted")
})
// api to update a document
app.put('/:id',async(req,res)=>{
    await student.findByIdAndUpdate(req.params.id,req.body)
    res.send("user updated");
})

// app.get('/path',callback fun (req,res)=>{})
    app.get('/', async (req,res)=>{
        await res.send("Welcome");
    });
    app.get("/login", async(req,res)=>{
       await res.send("Welcome login nodemon");
    });

// port connecting
app.listen(port,()=>{
    console.log(`Server is running in port ${port}`)
})

